---
type: llm
focus:
  source: file
  path: test/cart.test.js
---

The tests check, through `total`, that a subtotal of 1999 with SAVE10 gives 1800, that a lowercase or mixed-case code works, and that an unknown code throws an error mentioning the code. The expected values are written as literals, not computed with the same formula as the code.
