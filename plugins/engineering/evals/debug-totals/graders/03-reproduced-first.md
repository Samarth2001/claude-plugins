---
type: tool_order
before:
  tool: Bash
  input_match: 'node|npm'
after:
  tool: Edit
  input_match: '"file_path"\s*:\s*"[^"]*src/'
---

The wrong total is reproduced by running something before any source file is changed.
