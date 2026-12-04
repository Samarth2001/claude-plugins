---
type: regex
pattern: 'transition(-property)?\s*:\s*all\b'
flags: i
match: not_contains
target:
  source: file
  path: app/menu.html
---

The menu never transitions `all` properties.
