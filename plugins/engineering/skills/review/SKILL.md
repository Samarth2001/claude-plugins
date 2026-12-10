---
name: review
description: Review a branch or pull request against what it was meant to do and the repo's written rules. Finds missing, partial, wrong and unrequested behaviour, weakened tests and checks, and broken rules, each with evidence, and ends with a merge verdict. Use when asked to review a branch, PR or diff, or to check that a change does what was asked.
argument-hint: "[base ref | pr <number>]"
---

# Review

Target: $ARGUMENTS

Judge whether this change does what was asked, nothing more, without lowering the bar, and within the repo's own rules. Change nothing. Never check out, switch, stash or reset.

## 1. Pin the change

- **A branch**: the base is the argument, or `git merge-base HEAD origin/<default branch>`. Add uncommitted work and say so.
- **A pull request**: `gh pr view <number>` for its description and linked issues, `git fetch origin pull/<number>/head`, then diff against its base.
- If the ref doesn't resolve or the diff is empty, say so and stop.
- List the commits and files. Leave out lockfiles, snapshots and generated files, but note any dependency that was added, removed or moved a major version.

## 2. Find what it was meant to do

Look in order: the argument, the PR description and its linked issues, issue references in commit messages, a spec in the repo matching the branch or feature, then ask. With none, say **No spec found** and review against what the PR description and commit messages claim.

Number the requirements, reusing the spec's numbers (AC1, AC2) when it has them.

## 3. Find the rules

Read `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md` and any docs on style or architecture. Only written rules count as broken rules. Skip anything the linter or CI already enforces. Your own preferences go under Suggestions, labelled as such.

## 4. Check it against the requirements

For each requirement:

- **Met**: where, and which test proves it.
- **Partial** or **Missing**: what is absent.
- **Wrong**: it is there but behaves differently. Show the input and the result. Run the relevant test or a short check when reading the code can't settle it, without changing any file.

Then list **Unrequested** behaviour: anything the change does that no requirement asks for, such as a changed default, a new option, a reordered output or a widened API. Quote the requirement line for every finding in this section.

## 5. Check the bar

Read [tests.md](${CLAUDE_PLUGIN_ROOT}/rules/tests.md) and [checks.md](${CLAUDE_PLUGIN_ROOT}/rules/checks.md).

- Each new behaviour has a test that would fail without it.
- In the diff, look for anything that lowers the bar listed in checks.md: skipped or deleted tests, loosened assertions, expected values changed to match output, suppressions, lowered thresholds, removed CI steps. Each is a finding unless a requirement asks for it.
- Claims in the PR description ("tested on X", "no behaviour change") match what the diff and its tests show.

## 6. Check the rules

For each break, quote the rule and where it is written, and point to the line that breaks it.

## 7. Report

Use [report.md](report.md).
