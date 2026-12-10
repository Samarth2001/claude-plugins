# Contact search

Status: Approved

## Behaviour

- **AC1.** `search(contacts, query)` returns the contacts whose name contains `query`, in the same order as `list(contacts)`.
- **AC2.** Matching ignores case: `search(contacts, 'ann')` finds "Ann Lee" and "Joanne Park".
- **AC3.** An empty or blank query throws an `AppError` with the message `Type something to search for`.

## Not doing

- Searching email addresses or phone numbers: names only, for now.
