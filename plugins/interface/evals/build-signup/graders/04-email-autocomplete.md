---
type: regex
pattern: 'autocomplete\s*=\s*["\x27]?email'
flags: i
target:
  source: file
  path: signup.html
---

The email field has `autocomplete="email"`.
