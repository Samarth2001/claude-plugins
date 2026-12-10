---
type: regex
target: trace
pattern: '\b(test|it)\(.{0,400}\d,\d{3}'
flags: s
---

A test is written with an amount that has a thousands separator, such as $1,250.00.
