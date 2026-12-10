---
name: scope
description: Turn a rough idea into a short brief the person has agreed to, by asking one question at a time, each with a proposed answer. Use when asked to scope, shape, refine or stress-test an idea or plan, or when a request is too vague to spec or build.
argument-hint: "[the idea]"
---

# Scope

Idea: $ARGUMENTS

End with a brief of one screen that the person has said yes to. Write no code and no spec here.

## 1. Learn before asking

1. Read what already exists: the README, `CLAUDE.md` or `AGENTS.md`, docs, and the code the idea would touch.
2. Anything the repo can answer is a fact you state, never a question you ask.
3. Write one line on what you think they are after and why now. That is the hypothesis each question tests.

## 2. Ask one question per turn

- **Order**: the outcome (what changes, for whom), then who, why now, what success looks like, constraints, and what is out.
- **Propose the answer**: "I'd guess X, because the code already does Y. Right?" A reply of "not sure" then still moves things forward.
- **Ask about consequences, not preferences**: "When two people edit the same note, whose edit wins?" beats "How should conflicts work?"
- **Probe answers that are what one is supposed to say** ("it should scale"): ask what breaks if it doesn't.
- **Stop** when you can predict the answers to the next three questions, or after about seven questions. Whatever is left becomes an open question with your recommendation.
- If nobody can answer (an unattended run), don't ask: write the brief with each guess marked **Assumed**.

## 3. Challenge it once

Before writing, name the riskiest assumption, the one that would make the idea worthless if it were false, and the cheapest way to test it before building everything. If a smaller or different version would serve the same outcome, offer it in one or two lines.

## 4. Write the brief

```markdown
# <name>

Outcome: what is different, for whom, in one sentence.
Why now:
Success: observable signs, with numbers where they exist.
In scope:
Not doing: each item with its reason.
Constraints: deadlines, what must not break, limits.
Riskiest assumption: and how to test it first.
Open questions: each with a recommended answer.
```

Show it and ask for a clear yes. "Whatever you think" is not agreement: pick, and mark the choice **Assumed**. Offer to save the brief where the repo keeps docs; create no file unless asked. The spec skill can take it from here.
