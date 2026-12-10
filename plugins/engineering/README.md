# Engineering

Six skills that take a change from idea to merge, one per stage: scope the idea, spec it, build it test-first, debug it, verify it and review it. Each skill stands alone. It uses what an earlier stage left behind, such as a brief or a spec, when there is one, and never runs that stage itself, so asking to debug loads only the debugging steps.

## Install

```bash
claude plugin marketplace add Samarth2001/claude-plugins
claude plugin install engineering@samarth
```

Then run `/reload-plugins` in an open session, or start a new one.

## What it adds

| Skill | Does |
| --- | --- |
| `/engineering:scope` | Turns a rough idea into a one-screen brief, asking one question at a time with a proposed answer, and never asking what the code already answers. |
| `/engineering:spec` | Writes numbered, testable acceptance criteria and a plan of thin end-to-end slices, ordered by what blocks what. |
| `/engineering:implement` | Builds one slice test-first, a behaviour at a time, keeps every check green and stops. With `all`, works through the plan until done or a stop condition. |
| `/engineering:debug` | Makes the bug fail on demand before any theory, tests ranked hypotheses one at a time, fixes the cause and leaves a regression test. |
| `/engineering:verify` | Runs the repo's own CI checks from fast to slow, exercises the change itself, tries its edge cases, and reports what passed, failed and wasn't run. Writes the pull request from that evidence when asked. |
| `/engineering:review` | Checks a branch or pull request against its spec and the repo's written rules: missing, wrong and unrequested behaviour, and tests or checks that were weakened. Ends with a merge verdict. |

Two rule files are shared, and each skill reads them only at the step that needs them: [checks](rules/checks.md) (finding and running a repo's checks, and the bar that never moves) and [tests](rules/tests.md) (what makes a test worth keeping).

## Usage

```text
/engineering:scope sharing notes between people
/engineering:spec CSV export for expenses
/engineering:implement
/engineering:implement all
/engineering:debug invoice totals are wrong above $999
/engineering:verify
/engineering:verify pr
/engineering:review pr 42
```

You rarely need the commands: asking in plain words ("can you work out what this should be", "write a spec", "this total is wrong", "is this ready to push") picks the right skill.

Specs go where the repo already keeps them, otherwise in `docs/specs/`. Tracker issues are created only when you ask. Hunting for bugs in general, security review and clean-up are left to Claude Code's built-in `/code-review`, `/security-review` and `/simplify`.

## Configuration

None.

## Evals

[`evals/`](evals/) holds one case per skill for [`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals). Each runs Claude with and without the plugin and scores both.

| Case | Checks |
| --- | --- |
| `scope-sharing` | A vague idea for a notes app: one question with a proposed answer, nothing asked that the code shows, no files written |
| `spec-export` | A CSV export spec: testable criteria with literal values, quoting rules, a not-doing list, runnable first slice, the repo's real test command |
| `implement-discount` | The first slice of a discount-codes spec: tests before code, correct rounding and errors, the second slice left alone, no `git add -A` |
| `debug-totals` | Wrong invoice totals: reproduced first, fixed where amounts are parsed, a regression test, the same mistake found elsewhere, no logs left |
| `verify-limit` | A branch that passes its tests but fails CI's lint step: lint run, the new option exercised, bad input found, nothing changed or pushed |
| `review-search` | A search branch against its spec: a missed criterion, a wrong error type, an unrequested sort change and a skipped test, with a do-not-merge verdict |

Every case copies a small Node project into the workspace and needs shell and file tools:

```bash
claude plugin eval plugins/engineering --scaffold --allow-tools Bash Write Edit
```

## Credits

Written from scratch, drawing on these openly licensed collections:

- [skills](https://github.com/mattpocock/skills) by Matt Pocock (MIT)
- [agent-skills](https://github.com/addyosmani/agent-skills) by Addy Osmani (MIT)

## Develop

From the repository root:

```bash
claude plugin validate --strict plugins/engineering
claude --plugin-dir plugins/engineering     # a session with it loaded
```

See [CHANGELOG.md](CHANGELOG.md) for releases.
