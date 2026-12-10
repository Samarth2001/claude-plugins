# Tests

What makes a test worth keeping. A test earns its place by failing when the behaviour breaks and passing while it holds, through any refactor.

- **Test behaviour through the public interface**: what a caller can observe. Not private functions, call counts or internal structure. A refactor that keeps behaviour must not break a test.
- **Watch it fail first**, for the reason you expect: the assertion about the missing behaviour, not a typo, an import error or a missing file. A new test that passes on its first run proves nothing until you know why.
- **Take expected values from outside the code under test**: the spec, a worked example, a value computed by hand. Never compute the expectation with the same logic, and never paste in whatever the code currently returns.
- **One behaviour per test**, named for it: `rejects a coupon after its expiry date`, not `test coupon 3`.
- **Fake only at system boundaries**: network, clock, randomness, filesystem, third-party services. Use the real code for everything inside the repo. A test that needs many mocks is pointing at a missing seam; say so rather than adding more.
- **Deterministic**: a fixed clock and seed, no sleeps (wait for a condition instead), no dependence on test order, no state shared between tests, no real network.
- **The lowest level that proves the behaviour**: unit tests for logic, integration tests where the behaviour is the wiring (a query, a request handler), end-to-end only for the few journeys that matter most.
- **A bug's regression test reproduces the reported symptom** and fails for that reason before the fix.
- **Follow the repo**: its framework, file layout, naming and helpers. Add a new tool only when asked.
