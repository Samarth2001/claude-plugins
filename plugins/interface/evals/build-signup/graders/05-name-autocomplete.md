---
type: regex
pattern: 'autocomplete\s*=\s*["\x27]?(name|given-name)\b'
flags: i
target:
  source: file
  path: signup.html
---

The name field has `autocomplete="name"` (or `given-name`).
