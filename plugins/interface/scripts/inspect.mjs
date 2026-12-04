#!/usr/bin/env node
// Measures a running page for the interface skills and prints the results as
// JSON. It only reads: the page loads in a headless browser, nothing in the
// project changes, and screenshots go to a temporary folder.
//
//   node inspect.mjs <url or file> [--out <dir>] [--widths 320,390,768,1280]
//                    [--tabs 80] [--wait 600] [--browser <executable>]
//
// Playwright is resolved from the current folder first, so run it from the
// project root. axe-core is used too when the project has it.

import { createRequire } from 'node:module'
import { existsSync, mkdirSync, mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { parseArgs } from 'node:util'

const LIST = 12 // longest list printed per check; totals are always given

const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: 'string' },
    widths: { type: 'string', default: '320,390,768,1280' },
    tabs: { type: 'string', default: '80' },
    wait: { type: 'string', default: '600' },
    browser: { type: 'string' },
  },
})

const fail = (code, message) => {
  process.stderr.write(`inspect: ${message}\n`)
  process.exit(code)
}

const target = positionals[0] ?? fail(2, 'usage: inspect.mjs <url or file> [--out dir] [--widths 320,390,768,1280]')
const url = toUrl(target)
const widths = opts.widths.split(',').map(Number).filter(w => w >= 200).sort((a, b) => a - b)
const widest = widths.at(-1) ?? fail(2, '--widths needs at least one width of 200 or more')
const phone = widths.find(w => w >= 360) ?? widths[0]
const tabs = Math.max(1, Number(opts.tabs) || 80)
const wait = Math.max(0, Number(opts.wait) || 0)
const out = opts.out ? resolve(opts.out) : mkdtempSync(join(tmpdir(), 'interface-inspect-'))
mkdirSync(out, { recursive: true })

const { chromium } = load('playwright') ?? load('@playwright/test') ??
  fail(2, 'Playwright is not installed in this project (npm i -D playwright, then npx playwright install chromium)')
const axeSource = loadText('axe-core/axe.min.js')

let browser
try {
  browser = await chromium.launch(opts.browser ? { executablePath: opts.browser } : {})
} catch (error) {
  fail(2, `could not start Chromium: ${firstLine(error)}. Install it with npx playwright install chromium, or pass --browser <path>`)
}

const consoleErrors = new Set()
const report = {
  url,
  measured: new Date().toISOString(),
  browser: `chromium ${browser.version()}`,
  screenshots: out,
}

try {
  // The widest light page carries the checks that don't depend on width.
  const base = await open({ width: widest, height: 900 })
  report.document = await base.evaluate(documentFacts)
  report.names = await names(base)
  report.keyboard = await keyboard(base)
  report.contrast = { light: await base.evaluate(contrast, LIST) }
  report.targets = { [widest]: await base.evaluate(targets, LIST) }
  report.motion = { normal: await base.evaluate(animations, LIST) }
  if (axeSource) report.axe = await axe(base)
  await base.context().close()

  report.layout = {}
  for (const width of widths) {
    const page = await open({ width, height: width < 600 ? 844 : 900 })
    report.layout[width] = { ...(await page.evaluate(layout, LIST)), screenshot: await shot(page, `light-${width}`) }
    if (width === phone) {
      report.targets[width] = await page.evaluate(targets, LIST)
      report.inputs = await page.evaluate(smallInputs, LIST)
    }
    await page.context().close()
  }

  // A 1280 by 800 window at 200% zoom lays out like a 640 by 400 one.
  const zoomed = await open({ width: 640, height: 400 }, { deviceScaleFactor: 2 })
  report.layout.zoom200 = { ...(await zoomed.evaluate(layout, LIST)), screenshot: await shot(zoomed, 'zoom-200') }
  await zoomed.context().close()

  const dark = await open({ width: widest, height: 900 }, { colorScheme: 'dark' })
  const darkPhone = await open({ width: phone, height: 844 }, { colorScheme: 'dark' })
  const hasDarkTheme = (await dark.evaluate(rootBackground)) !== report.document.rootBackground
  report.contrast.dark = hasDarkTheme ? await dark.evaluate(contrast, LIST) : 'the page looks the same in dark mode'
  report.layout.dark = { [widest]: await shot(dark, `dark-${widest}`), [phone]: await shot(darkPhone, `dark-${phone}`) }
  await dark.context().close()
  await darkPhone.context().close()

  const reduced = await open({ width: widest, height: 900 }, { reducedMotion: 'reduce' })
  report.motion.reduced = await reduced.evaluate(animations, LIST)
  await reduced.context().close()
} catch (error) {
  await browser.close()
  fail(1, `could not measure ${url}: ${firstLine(error)}`)
}
await browser.close()

report.consoleErrors = [...consoleErrors].slice(0, LIST)
report.limits = [
  'Only the page as loaded is measured. Menus, dialogs, errors and other states behind an interaction are not.',
  'Contrast comes from the painted stack of elements. Text over images, gradients or canvas is counted as unknown, not as passing.',
  'Animations driven by requestAnimationFrame or canvas are invisible to the motion check.',
  'A focus indicator counts as visible when the focused control looks different from the unfocused one. Whether it is strong enough is a judgement for a person.',
]
process.stdout.write(`${JSON.stringify(report, null, 2)}\n`)

// ---------------------------------------------------------------- node side

function toUrl(input) {
  if (/^https?:\/\//.test(input) || input.startsWith('file:')) return input
  if (existsSync(input)) return pathToFileURL(resolve(input)).href
  fail(2, `${input} is neither an http(s) URL nor a file`)
}

function load(name) {
  for (const base of [join(process.cwd(), 'noop.js'), import.meta.url]) {
    try {
      return createRequire(base)(name)
    } catch {}
  }
  return null
}

function loadText(path) {
  try {
    return readFileSync(createRequire(join(process.cwd(), 'noop.js')).resolve(path), 'utf8')
  } catch {
    return null
  }
}

function firstLine(error) {
  return String(error?.message ?? error).split('\n')[0]
}

async function open(viewport, options = {}) {
  const context = await browser.newContext({ viewport, ...options })
  const page = await context.newPage()
  page.on('console', message => message.type() === 'error' && consoleErrors.add(message.text().slice(0, 300)))
  page.on('pageerror', error => consoleErrors.add(firstLine(error).slice(0, 300)))
  await page.goto(url, { waitUntil: 'load', timeout: 30_000 })
  await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {})
  await page.evaluate(() => document.fonts?.ready)
  await page.waitForTimeout(wait)
  await page.evaluate(helpers)
  return page
}

async function shot(page, name) {
  const path = join(out, `${name}.png`)
  const { width, height } = page.viewportSize()
  const full = await page.evaluate(() => document.documentElement.scrollHeight)
  // Three screens tall at most: a longer image is too small to read.
  await page.screenshot({ path, fullPage: true, clip: { x: 0, y: 0, width, height: Math.min(full, height * 3) } })
  return path
}

async function names(page) {
  const cdp = await page.context().newCDPSession(page)
  const { nodes } = await cdp.send('Accessibility.getFullAXTree')
  await cdp.send('DOM.getDocument', { depth: 0 })
  const roles = new Set(['button', 'link', 'textbox', 'searchbox', 'checkbox', 'radio', 'combobox', 'listbox', 'menuitem',
    'menuitemcheckbox', 'menuitemradio', 'tab', 'switch', 'slider', 'spinbutton', 'image', 'img'])
  const unnamed = []
  const placeholderOnly = []
  for (const node of nodes) {
    const role = node.role?.value
    if (node.ignored || !roles.has(role) || node.backendDOMNodeId === undefined) continue
    const name = String(node.name?.value ?? '').trim()
    const used = (node.name?.sources ?? []).find(source => source.value && !source.superseded)
    if (name && used?.type !== 'placeholder' && used?.attribute !== 'placeholder') continue
    let where
    try {
      const { object } = await cdp.send('DOM.resolveNode', { backendNodeId: node.backendDOMNodeId })
      const { result } = await cdp.send('Runtime.callFunctionOn', {
        objectId: object.objectId,
        functionDeclaration: 'function () { return globalThis.__ix.describe(this) }',
        returnByValue: true,
      })
      where = result.value
    } catch {
      continue
    }
    // An inline icon is the control's business: the control is reported.
    if (!where?.visible || (where.tag === 'svg' && !where.role)) continue
    ;(name ? placeholderOnly : unnamed).push({ role, ...where.at })
  }
  await cdp.detach()
  return {
    unnamed: { total: unnamed.length, items: unnamed.slice(0, LIST) },
    placeholderOnly: { total: placeholderOnly.length, items: placeholderOnly.slice(0, LIST) },
    labelNotInName: await page.evaluate(labelInName, LIST),
  }
}

async function keyboard(page) {
  const stops = []
  const seen = new Map()
  let trap = null
  for (let i = 0; i < tabs; i++) {
    await page.keyboard.press('Tab')
    const now = await page.evaluate(() => globalThis.__ix.focused())
    if (!now) {
      if (stops.length) break // focus left the page: the tab order is complete
      continue
    }
    // Focus that comes back round without leaving the page is held in a loop.
    if (seen.has(now.key)) {
      trap = { cycle: stops.slice(seen.get(now.key)).map(s => s.selector) }
      break
    }
    seen.set(now.key, stops.length)
    stops.push({ ...now, indicator: now.obscuredBy ? null : await indicator(page, now.rect) })
  }
  const pointerOnly = await page.evaluate(pointerOnlyControls, LIST)
  const short = s => ({ selector: s.selector, name: s.name })
  return {
    stops: stops.length,
    order: stops.slice(0, 40).map(s => `${s.selector}${s.name ? ` "${s.name}"` : ''}`),
    noIndicator: stops.filter(s => s.indicator === false).slice(0, LIST).map(short),
    obscured: stops.filter(s => s.obscuredBy).slice(0, LIST).map(s => ({ ...short(s), by: s.obscuredBy })),
    trap,
    pointerOnly,
  }
}

// Compares the focused control with itself unfocused, pixel for pixel.
async function indicator(page, rect) {
  if (!rect || rect.width < 1 || rect.height < 1) return null
  const viewport = page.viewportSize()
  const x = Math.max(0, rect.x - 8)
  const y = Math.max(0, rect.y - 8)
  const clip = {
    x,
    y,
    width: Math.min(viewport.width - x, rect.width + 16),
    height: Math.min(viewport.height - y, rect.height + 16),
  }
  if (clip.width < 1 || clip.height < 1) return null
  const focused = await page.screenshot({ clip, animations: 'disabled', caret: 'hide' })
  await page.evaluate(() => globalThis.__ix.blur())
  const blurred = await page.screenshot({ clip, animations: 'disabled', caret: 'hide' })
  await page.evaluate(() => globalThis.__ix.refocus())
  return !focused.equals(blurred)
}

async function axe(page) {
  // axe fetches stylesheets itself, and its failed requests are not the page's errors.
  page.removeAllListeners('console')
  await page.evaluate(axeSource)
  const result = await page.evaluate(() =>
    globalThis.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      resultTypes: ['violations'],
    }),
  )
  return result.violations.map(v => ({
    rule: v.id,
    impact: v.impact,
    help: v.help,
    total: v.nodes.length,
    targets: v.nodes.slice(0, 5).map(n => n.target.join(' ')),
  }))
}

// ---------------------------------------------------------------- page side
// Each function below runs inside the page and can only see its arguments
// and globalThis.__ix, which helpers() installs.

function helpers() {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const paint = canvas.getContext('2d', { willReadFrequently: true })
  let last = null
  const keys = new WeakMap()
  let count = 0

  // Any colour the browser understands (oklch, color-mix, lab...) as sRGB.
  const rgba = css => {
    if (!css || css === 'transparent') return [0, 0, 0, 0]
    paint.clearRect(0, 0, 1, 1)
    paint.fillStyle = '#000'
    paint.fillStyle = css
    paint.fillRect(0, 0, 1, 1)
    const [r, g, b, a] = paint.getImageData(0, 0, 1, 1).data
    return [r, g, b, a / 255]
  }
  const over = ([r, g, b, a], [R, G, B]) => [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a), 1]
  const luminance = rgb =>
    rgb.slice(0, 3).reduce((sum, v, i) => {
      const c = v / 255
      const linear = c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
      return sum + linear * [0.2126, 0.7152, 0.0722][i]
    }, 0)
  const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return Math.round(((hi + 0.05) / (lo + 0.05)) * 100) / 100
  }
  const hex = rgb => `#${rgb.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('')}`

  // The browser's own canvas colour shows wherever nothing else is painted.
  const canvasColour = () => {
    const scheme = getComputedStyle(document.documentElement).colorScheme
    const dark = scheme.includes('dark') && (!scheme.includes('light') || matchMedia('(prefers-color-scheme: dark)').matches)
    return dark ? [18, 18, 18, 1] : [255, 255, 255, 1]
  }

  // What is painted behind an element: the colour, or null when an image,
  // gradient, video or canvas is part of it.
  const backdrop = el => {
    const layers = []
    const rect = el.getBoundingClientRect()
    const x = rect.left + Math.min(rect.width / 2, 8)
    const y = rect.top + rect.height / 2
    const inView = x >= 0 && y >= 0 && x < innerWidth && y < innerHeight
    const stack = inView ? document.elementsFromPoint(x, y) : []
    const start = stack.indexOf(el)
    const chain = start >= 0 ? stack.slice(start) : []
    if (start < 0) for (let node = el; node; node = node.parentElement) chain.push(node)
    for (const node of chain) {
      const style = getComputedStyle(node)
      if (node !== el && /^(IMG|VIDEO|CANVAS|PICTURE|IFRAME)$/.test(node.tagName)) return null
      if (style.backgroundImage !== 'none') return null
      const colour = rgba(style.backgroundColor)
      if (colour[3] > 0) layers.push(colour)
      if (colour[3] >= 1) break
    }
    return layers.reduceRight((below, layer) => over(layer, below), canvasColour())
  }

  const visible = el =>
    el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) ?? el.getClientRects().length > 0

  const selector = el => {
    if (el.id && document.querySelectorAll(`#${CSS.escape(el.id)}`).length === 1) return `#${CSS.escape(el.id)}`
    const parts = []
    for (let node = el; node && node !== document.body && parts.length < 4; node = node.parentElement) {
      if (node.id && document.querySelectorAll(`#${CSS.escape(node.id)}`).length === 1) {
        parts.unshift(`#${CSS.escape(node.id)}`)
        break
      }
      let part = node.tagName.toLowerCase()
      const cls = [...node.classList].filter(c => /^[a-z][\w-]*$/i.test(c) && c.length < 30).slice(0, 2)
      if (cls.length) part += `.${cls.join('.')}`
      const twins = node.parentElement ? [...node.parentElement.children].filter(c => c.tagName === node.tagName) : []
      if (twins.length > 1) part += `:nth-of-type(${twins.indexOf(node) + 1})`
      parts.unshift(part)
    }
    return parts.join(' > ')
  }

  const text = (el, max = 60) => (el.innerText ?? el.textContent ?? '').replace(/\s+/g, ' ').trim().slice(0, max)
  const at = el => ({ selector: selector(el), text: text(el) || undefined })

  globalThis.__ix = {
    rgba, over, ratio, hex, backdrop, visible, selector, text, at,
    describe: el => ({ visible: visible(el), tag: el.tagName.toLowerCase(), role: el.getAttribute('role'), at: at(el) }),
    blur: () => {
      last = document.activeElement
      last?.blur()
    },
    refocus: () => last?.focus({ preventScroll: true }),
    focused: () => {
      const el = document.activeElement
      if (!el || el === document.body || el === document.documentElement) return null
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      const r = el.getBoundingClientRect()
      const labelledBy = (el.getAttribute('aria-labelledby') ?? '').split(/\s+/).map(id => document.getElementById(id)).filter(Boolean)
      const name = (el.getAttribute('aria-label') || labelledBy.map(l => text(l, 40)).join(' ') ||
        [...(el.labels ?? [])].map(l => text(l, 40)).join(' ') || text(el, 40) || el.getAttribute('title') || '').trim()
      // Hidden when no sample point inside the control lands on it.
      const points = [[0.5, 0.5], [0.1, 0.1], [0.9, 0.1], [0.1, 0.9], [0.9, 0.9]]
      let cover = null
      const hidden = points.every(([fx, fy]) => {
        const hit = document.elementFromPoint(r.left + r.width * fx, r.top + r.height * fy)
        if (!hit || el.contains(hit) || hit.contains(el)) return false
        cover ??= hit
        return true
      })
      if (!keys.has(el)) keys.set(el, ++count)
      return {
        key: keys.get(el),
        selector: selector(el),
        name: name.slice(0, 40),
        rect: { x: r.left, y: r.top, width: r.width, height: r.height },
        obscuredBy: hidden && cover ? selector(cover) : undefined,
      }
    },
  }
}

function documentFacts() {
  const meta = document.querySelector('meta[name="viewport"]')?.getAttribute('content') ?? null
  const scale = meta?.match(/maximum-scale\s*=\s*([\d.]+)/i)
  const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6, [role="heading"]')]
    .filter(h => globalThis.__ix.visible(h))
    .map(h => ({ level: Number(h.getAttribute('aria-level') ?? h.tagName.slice(1)), text: globalThis.__ix.text(h) }))
  const skips = []
  headings.forEach((h, i) => {
    const before = headings[i - 1]?.level ?? 0
    if (h.level > before + 1) skips.push(`h${before || 0} to h${h.level}: "${h.text}"`)
  })
  return {
    title: document.title || null,
    lang: document.documentElement.getAttribute('lang') || null,
    viewport: meta,
    blocksZoom: !!meta && (/user-scalable\s*=\s*(no|0)/i.test(meta) || (!!scale && Number(scale[1]) < 2)),
    headings: headings.slice(0, 30),
    h1: headings.filter(h => h.level === 1).length,
    skippedLevels: skips,
    main: document.querySelectorAll('main, [role="main"]').length,
    rootBackground: globalThis.__ix.hex(globalThis.__ix.backdrop(document.body) ?? [0, 0, 0]),
  }
}

function rootBackground() {
  return globalThis.__ix.hex(globalThis.__ix.backdrop(document.body) ?? [0, 0, 0])
}

function contrast(limit) {
  const ix = globalThis.__ix
  const failures = new Map()
  let checked = 0
  let unknown = 0
  const inactive = el => el.closest('[disabled], [aria-disabled="true"], [inert], fieldset:disabled')
  const owners = new Set()
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode() && owners.size < 2000) {
    const node = walker.currentNode
    if (node.textContent.trim() && node.parentElement) owners.add(node.parentElement)
  }
  const record = (el, fg, bg, size, weight, required) => {
    const value = ix.ratio(fg, bg)
    if (value >= required) return
    const key = `${ix.hex(fg)} on ${ix.hex(bg)} at ${size}px/${weight}`
    const entry = failures.get(key) ?? { ratio: value, required, foreground: ix.hex(fg), background: ix.hex(bg), size, weight, total: 0, samples: [] }
    entry.total++
    if (entry.samples.length < 3) entry.samples.push(ix.at(el))
    failures.set(key, entry)
  }
  for (const el of owners) {
    if (!ix.visible(el) || inactive(el) || /^(OPTION|SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName)) continue
    const style = getComputedStyle(el)
    const size = Math.round(parseFloat(style.fontSize) * 10) / 10
    const weight = Number(style.fontWeight) || 400
    const large = size >= 24 || (size >= 18.66 && weight >= 700)
    const bg = ix.backdrop(el)
    checked++
    if (!bg) {
      unknown++
      continue
    }
    let opacity = 1
    for (let node = el; node; node = node.parentElement) opacity *= Number(getComputedStyle(node).opacity)
    const fg = ix.rgba(style.color)
    fg[3] *= opacity
    record(el, ix.over(fg, bg), bg, size, weight, large ? 3 : 4.5)
  }
  const placeholders = []
  const boundaries = []
  for (const field of document.querySelectorAll('input, textarea, select')) {
    if (!ix.visible(field) || inactive(field) || /^(hidden|checkbox|radio|range|color|submit|button|reset|image|file)$/.test(field.type)) continue
    const own = getComputedStyle(field)
    const outside = ix.backdrop(field.parentElement ?? document.body)
    if (!outside) continue
    const inside = ix.over(ix.rgba(own.backgroundColor), outside)
    if (field.placeholder && !field.value) {
      const colour = ix.over(ix.rgba(getComputedStyle(field, '::placeholder').color), inside)
      const value = ix.ratio(colour, inside)
      if (value < 4.5) placeholders.push({ ...ix.at(field), placeholder: field.placeholder.slice(0, 40), ratio: value })
    }
    // A field's edge needs 3:1 against its surroundings, from a border or a fill.
    const border = parseFloat(own.borderBottomWidth) > 0 ? ix.ratio(ix.over(ix.rgba(own.borderBottomColor), outside), outside) : 1
    const fill = ix.ratio(inside, outside)
    if (Math.max(border, fill) < 3) boundaries.push({ ...ix.at(field), border, fill })
  }
  return {
    checked,
    unknown,
    failures: [...failures.values()].sort((a, b) => b.total - a.total).slice(0, limit),
    failingPairs: failures.size,
    placeholders: placeholders.slice(0, limit),
    fieldEdges: boundaries.slice(0, limit),
  }
}

function layout(limit) {
  const ix = globalThis.__ix
  const width = document.documentElement.clientWidth
  const scrolls = document.documentElement.scrollWidth > width + 1
  const clipsX = el => {
    for (let node = el.parentElement; node && node !== document.body; node = node.parentElement) {
      if (getComputedStyle(node).overflowX !== 'visible') return true
    }
    return false
  }
  const outside = []
  for (const el of document.body.querySelectorAll('*')) {
    // A moving element's box is mid-flight; its resting place is what counts.
    if (!ix.visible(el) || el.getAnimations().length) continue
    const r = el.getBoundingClientRect()
    if ((r.right > width + 1 || r.left < -1) && r.width > 0 && !clipsX(el)) outside.push(el)
  }
  // Report the outermost offenders only: their children overflow with them.
  const roots = outside.filter(el => !outside.includes(el.parentElement))
  const clipped = []
  for (const el of document.body.querySelectorAll('*')) {
    if (clipped.length >= limit || !ix.visible(el) || !ix.text(el)) continue
    const style = getComputedStyle(el)
    if (style.overflow === 'visible' && style.overflowX === 'visible' && style.overflowY === 'visible') continue
    if (/^(auto|scroll)$/.test(style.overflowX) || /^(auto|scroll)$/.test(style.overflowY)) continue
    const cut = el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1
    if (cut && el.children.length === 0) {
      clipped.push({ ...ix.at(el), fullTextReachable: !!(el.getAttribute('title') || el.getAttribute('aria-label')) })
    }
  }
  return {
    width,
    scrollsSideways: scrolls,
    outsideViewport: { total: roots.length, items: roots.slice(0, limit).map(el => ix.at(el)) },
    clippedText: clipped,
  }
}

function targets(limit) {
  const ix = globalThis.__ix
  const query = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"],' +
    ' [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="menuitem"], [tabindex]:not([tabindex="-1"])'
  const all = [...document.querySelectorAll(query)].filter(el => ix.visible(el) && !el.closest('[inert]'))
  const inline = el => {
    if (el.tagName !== 'A' || getComputedStyle(el).display !== 'inline') return false
    const block = el.parentElement
    return !!block && ix.text(block, 500).length > ix.text(el, 500).length + 10
  }
  const area = el => {
    // A label that toggles its control is part of the target.
    let r = el.getBoundingClientRect()
    for (const label of el.labels ?? []) {
      const l = label.getBoundingClientRect()
      if (l.width * l.height > r.width * r.height) r = l
    }
    return r
  }
  const boxes = all.filter(el => !inline(el)).map(el => {
    const r = area(el)
    return { el, r, cx: r.left + r.width / 2, cy: r.top + r.height / 2, small: r.width < 24 || r.height < 24 }
  })
  const distanceToRect = (x, y, r) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom))
  const failing = []
  for (const t of boxes.filter(b => b.small)) {
    // WCAG 2.5.8 spacing exception: a 24px circle on the target's centre
    // must not touch another target or another small target's circle.
    const clash = boxes.find(o => o !== t && !o.el.contains(t.el) && !t.el.contains(o.el) &&
      (distanceToRect(t.cx, t.cy, o.r) < 12 || (o.small && Math.hypot(o.cx - t.cx, o.cy - t.cy) < 24)))
    if (clash) failing.push({ ...ix.at(t.el), size: `${Math.round(t.r.width)}x${Math.round(t.r.height)}`, near: ix.selector(clash.el) })
  }
  const under44 = boxes.filter(b => b.r.width < 44 || b.r.height < 44)
  return {
    checked: boxes.length,
    failing: { total: failing.length, items: failing.slice(0, limit) },
    under44: { total: under44.length, items: under44.slice(0, 5).map(b => ({ ...ix.at(b.el), size: `${Math.round(b.r.width)}x${Math.round(b.r.height)}` })) },
  }
}

function smallInputs(limit) {
  const ix = globalThis.__ix
  const small = [...document.querySelectorAll('input, select, textarea')]
    .filter(el => ix.visible(el) && !/^(hidden|checkbox|radio|range|color|submit|button|reset|image|file)$/.test(el.type))
    .filter(el => parseFloat(getComputedStyle(el).fontSize) < 16)
  return { under16px: small.length, items: small.slice(0, limit).map(el => ({ ...ix.at(el), size: getComputedStyle(el).fontSize })) }
}

function labelInName(limit) {
  const ix = globalThis.__ix
  const found = []
  for (const el of document.querySelectorAll('[aria-label]')) {
    const shown = ix.text(el, 80).toLowerCase()
    const label = el.getAttribute('aria-label').toLowerCase()
    if (ix.visible(el) && shown && /[a-z0-9]/.test(shown) && !label.includes(shown)) {
      found.push({ ...ix.at(el), ariaLabel: el.getAttribute('aria-label') })
    }
  }
  return { total: found.length, items: found.slice(0, limit) }
}

function pointerOnlyControls(limit) {
  const ix = globalThis.__ix
  const focusable = 'a[href], button, input, select, textarea, summary, [tabindex], [contenteditable="true"], label, iframe'
  const found = []
  for (const el of document.body.querySelectorAll('*')) {
    if (getComputedStyle(el).cursor !== 'pointer' || !ix.visible(el)) continue
    if (el.closest(focusable) || el.querySelector(focusable)) continue
    if (getComputedStyle(el.parentElement ?? el).cursor === 'pointer' && !el.parentElement?.matches('body')) continue
    found.push(ix.at(el))
  }
  return { total: found.length, items: found.slice(0, limit) }
}

function animations(limit) {
  const ix = globalThis.__ix
  const moving = /^(transform|translate|scale|rotate|left|top|right|bottom|inset|margin|width|height|background-position|offset)/
  const running = document.getAnimations().filter(a => a.playState === 'running')
  const items = running.map(a => {
    const timing = a.effect?.getComputedTiming?.() ?? {}
    const props = [...new Set((a.effect?.getKeyframes?.() ?? []).flatMap(k => Object.keys(k)))]
      .filter(p => !/^(offset|computedOffset|easing|composite)$/.test(p))
      .map(p => p.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`))
    const target = a.effect?.target
    return {
      kind: a.constructor.name,
      name: a.animationName ?? a.transitionProperty ?? a.id ?? '',
      target: target ? ix.selector(target) : null,
      duration: timing.duration,
      endless: timing.iterations === Infinity,
      properties: props,
      moves: props.some(p => moving.test(p)),
    }
  })
  const videos = [...document.querySelectorAll('video')].filter(v => !v.paused && ix.visible(v)).map(v => ix.at(v))
  return {
    running: items.length,
    endless: items.filter(i => i.endless).length,
    moving: items.filter(i => i.moves).length,
    items: items.slice(0, limit),
    playingVideos: videos.slice(0, limit),
  }
}
