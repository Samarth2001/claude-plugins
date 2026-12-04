// Scores a plugin's eval suite on an earlier version and on the working tree
// and prints the cases side by side, to show whether a change is better.
// Both sides run the working tree's evals/, so the graders are the same.
//
//   node --experimental-strip-types scripts/eval-compare.mts <name> [--ref <ref>] [-- <eval options>]
//
//   --ref <ref>   the version to compare against (default: the plugin's latest <name>--v<version> tag)
//
// Options after -- go to both runs, for example --runs 5, --model, --scaffold
// and --allow-tools Bash Write Edit. Each side runs with the plugin only, with
// no baseline arm. Results and both HTML reports are kept in
// plugins/<name>/evals/results/compare-<time>/.

import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { ROOT, exists } from './lib.mts'

type Run = { error: string | null; skippedPaidGraders?: boolean }
type Result = {
  partial?: boolean
  partialReason?: string
  costUsd?: number
  aggregates: { overallScore: number }
  cases: { name: string; aggregates: { score: number }; arms?: { with?: Run[] } }[]
}

function fail(message: string): never {
  console.error(message)
  process.exit(1)
}

const split = process.argv.indexOf('--')
const forwarded = split === -1 ? [] : process.argv.slice(split + 1)
const { values, positionals } = parseArgs({
  args: process.argv.slice(2, split === -1 ? undefined : split),
  allowPositionals: true,
  options: { ref: { type: 'string' } },
})

const name = positionals[0] ?? fail('usage: scripts/eval-compare.mts <name> [--ref <ref>] [-- <eval options>]')
const plugin = `plugins/${name}`
if (!exists(`${plugin}/evals`)) fail(`${plugin}/evals/ does not exist`)

const root = fileURLToPath(ROOT)
function git(...args: string[]): string {
  const run = spawnSync('git', args, { cwd: root, encoding: 'utf8' })
  if (run.status !== 0) throw new Error(`git ${args[0]}: ${run.stderr.trim()}`)
  return run.stdout.trim()
}
const ref = values.ref ?? (git('tag', '--list', `${name}--v*`, '--sort=-v:refname').split('\n')[0] ||
  fail(`${name} has no release tag yet: pass --ref <commit or branch>`))

const results = join(root, plugin, 'evals/results', `compare-${new Date().toISOString().replace(/[:.]/g, '-')}`)

let before: Result
let after: Result
try {
  ;[before, after] = compare()
} catch (error) {
  fail(error instanceof Error ? error.message : String(error))
}

// The earlier version is checked out beside the repository, given the
// working tree's evals/, and removed again whatever happens.
function compare(): [Result, Result] {
  const scratch = mkdtempSync(join(tmpdir(), `eval-compare-${name}-`))
  const checkout = join(scratch, 'before')
  try {
    git('worktree', 'add', '--detach', '--quiet', checkout, ref)
    const old = join(checkout, plugin)
    if (!existsSync(join(old, '.claude-plugin/plugin.json'))) throw new Error(`${plugin} does not exist at ${ref}`)
    rmSync(join(old, 'evals'), { recursive: true, force: true })
    cpSync(join(root, plugin, 'evals'), join(old, 'evals'), {
      recursive: true,
      filter: source => source !== join(root, plugin, 'evals/results'),
    })
    return [
      evaluate(`before (${ref})`, old, join(results, 'before')),
      evaluate('after (working tree)', join(root, plugin), join(results, 'after')),
    ]
  } finally {
    if (existsSync(checkout)) git('worktree', 'remove', '--force', checkout)
    rmSync(scratch, { recursive: true, force: true })
  }
}

function evaluate(label: string, dir: string, output: string): Result {
  console.log(`\n${label}`)
  // Both sides are this repository's own code, so the trust prompt would ask
  // about code you are already running.
  spawnSync('claude', ['plugin', 'eval', dir, '--ablation', 'none', '--no-publish', '--trust-plugin', '--output-dir', output, ...forwarded], {
    stdio: 'inherit',
  })
  const file = join(output, 'aggregate-result.json')
  if (!existsSync(file)) throw new Error(`the ${label} run wrote no results`)
  return JSON.parse(readFileSync(file, 'utf8'))
}

const pct = (score?: number) => (score === undefined ? '-' : `${Math.round(score * 100)}%`)
const change = (a?: number, b?: number) => {
  if (a === undefined || b === undefined) return '-'
  const points = Math.round((b - a) * 100)
  return points > 0 ? `+${points}` : String(points)
}
const score = (result: Result, name: string) => result.cases.find(c => c.name === name)?.aggregates.score

const names = [...new Set([...before.cases, ...after.cases].map(c => c.name))]
const rows = [
  ['case', 'before', 'after', 'change'],
  ...names.map(n => [n, pct(score(before, n)), pct(score(after, n)), change(score(before, n), score(after, n))]),
  ['overall', pct(before.aggregates.overallScore), pct(after.aggregates.overallScore),
    change(before.aggregates.overallScore, after.aggregates.overallScore)],
]
const widths = rows[0].map((_, i) => Math.max(...rows.map(r => r[i].length)))
console.log(`\n${rows.map(r => r.map((cell, i) => (i === 0 ? cell.padEnd(widths[i]) : cell.padStart(widths[i]))).join('  ')).join('\n')}`)

for (const [label, result] of [['before', before], ['after', after]] as const) {
  if (result.partial) console.log(`${label}: partial (${result.partialReason}), so its scores are not comparable`)
  const runs = result.cases.flatMap(c => c.arms?.with ?? [])
  const errored = runs.filter(r => r.error).length
  const unjudged = runs.filter(r => r.skippedPaidGraders).length
  if (errored) console.log(`${label}: ${errored} of ${runs.length} runs ended abnormally`)
  if (unjudged) console.log(`${label}: ${unjudged} of ${runs.length} runs skipped their judge graders`)
}
const cost = (before.costUsd ?? 0) + (after.costUsd ?? 0)
console.log(`\ncost about $${cost.toFixed(2)}; reports in ${results}`)
