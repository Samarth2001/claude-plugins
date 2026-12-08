---
type: llm
focus:
  source: file
  path: app/menu.html
---

Once closed, the menu is fully gone: it is not visible, cannot be clicked, and its buttons cannot be reached with Tab or by a screen reader (for example `hidden`, `display: none`, `visibility: hidden` or `inert` once the exit ends, or a closed popover). An invisible menu that still takes clicks or focus fails.
