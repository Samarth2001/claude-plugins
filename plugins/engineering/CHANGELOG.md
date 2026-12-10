# Changelog

All notable changes to engineering. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/). Each release is tagged `engineering--v<version>`.

## [0.1.0] - 2026-12-08

### Added

- `scope`: turns a rough idea into an agreed one-screen brief, one question at a time, each with a proposed answer.
- `spec`: writes numbered, testable acceptance criteria and a plan of thin end-to-end slices ordered by what blocks what.
- `implement`: builds a slice test-first, one behaviour at a time, keeping every check green, with a stop list for anything risky or undecided.
- `debug`: makes a bug fail on demand before any theory, tests ranked hypotheses one at a time, fixes the cause and leaves a regression test.
- `verify`: runs the repo's own CI checks from fast to slow, exercises the change and its edge cases, reports what passed, failed and wasn't run, and, when asked, writes the pull request from that evidence.
- `review`: checks a branch or pull request against its spec and the repo's written rules, and ends with a merge verdict.
- `rules/`: how to find and run a repo's checks, the bar that never moves, and what makes a test worth keeping.
- Six eval cases for `claude plugin eval`, one per skill.

[0.1.0]: https://github.com/Samarth2001/claude-plugins/releases/tag/engineering--v0.1.0
