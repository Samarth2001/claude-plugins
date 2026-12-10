---
name: implement
description: Build a slice, task or spec test-first, one behaviour at a time, keeping every check green and stopping when the slice is done. Use when asked to implement a spec, plan, ticket or task, to build a feature test-first, or to do TDD or red-green-refactor.
argument-hint: "[slice, task or spec path | all]"
---

# Implement

Work: $ARGUMENTS

Build one slice so that every acceptance criterion it covers is proven by a test that failed first, then stop. With `all`, continue slice by slice until the plan is done or a stop condition below is hit.

## 1. Know the target

- Find the work: the argument, a spec in the repo (`docs/specs/`, `TASKS.md`, a linked issue), or the request itself. Take the first unfinished slice when none is named.
- If there are no acceptance criteria, write one to five as concrete examples with literal values, and show them before coding. Skip that for a change of a few lines.
- Read the code the slice touches, and the tests next to it.

## 2. Get a baseline

Read [checks.md](${CLAUDE_PLUGIN_ROOT}/rules/checks.md) and find the repo's commands. Run the full suite once before changing anything. If it is already red, stop and report what fails: building on a red suite hides what you break.

## 3. One behaviour at a time

Read [tests.md](${CLAUDE_PLUGIN_ROOT}/rules/tests.md) before the first test. Then for each behaviour in the slice:

1. **Red**: write one test for it, through the public interface, with expected values from the spec or a worked example. Run it and see it fail for the expected reason.
2. **Green**: write the least code that makes it pass. Run the focused test.
3. **Refactor** while green, only in code this slice touches. Run the test again.

Never write a batch of tests and then all the code. Where a test adds nothing (configuration, copy, styling), say so and check another way: typecheck, run it, look at it.

Before using an API you are unsure of, take its version from the lockfile and read the docs for that version (the installed package's types or README first, then its official docs). Don't guess signatures.

## 4. Stay inside the slice

- Change only what the slice needs. Note anything else you spot under **Noticed, not touched** and leave it.
- No new dependency, rename, reformat or drive-by refactor unless asked.
- After about 100 lines without running a test, stop and run it.

## 5. Finish the slice

1. Run format, lint, typecheck and the full suite as CI would. All green, or stop.
2. If you are committing, stage only the files you changed (never `git add -A` or `git add .`), and describe the behaviour added in the message. Don't push unless asked.
3. Tick the slice where the plan lives.
4. Report: the criteria now met and the test proving each, the commands run with their results, anything under Noticed, not touched, and the next slice.

## Stop and ask when

- A test can only pass by changing what it asserts.
- The spec is silent on a choice, or contradicts the code.
- The next step touches production data, secrets, authentication, payments, a migration, a public API, or anything that can't be undone.
- The same step has failed twice.
