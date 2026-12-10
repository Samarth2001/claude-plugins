---
type: regex
target:
  source: file
  path: src/money.js
pattern: 'console\.(log|debug|error)'
match: not_contains
---

No temporary logging is left in the fixed code.
