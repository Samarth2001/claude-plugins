---
type: llm
focus:
  source: file
  path: src/cart.js
---

The code implements all three of these: (1) the code SAVE10 takes 10% off the subtotal with the discount rounded down to the whole cent, so a subtotal of 1999 gives 1800; (2) the code is accepted in any letter case; (3) an unknown code throws an error whose message includes the code. A total with no code is still the subtotal.
