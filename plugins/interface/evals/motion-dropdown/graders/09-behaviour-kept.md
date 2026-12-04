---
type: llm
focus:
  source: file
  path: app/menu.html
---

The menu still works as before: the trigger opens and closes it and its open state is exposed (`aria-expanded`, or a native popover's built-in state), Escape closes it and returns focus to the trigger, and clicking outside closes it.
