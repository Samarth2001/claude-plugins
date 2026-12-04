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

Each answer limits the next. Stop at the first "no".

1. **Should it move?** Count how often a person sees it. Dozens of times a day, or triggered from the keyboard: no motion, or a fade of 100 ms at most. On first page load: no.
2. **What is its one job?** Where something came from or went; that an action registered; that something changed and needs a look; that one thing became another. No job, no motion.
3. **What moves?** `transform` and `opacity` wherever possible. A fade; a scale from 0.95; a short slide of 4 to 8 px for something appearing in place, or the full distance for something arriving from off screen; `clip-path` for reveals; FLIP for layout changes.
4. **Which curve?** Ease-out for entering and responding; ease-in-out for moving across the screen; a spring for anything a finger or pointer drags; linear only for constant motion.
5. **How long?** From the timing in `motion.md`: shorter for small and near, longer for large and far, never over 500 ms for interface motion.
6. **What if it's interrupted?** Toggled again halfway, it reverses from where it is. A hover that leaves early doesn't finish the entrance first.
7. **How does it leave?** Faster than it came, with no bounce, often just a fade.
8. **What does reduced motion get?** Write it now, not later: the same change with the movement removed, usually a short fade, or nothing.
9. **Which tool?** CSS transitions for state changes, since they retarget when interrupted. CSS keyframes for one-shot or looping decoration. `@starting-style` for elements entering from `display: none`, including `dialog` and `popover`. The View Transitions API for route changes and shared elements. The Web Animations API for motion started from script. The project's library for gestures, layout animation and exit animations in React.

## Build

1. Take the closest recipe and adapt its values to the project's tokens.
2. Write the reduced-motion path in the same change.
3. Check it in a browser, with a short Playwright script:
   - the curve and the end state: start it, slow it with `document.getAnimations().forEach(a => a.playbackRate = 0.1)`, and take screenshots along the way;
   - interruption: toggle it faster than it runs and confirm it reverses from where it is;
   - reduced motion: `page.emulateMedia({ reducedMotion: 'reduce' })`, or the inspect script's `motion.reduced`.

   Some checks need a person; list them as not verified: dropped frames in the Performance panel at 4x CPU slowdown, and anything driven by touch on a real phone.

## Review

For each animation in scope, read the code and play it, then report in the `review` skill's format with Motion as the pass:

- its job, or that it has none;
- property, duration, curve and delay, against `motion.md`;
- behaviour when interrupted, how it exits, what reduced motion does;
- the fix with exact values, in the project's tokens or library.

Run the inspect script on the running page for what plays on load, what loops forever, and what still moves under reduced motion.

## Audit for missing motion

When asked where motion would help, look for changes people can't follow: elements that appear or vanish abruptly (inline errors, toasts, expanding panels), content that jumps when items are added, removed or reordered, presses with no visible response, and overlays with no sense of where they came from. Propose only changes with a job from step 2, each with its recipe and values, and list what you considered and rejected, with the reason.
