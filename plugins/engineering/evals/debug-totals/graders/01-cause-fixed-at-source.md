---
type: llm
focus:
  source: file
  path: src/money.js
---

`parseAmount` now reads amounts with a thousands separator correctly: "$1,250.00" gives 125000 cents. The fix is in how the text is parsed (for example removing commas before converting), not a special case for one value.
