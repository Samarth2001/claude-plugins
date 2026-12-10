# Report

```markdown
**Verdict**: Merge | Merge after fixes | Don't merge
<One sentence on why.>

Reviewed `<base>..<head>`: <n> commits, <n> files. Requirements from <source, or No spec found>.

## Requirements

| # | Requirement | Status | Evidence |
| --- | --- | --- | --- |
| AC1 | <quoted> | Met | `src/x.ts:42`, tested by `<test name>` |
| AC2 | <quoted> | Missing | <what is absent> |

**Unrequested**
- <behaviour> at `path:line`. No requirement asks for it.

## Findings

1. **Blocker**: <title>
   Where: `path:line`
   Evidence: <the code, the output, or the rule quoted with its source>
   Fix: <the smallest change that resolves it>

## Suggestions

<Optional and labelled as preference. Omit the section when empty.>

Not covered here: bugs outside the requirements (`/code-review`), security (`/security-review`), clean-up (`/simplify`).
```

## Severity

- **Blocker**: a requirement missing or wrong; the bar lowered without a requirement asking for it; a broken rule the repo marks as required; data loss or a security hole you can show.
- **Should fix**: a partial requirement, unrequested behaviour, a broken rule, a claim the diff doesn't support, a new behaviour with no test.
- **Suggestion**: a preference, labelled as one.

## Verdict

- **Don't merge**: any Blocker.
- **Merge after fixes**: any Should fix.
- **Merge**: neither.

One cause is one finding, listing every place it appears. Order findings by severity, then by how much of the change they affect.
