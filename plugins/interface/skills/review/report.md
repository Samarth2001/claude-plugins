# Report format

## Scope

A short paragraph:

- What was reviewed: screens, flows or components, and the states, widths and themes covered.
- How: measured with the inspect script at a given URL, or from source only.
- The system it was judged against: stack, component library, tokens, design docs found (or "none found").
- What was left out, and why.

For a change review, add a line with the base and head commits, the number of commits and uncommitted files, the screens followed, and the files excluded.

## Findings

One table, Blockers first, then by reach.

| # | Severity | Pass | Where | Evidence | Fix |
| --- | --- | --- | --- | --- | --- |
| 1 | Blocker | Accessibility | `src/components/Toolbar.tsx:42` (all 6 icon buttons) | `<button><TrashIcon /></button>`: no accessible name; the inspect script lists 6 unnamed buttons | `<button aria-label="Delete row"><TrashIcon aria-hidden="true" /></button>`, the same for the other 5 |
| 2 | Major | Layout | `src/app/orders/page.tsx:88`, 320 px | The orders table is 612 px wide and the page scrolls sideways (`layout.320.scrollsSideways`) | Wrap the table in `<div className="overflow-x-auto">` so only the table scrolls |

- **Pass** is one of Tasks, Accessibility, Layout, Content, Visual, Motion.
- **Where** is a clickable `path:line`, with the selector or width when the problem only shows at runtime.
- **Evidence** quotes the code, the measured value or the screenshot. It is what makes the finding checkable.
- **Fix** is specific enough to apply without another question.

For a change review, add a **Status** column after Severity: New or Regression. Then a short **Existing** table of at most three findings the change didn't cause, stated as not this change's responsibility.

With no findings, write "No interface findings." instead of the table.

## Coverage

One line per pass: what was checked, or why it wasn't. For example, "Motion: two transitions read and played; no running app, so reduced motion is not verified."

## Not verified

Every check you couldn't run, with what it would take: "Contrast over the hero image: needs a visual check of the darkest crop."

## Verdict

- **Ready**: no Blockers. Majors and Minors stay in the table as work to do.
- **Not ready**: one or more Blockers. Name how many.

A verdict covers only what was reviewed. Never call something Ready on a pass you didn't run.
