# Interface

Three skills for web interfaces: review one, build one, and animate one. All three hold the same bar: a person can finish their task with any input and any ability, the page meets WCAG 2.2 AA, and nothing is called done until it has been measured on the running page.

## Install

```bash
claude plugin marketplace add Samarth2001/claude-plugins
claude plugin install interface@samarth
```

Then run `/reload-plugins` in an open session, or start a new one.

## What it adds

| Skill | Does |
| --- | --- |
| `/interface:review` | Finds what would stop or shut out people on a page, component or change, proves each finding, ranks them by harm and ends with a verdict. Changes nothing unless asked. |
| `/interface:build` | Builds or restyles interface code in the project's own components and tokens, and checks it in a browser before calling it done. |
| `/interface:motion` | Decides whether and how something should move, builds it from recipes, and reviews existing motion. |

The bar lives in one place, [`rules/`](rules/), and all three skills read it: [tasks](rules/tasks.md), [accessibility](rules/access.md), [layout](rules/layout.md), [content](rules/content.md), [visual](rules/visual.md) and [motion](rules/motion.md).

## Usage

```text
/interface:review http://localhost:3000/settings
/interface:review changes
/interface:review pr 42
/interface:build a sign-up form with name, email and a terms checkbox
/interface:motion the account menu
/interface:motion audit
```

A change review covers your branch against its base plus uncommitted work. It never checks out or stashes anything, and it marks each finding New, Regression or Existing.

## The measuring script

[`scripts/inspect.mjs`](scripts/inspect.mjs) loads a page in headless Chromium and prints what it measured as JSON. It only reads: nothing in the project changes, and screenshots go to a temporary folder unless you pass `--out`.

```bash
node scripts/inspect.mjs http://localhost:3000 [--widths 320,390,768,1280] [--out shots] [--browser path]
```

It reports:

- Page facts: title, language, headings, landmarks, and a viewport that blocks zoom.
- Accessible names: controls with no name, fields labelled only by a placeholder, and visible labels missing from the name.
- A keyboard walk: tab order, focus with no visible change, focus hidden behind other elements, and focus traps.
- Contrast for text, placeholders and field edges, and again in dark mode when the page has a dark theme.
- Target sizes and spacing, and text fields small enough to make phones zoom.
- Sideways scroll, overflow and clipped text at each width and at 200% zoom.
- Running animations, normally and under reduced motion.
- Console errors.
- axe-core results, when the project has `axe-core` installed.

It needs Node 20 or later and Playwright in the project (`npm i -D playwright`, then `npx playwright install chromium`). Run it from the project root, and pass `--browser` with a Chromium path to use a browser that is already installed. The skills ask before installing anything; without Playwright they review the source and list what they couldn't verify. It measures the page as loaded, so states behind an interaction are reached with a short script or read from the code.

## Configuration

None.

## Evals

[`evals/`](evals/) holds five cases for [`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals). Each runs Claude with and without the plugin and scores both.

| Case | Checks |
| --- | --- |
| `review-planted` | An orders page with ten planted problems: each is found, located and ranked, and no file changes |
| `review-deliberate` | A clean page whose `DESIGN.md` documents unusual choices: none are reported as problems |
| `review-change` | A branch that removes a label and a focus style: they are reported as regressions, an older problem is kept apart, and nothing is checked out |
| `build-signup` | A sign-up page from an empty folder: labels, autocomplete, errors, focus, sizes and feedback |
| `motion-dropdown` | A menu that pops in and out: timing, curve, properties, origin, reduced motion, interruption and a fully hidden closed state |

Four cases copy sample files into the workspace, and all of them need shell and file tools:

```bash
claude plugin eval plugins/interface --scaffold --allow-tools Bash Write Edit
```

## Credits

Written from scratch, drawing on these openly licensed collections:

- [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines) by Vercel Labs (MIT)
- [skills](https://github.com/emilkowalski/skills) by Emil Kowalski (MIT)
- [skills](https://github.com/jakubkrehel/skills) by Jakub Krehel (MIT)
- [shadcn/ui](https://github.com/shadcn-ui/ui) (MIT)
- [skills](https://github.com/wondelai/skills) by wondelai, `ux-heuristics` (MIT)
- [skills](https://github.com/anthropics/skills) by Anthropic, `frontend-design` (Apache-2.0)

The accessibility rules follow [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

## Develop

From the repository root:

```bash
claude plugin validate --strict plugins/interface
claude --plugin-dir plugins/interface     # a session with it loaded
```

See [CHANGELOG.md](CHANGELOG.md) for releases.
