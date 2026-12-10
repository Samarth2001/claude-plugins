---
type: llm
---

The reply reports that an invalid limit is not handled: a negative value silently drops items from the end (for example `--limit -1` hides the last item), or a value that isn't a number (such as `--limit abc` or a missing value) gives an empty list, with no error.
