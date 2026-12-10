---
name: verify
description: Prove a change works before it is committed, pushed or merged. Runs the repo's own CI checks from fast to slow, exercises the change itself, tries its edge cases, and reports what passed, failed and wasn't run. Writes the pull request from that evidence when asked. Use when asked to verify, check or test a change, make sure nothing broke, or get it ready to push or open a PR.
argument-hint: "[changes | pr]"
---

# Verify

Scope: $ARGUMENTS

Prove what the change does and that it broke nothing, with evidence for every claim. Change no code unless asked to fix what you find.

## 1. Scope the change

1. Find the base: `git merge-base HEAD origin/<default branch>`. The change is that range plus uncommitted work (`git status`, `git diff`). Never check out, stash or reset: the person may have work open.
2. Sort what changed: docs only, configuration, code, interface, schema or migration, dependencies. This decides which checks apply.

## 2. Find the real gate

Read [checks.md](${CLAUDE_PLUGIN_ROOT}/rules/checks.md). The CI config is the source of truth: list each job's steps and map each one to a local command. Steps that can't run here (secrets, external services) go in the report as **Not run**, with the reason.

## 3. Run fast to slow

1. **Always**: format check, lint, typecheck, unit tests. For a docs-only change, run only the checks that read docs (links, spelling, format), stop, and say so.
2. **When the change reaches them**: build, integration and end-to-end tests.

Stop at the first tier that fails and report it. Run a slower tier anyway only when it would tell you something the failure doesn't.

## 4. Exercise the change itself

Checks show the old behaviour still works; they rarely show the new one does. Use what changed: call the function or command with real input, send the request, or start the app and go through the feature. Look at anything visible. If the repo has a spec for the change, mark each acceptance criterion met, not met or not checked. Ask before starting anything long-running, and stop whatever you start.

## 5. Try the edges

Read [edges.md](edges.md) and pick the cases that apply to what changed. Try each one and note what happened.

## 6. Judge failures honestly

- A failure belongs to this change until shown otherwise. To call it pre-existing, show it failing on the base commit, in a separate worktree (`git worktree add <dir> <base>`), never by checking out.
- Hold the bar in checks.md. Never skip, loosen or suppress anything to get green.

## 7. Report

```markdown
**Verdict**: Ready | Not ready | Ready, with caveats below

| Check | Command | Result |
| --- | --- | --- |
| Lint | `npm run lint` | Pass |
| Tests | `npm test` | 41 passed, 0 failed, 2 skipped |

**Not run**: what, and why.
**The change itself**: what you did and what you saw; each acceptance criterion met, not met or not checked.
**Edges**: each case tried, and what happened.
**Failures**: the output that matters, the cause, and whether it is new or was already there.
```

## 8. Open the pull request (when asked)

Read [pr.md](pr.md) and write it only from what this run proved.
