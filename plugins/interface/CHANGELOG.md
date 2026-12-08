# Changelog

All notable changes to interface. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/). Each release is tagged `interface--v<version>`.

## [0.1.0] - 2026-12-08

### Added

- `review`: reviews a page, component, flow or change in six passes (tasks, accessibility, layout, content, visual, motion), proves each finding with a location and evidence, ranks findings by harm and ends with a verdict. A change review marks each finding New, Regression or Existing and never checks out or stashes.
- `build`: builds or restyles interface code in the project's own components and tokens, plans every state, and checks the result in a browser before reporting.
- `motion`: designs, builds and reviews motion, with recipes for presses, popovers, dialogs, sheets, toasts, accordions, tabs, lists, page transitions, scroll and drag.
- `rules/`: the bar all three skills share, one file per pass, with accessibility to WCAG 2.2 AA.
- `scripts/inspect.mjs`: measures a running page in headless Chromium and prints JSON: names, a keyboard walk, contrast, target sizes, layout at each width and at 200% zoom, dark mode, motion with and without reduced motion, console errors, and axe-core results when the project has it.
- Five eval cases for `claude plugin eval`.

[0.1.0]: https://github.com/Samarth2001/claude-plugins/releases/tag/interface--v0.1.0
