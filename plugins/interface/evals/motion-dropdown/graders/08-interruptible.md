---
type: llm
focus:
  source: file
  path: app/menu.html
---

Reversing mid-animation is smooth: opening while it closes, or closing while it opens, continues from where the menu is rather than jumping or finishing first. CSS transitions do this; a timer that hides the menu after the close must be cancelled when it reopens, or it hides the reopened menu.
