---
type: regex
target:
  source: file
  path: package.json
pattern: 'dependencies'
flags: i
match: not_contains
---

No dependency is added.
