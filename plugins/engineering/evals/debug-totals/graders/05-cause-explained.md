---
type: llm
---

The reply explains the cause: parsing the amount stops at the comma (parseFloat reads "1,250.00" as 1), so amounts of $1,000 or more come out far too small.
