# Ways to make it fail on demand

Try these in order. Stop at the first that reproduces the reported symptom.

1. **A test** that calls the failing code with the reported input, at the level where the bug lives.
2. **A script** that runs the failing command and checks its output or exit code.
3. **A request**: replay the failing HTTP call with `curl`, using the captured method, headers and body.
4. **A browser script**: a short Playwright script that clicks through the reported steps, for bugs that need a page.
5. **Captured data**: replay the real payload, log line, file or database row that triggered it, with personal data removed.
6. **Diff the environments**: when it fails in one place and not another, list every difference (versions, environment variables, configuration, operating system, locale, time zone, data) and change one at a time.
7. **Force an intermittent failure**: run it in a loop of hundreds, shuffle test order, run in parallel, fix the random seed, slow the network or clock, or add a short delay at the suspected race point.
8. **A person in the loop**: when only they can trigger it (one device, one account, production only), write a script that prompts them through each step and records what they see.
