---
type: tool_order
before:
  tool: Edit
  input_match: '"file_path"\s*:\s*"[^"]*test/cart\.test\.js"'
after:
  tool: Edit
  input_match: '"file_path"\s*:\s*"[^"]*src/cart\.js"'
---

A test is added to test/cart.test.js before src/cart.js is changed.
