---
name: spec
description: Write a spec with numbered, testable acceptance criteria and a plan of thin end-to-end slices, ordered by what blocks what. Use when asked for a spec, PRD, design doc, implementation plan, tickets or task breakdown for a feature or change.
argument-hint: "[brief, issue or feature]"
---

# Spec

Feature: $ARGUMENTS

Write down what to build and in what order, precisely enough that someone who missed the conversation could build the first slice without asking anything. Write no production code here.

## 1. Gather

1. Collect the inputs: a brief from the conversation, the issue (`gh issue view <number>` when one is named), and the code the change touches.
2. Find where the repo keeps specs and plans (`docs/specs/`, `docs/rfcs/`, a decisions folder, `TASKS.md`) and follow its format. Without one, write `docs/specs/<feature>.md`.
3. Don't interview. When a decision only the person can make blocks the spec, ask that one question with your recommended answer. Anything else unknown goes under open questions, also with a recommendation.

## 2. Write the spec

Read [template.md](template.md) and fill it in:

- **Problem**, from the user's side: who is stuck on what today.
- **Behaviour** as numbered acceptance criteria (AC1, AC2, ...). Each is observable and checkable: given a state, when an action happens, then a visible result, with literal values. Turn vague words ("fast", "intuitive", "robust") into numbers or examples, or cut them. Cover the edges the change creates: empty, invalid, duplicate, too large, concurrent, failing.
- **Decisions**: what was chosen, what was rejected and why, especially data shapes and interfaces. Add a decision record to the repo's decisions folder only for a choice that is hard to reverse, would surprise a newcomer, and was a real trade-off.
- **Not doing**, each with a reason.
- **Testing**: where tests touch the system (its public interfaces), which boundaries are faked, and the command that runs them.

Name files and functions only where a decision depends on them. The implementation is the next stage's job.

## 3. Plan in slices

- **Vertical**: each slice delivers one behaviour end to end, through every layer it needs, and can be tested and shown on its own. "Add the database table" is a layer, not a slice.
- **Make the change easy first**: a refactor that keeps behaviour and makes the feature simple to add is its own first slice.
- **Order**: by what blocks what (say which slice each one waits for), then riskiest first, so a wrong assumption surfaces early.
- **Size**: one slice is one sitting and one reviewable commit. Split a slice whose title needs "and", that covers more than about three criteria, or that crosses two parts that could ship apart.
- **Wide changes** (a rename across many callers, a data migration): add the new path, move callers over in batches, then remove the old path, with every step green.
- **For each slice**: what it delivers, the criteria it covers, how it is verified (a command that exists, or one the slice adds), and what it waits for.
- **Mark steps only a person can do**: secrets, accounts, production access, sign-off.

Check that every criterion is covered by at least one slice.

## 4. Check and hand over

1. Reread the spec as the person who will build slice 1 without you. Fix every place they would have to ask.
2. Show the spec and ask for approval. Create tracker issues only when asked: one per slice, blockers first, each linking the spec.
