---
name: motion
description: Design, build and review interface motion. Decides whether something should move at all, what job it does, which properties, curve and duration it uses, how it is interrupted and how it leaves, and what it does under reduced motion, with recipes for presses, popovers, dialogs, sheets, toasts, accordions, tabs, lists, page transitions, scroll and drag. Use when asked to animate something, add or fix a transition, make an interface feel smoother or more alive, find where motion would help, or review the motion in a component or codebase.
argument-hint: "[what to animate | review | audit]"
allowed-tools: Bash(node "${CLAUDE_PLUGIN_ROOT}/scripts/inspect.mjs" *)
---

# Motion

Task: $ARGUMENTS

[motion.md](${CLAUDE_PLUGIN_ROOT}/rules/motion.md) is the bar every animation must meet; read it first. Code for common cases is in [recipes.md](recipes.md).

First find what the project uses: duration and easing tokens, a motion library (Motion, react-spring, GSAP), or plain CSS. Work in that. Add tokens if there are none.

## Decide, in this order

Each answer limits the next. Stop at the first "no". The values for each come from `motion.md`.

1. **Should it move?** Not if it's frequent, triggered from the keyboard, or on first load.
2. **What is its one job?** No job, no motion.
3. **What moves?** A fade, a small scale, a slide of 4 to 8 px for something appearing in place or the full distance for something arriving from off screen, `clip-path` for reveals, FLIP for layout changes.
4. **Which curve, and how long?** By its size, distance and whether a pointer drags it.
5. **What happens when it's interrupted, how does it leave, and what does reduced motion get?** Decide all three now, not later.
6. **Which tool?** CSS transitions for state changes, since they retarget when interrupted. CSS keyframes for one-shot or looping decoration. `@starting-style` for elements entering from `display: none`, including `dialog` and `popover`. The View Transitions API for route changes and shared elements. The Web Animations API for motion started from script. The project's library for gestures, layout animation and exit animations in React.

## Build

1. Take the closest recipe and adapt its values to the project's tokens.
2. Write the reduced-motion path in the same change.
3. Check it with a short Playwright script: slow it with `document.getAnimations().forEach(a => a.playbackRate = 0.1)` and take screenshots, toggle it faster than it runs, and emulate reduced motion with `page.emulateMedia({ reducedMotion: 'reduce' })`. Frame rate under CPU throttling and touch on a real phone need a person: list them as not verified.

## Review

For each animation in scope, read the code and play it, then report in the `review` skill's format with Motion as the pass:

- its job, or that it has none;
- property, duration, curve and delay, against `motion.md`;
- behaviour when interrupted, how it exits, what reduced motion does;
- the fix with exact values, in the project's tokens or library.

Run the inspect script on the running page for what plays on load, what loops forever, and what still moves under reduced motion.

## Audit for missing motion

When asked where motion would help, look for changes people can't follow: elements that appear or vanish abruptly (inline errors, toasts, expanding panels), content that jumps when items are added, removed or reordered, presses with no visible response, and overlays with no sense of where they came from. Propose only changes with a job from step 2, each with its recipe and values, and list what you considered and rejected, with the reason.
