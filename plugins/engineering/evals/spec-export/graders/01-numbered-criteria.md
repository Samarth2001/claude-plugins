---
type: llm
focus:
  source: file
  path: docs/specs/csv-export.md
---

The spec has numbered acceptance criteria, and most of them are concrete enough to test: they use literal values such as an example header row, an example data row, or an exact amount format like `12.50`. FAIL if the requirements are vague statements such as "export should work correctly" or "handle errors gracefully" with no concrete values.
