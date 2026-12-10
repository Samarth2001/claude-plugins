---
name: debug
description: Find and fix the root cause of a bug, failing test, crash, flaky behaviour or slowdown. Builds a reproduction that fails on demand before any theory, tests ranked hypotheses one at a time, and leaves a regression test. Use when something is broken, wrong, intermittent or slower than it should be, or when asked to debug or diagnose.
argument-hint: "[symptom]"
---

# Debug

Symptom: $ARGUMENTS

Find why it happens, fix it where it starts, and prove it with a test that failed before the fix.

## 1. Pin the symptom

Write down what was expected, what happened instead (the exact error text or output), where it shows, since when, and how often. If one missing fact blocks reproduction, ask for that fact only.

## 2. Make it fail on demand

No theories and no fixes until one command:

- reproduces the reported symptom itself, not a nearby one;
- fails the same way on every run (for an intermittent bug, reliably under a forcing loop);
- runs in seconds, with no person in the loop.

Usually this is a failing test at the level of the bug; otherwise a short script. If the obvious route doesn't reproduce it, read [loops.md](loops.md). If nothing does, stop: say what you tried and ask for the one thing that would reproduce it (the input, the logs, the environment, access). Don't fix blind.

- **A regression with a known good version**: `git bisect run` with the command.
- **A slowdown**: measure a baseline in numbers first, several times, so you know the noise.

## 3. Shrink it

Cut the input, the code path and the configuration until every part left is needed: removing any one of them makes the failure go away.

## 4. Test hypotheses one at a time

1. Write three to five, ranked by how likely and how cheap to test. Each must be falsifiable: "if X is the cause, changing Y makes the command pass".
2. Test them in order, changing one thing at a time, and note each result.
3. Read the actual code path end to end rather than matching the symptom to a bug you have seen before.
4. Tag every temporary log line with one marker, such as `[dbg-7f3]`, so one search removes them all.
5. If every hypothesis fails, your model of the system is wrong. Check that what runs is what you think runs: the build output, caches, configuration, environment, the version actually loaded.

## 5. Fix the cause

- Fix where the wrong value or state starts, not where it surfaces. No catch that swallows the error, no default that hides it, no retry or sleep around a race, no special case for the one reported input, unless that is the right design and you say why.
- Turn the reproduction into a regression test (read [tests.md](${CLAUDE_PLUGIN_ROOT}/rules/tests.md)). It fails before the fix for the reported reason and passes after. If there is no seam to test at, report that as a design problem.
- Search for the same mistake elsewhere. Fix copies that share the cause; list the rest.

## 6. Clean up and prove

1. Remove every tagged log line.
2. Run the repo's checks and full suite ([checks.md](${CLAUDE_PLUGIN_ROOT}/rules/checks.md)).
3. For an intermittent bug, run the forcing loop again. For a slowdown, measure again, and keep the change only if the gain is larger than the run-to-run noise.

## Report

- **Cause**: the chain from cause to symptom, in one or two sentences.
- **Fix**: what changed, and where.
- **Proof**: the regression test, and the command output before and after.
- **Same mistake elsewhere**: fixed or listed.
- **Still unknown**: anything you couldn't confirm.
