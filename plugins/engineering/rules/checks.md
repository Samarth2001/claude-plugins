# Checks

How to find a repository's own checks, run them, and read what they say. The bar at the end never moves.

## Find them

Look in this order. For any step, the first source that defines it wins:

1. **CI config**: `.github/workflows/*.yml`, `.gitlab-ci.yml`, `.circleci/config.yml`, `azure-pipelines.yml`, `Jenkinsfile`, `.buildkite/`. Read each job's steps and the environment it sets.
2. **Task runners**: `package.json` scripts, `Makefile`, `justfile`, `Taskfile.yml`, `tox.ini`, `noxfile.py`, `pyproject.toml`, `Cargo.toml`, `go.mod`. Take the package manager from the lockfile: `pnpm-lock.yaml` is pnpm, `yarn.lock` is Yarn, `bun.lock` or `bun.lockb` is Bun, `package-lock.json` is npm.
3. **Written instructions**: `CONTRIBUTING.md`, `CLAUDE.md`, `AGENTS.md`, the README's development section.
4. **Hooks**: `.pre-commit-config.yaml`, `.husky/`, `lefthook.yml`.

Write down the command for each of these the repo has: format, lint, typecheck, one focused test, the full suite, build, end-to-end. When CI runs a step the scripts don't, or runs it with different flags, the CI version is the one that counts.

## Run them

- **Fast to slow.** The focused test while working; format, lint, typecheck and the full suite before calling anything done; build and end-to-end when the change reaches them.
- **As CI runs them**: the same flags, and the environment variables the job sets (`CI=true`, a test database, a stub service).
- **Read the output, not just the exit code.** Count tests run, failed and skipped. A suite that ran no tests did not pass. A new warning is worth a line in the report.
- **Don't rerun unchanged code** hoping for a different result. A test that flips between runs with no change is flaky, and flaky is a finding, not a pass.
- **Clean up what you start.** Note the PID of any server or watcher you launch and stop it by that PID when done. Never `pkill -f` a pattern: it can match your own shell or someone else's process.
- **Ask before installing** anything outside the project, or adding a dependency to it.

## The bar never moves

Never do any of these to get a check to pass:

- Skip, delete, comment out or focus tests (`.skip`, `.only`, `xit`, `@pytest.mark.skip`, `t.Skip`), or mark them as expected to fail.
- Loosen an assertion, or change an expected value to whatever the code now returns without showing the new value is right.
- Raise a timeout or retry count to hide slowness or a race.
- Add a suppression: `@ts-ignore`, `@ts-expect-error`, `eslint-disable`, `# noqa`, `# type: ignore`, `//nolint`, `@SuppressWarnings`, `#[allow(...)]`.
- Lower a coverage, size or performance threshold, or remove a CI step or hook, or bypass one (`--no-verify`).

When one of these really is the right change, it is the person's decision. Say what you would change and why, and wait.
