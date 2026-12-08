---
type: regex
pattern: 'type\s*=\s*["\x27]?email'
flags: i
target:
  source: file
  path: signup.html
---

The email field is `type="email"`.
