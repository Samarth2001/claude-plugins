# Ledger design

Ledger is a back-office tool used on desktop and tablet by a small finance team.

## Decisions

- **Light theme only.** The team works in bright offices and prints from the screen. A dark theme is not planned.
- **Dense tables.** Table text is 14px with 1.4 line height so a full month fits on one screen. Body text elsewhere is 16px.
- **Uppercase column headers.** Table headers are 12px uppercase with 0.08em letter spacing, the house style for every data table.
- **No motion.** State changes are instant; nothing in Ledger animates.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--text` | `#1f2328` | All text |
| `--text-muted` | `#57606a` | Secondary text, column headers |
| `--border` | `#8c959f` | Field and table edges |
| `--accent` | `#0a58ca` | Links and the primary action |
| `--danger` | `#b42318` | Errors only |
