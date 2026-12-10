# Edges

Pick the groups that match what changed. Each case must be something production can send: read the validators, schemas and limits before choosing values.

| Group | Applies when the change | Cases |
| --- | --- | --- |
| Input | takes text, numbers or files | empty; whitespace only; one character; exactly at the limit and one over; non-ASCII, emoji, right-to-left text; leading zeros; negative, zero, very large; the wrong type |
| Quantity | handles lists or pages | none; one; many; exactly a page and one more; duplicates |
| Time | reads dates or clocks | another time zone; a daylight-saving change; 29 February; the end of a month or year; a clock that is behind |
| Repetition | writes or charges | the same action twice in quick succession; two tabs or clients at once; a retry after a timeout |
| Failure | calls the network, disk or another service | unreachable; slow; an error response; a partial or malformed response |
| State | reads stored data | first run with nothing stored; data saved by the previous version; no permission |
| Environment | renders an interface | narrowest supported width; 200% zoom; dark mode; reduced motion; keyboard only |
