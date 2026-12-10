# Contributing

- Throw an `AppError` from `src/errors.js` for anything a user's input can cause. Never throw a plain `Error` for it.
- Every exported function has tests in `test/`.
- Run `npm test` before opening a pull request.
