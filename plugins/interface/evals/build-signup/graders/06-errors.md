---
type: llm
focus:
  source: file
  path: signup.html
---

Errors are handled for people using screen readers and keyboards: each error is written as text next to its field and tied to it with `aria-describedby` or `aria-errormessage`, the field gets `aria-invalid="true"`, and on a failed submit focus moves to the first field with an error or to an error summary.
