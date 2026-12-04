---
name: review
description: Review a web interface for the problems people actually hit, each proven with evidence and ranked by harm. Covers whether tasks can be finished, accessibility to WCAG 2.2 AA, layout at every width and zoom, copy, type, colour and motion, measured on the running page. Use when asked to review, audit, critique or QA a page, screen, component, flow or UI change, or to check whether an interface is accessible, responsive or ready to ship.
argument-hint: "[url | path | component | changes | pr <number>]"
allowed-tools: Bash(node "${CLAUDE_PLUGIN_ROOT}/scripts/inspect.mjs" *)
---

# Interface review

Find what would stop, confuse or exclude a person using this interface, prove each finding, and rank by harm. Change nothing until asked.

Target: $ARGUMENTS

## 1. Fix the scope

- **A page, screen, flow or component** named, or a URL: review that, in every state it can reach.
- **A change**: "my changes", a branch, a commit range, or `pr <number>`. Review what the change did:
  1. Find the base with `git merge-base HEAD origin/<default branch>`. The change is that range plus uncommitted work; say how many commits and how many uncommitted files. For a pull request, `git fetch origin pull/<number>/head` and diff against its base. Never check out or stash: the person may have work open.
  2. Leave out lockfiles, snapshots, generated and vendored files, and say so.
  3. A changed file matters through the screens it renders in. Follow its importers one step, two steps for tokens and shared components, at most five screens, and say how many you skipped.
  4. Read the removed lines too. A deleted focus style, label, `aria-*` attribute, alt text, `prefers-reduced-motion` block or `min-height` is a lead for a regression; confirm that nothing replaced it.
  5. Mark each finding **New** (the change made it), **Regression** (it worked before the change) or **Existing**. Report at most three Existing findings, and keep them out of the count and the verdict.
- **Nothing to review**: a clean tree, no branch, no target. Say what you found and ask. Don't fall back to the last commit.
- **Too big to cover properly**: narrow to the flow the request centres on, or the path every user takes, and name what you left out.

## 2. Learn the system

Before judging anything, read what the project decided:

- The stack, the component library (`package.json`, `components.json` for shadcn/ui, a `components/ui` folder), and the styling approach.
- Tokens: CSS custom properties, a Tailwind theme, a tokens file.
- Written rules: `DESIGN.md`, a style guide, Storybook docs, `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`.
- Supported browsers, widths, themes and languages.

A documented decision is not a finding. When it fails accessibility or blocks a task, report it once, against the decision's source, with every place it shows up.

## 3. Measure

1. Find a URL: a running dev server, a preview link, or an HTML file. If nothing is running, find the project's dev command and ask before starting it.
2. From the project root, run:

   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/scripts/inspect.mjs" <url>
   ```

   It prints JSON: names, the keyboard walk, contrast, target sizes, overflow and clipping at each width and at 200% zoom, dark mode, motion under reduced motion, and axe results when the project has axe-core. It needs Playwright in the project; if Playwright is missing, ask before installing anything, or go on without it and list what that leaves unverified.
3. Look at the screenshots it lists. Confirm each measured problem in the code before reporting it.
4. Reach states behind interactions (an open menu, a failed submit, an empty list, a dialog) with a short Playwright script or by reading the code, and say which you saw rendered.

With no running app, review the source and mark rendered claims **Not verified**.

## 4. Review in passes

Run the passes in this order, so a broken foundation isn't buried under polish. Read each file when its pass starts:

1. Tasks: [tasks.md](${CLAUDE_PLUGIN_ROOT}/rules/tasks.md)
2. Accessibility: [access.md](${CLAUDE_PLUGIN_ROOT}/rules/access.md)
3. Layout: [layout.md](${CLAUDE_PLUGIN_ROOT}/rules/layout.md)
4. Content: [content.md](${CLAUDE_PLUGIN_ROOT}/rules/content.md)
5. Visual: [visual.md](${CLAUDE_PLUGIN_ROOT}/rules/visual.md)
6. Motion: [motion.md](${CLAUDE_PLUGIN_ROOT}/rules/motion.md)

In every pass, look at each component in each state it can reach: rest, hover, focus, pressed, disabled, loading, empty, error, longest content, 320 px wide, 200% zoom, dark, reduced motion. A state that should exist and doesn't is a finding.

## 5. Prove each finding

Every finding carries:

- **Where**: `path/to/file:line`, plus the screen and selector when the problem only shows at runtime.
- **Evidence**: the code as it stands, the measured value ("2.8:1, needs 4.5:1"), or the screenshot that shows it.
- **Who it hurts and how**: "keyboard users can't reach the filter", not "bad practice".
- **The fix** in the project's own idiom: its components, tokens and CSS approach, with exact values.

Don't report from appearance what the code decides, or from code what rendering decides. If you couldn't check it, it goes under Not verified, not under findings.

## 6. Rank

- **Blocker**: someone can't finish the task, loses work, is misled into the wrong action, or is shut out (no name on a control they need, unreachable by keyboard, text they can't read).
- **Major**: the task works but is slow, confusing or error-prone; a WCAG AA failure with a workaround; a broken layout at a supported width.
- **Minor**: polish and consistency.

These are Blockers wherever they appear: a control with no accessible name; something a pointer can reach and a keyboard can't; focus with no visible indicator or hidden behind a sticky element; body text below its contrast threshold; meaning carried by colour alone; content cut off or overlapping at 320 px or 200% zoom; moving content that ignores reduced motion; an irreversible action with no confirmation or undo; an error that gives no way forward; entered data lost on error or navigation.

Within a severity, rank by reach: a token or shared component outranks the same symptom in one place. One cause is one finding, listing every location.

## 7. Prefer the cheapest correct fix

Take the first that works:

1. **Remove**: a divider that spacing already does, an animation on a frequent action, ARIA that a native element makes redundant.
2. **Use the platform**: the native element, control or focus ring instead of a rebuilt one.
3. **Use what the project has**: an existing component, variant, token or curve.
4. **Correct the value**: the right easing, size, gap or colour pair.
5. **Add**: a new token, component or rule, only when nothing above fits.

## 8. Report

Use the format in [report.md](report.md). At most 15 findings. Blockers are never cut: if there are more than 15, list every Blocker and give the count of what's left out. A short report from a real inspection beats a long padded one. No findings is a valid result.

## 9. Fix when asked

Only when asked: fix in rank order, run the inspect script and the project's own checks again, and report each finding as **Fixed** with the new evidence, or **Not fixed** with the reason.
