# Pull request

1. **Use the repo's template** if it has one (`.github/pull_request_template.md`, `.github/PULL_REQUEST_TEMPLATE/`, `docs/`). Keep its headings and order, and fill each one. Skip any section that asks for secrets or internal details.
2. **Without one**, use:

   ```markdown
   ## What and why

   One to three sentences. Link the issue or spec.

   ## How it was verified

   The commands run and their results, and what was exercised by hand, from the verify report.

   ## Risk

   What could break, whether it can be rolled back, and any migration, flag or configuration it needs.

   ## Not in this change

   Follow-ups and known gaps, or "None".
   ```

3. **Title**: what the change does, specific and short.
4. Claim only what the verify run proved. No list of files the diff already shows, and no filler.
5. Open it as a draft unless asked otherwise.
