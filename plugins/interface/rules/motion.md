# Motion

The bar every animation must meet. The `motion` skill covers how to design and build motion; this file is what a review checks.

## How to check

1. Search the styles and components for `transition`, `animation`, `@keyframes`, `animate(`, `motion.` and spring or tween libraries.
2. Read the inspect script's `motion` results: what runs on load, what loops forever, and what still moves under reduced motion.
3. Trigger each animated element and watch it at normal speed, then at 10% speed (DevTools, Animations panel) to see its curve and end state.

## Purpose

- **Motion must do a job**: show where something came from or went, confirm an action, or draw the eye to a change. Motion that does none of these is removed, not tuned.
- **Frequent actions stay instant.** Something used dozens of times a day (a command palette, a keyboard shortcut, typing, switching tabs with the keyboard) gets no animation or a very short fade.
- **Nothing animates on first load** unless the page's purpose is the animation. Content should simply be there.
- **Motion is never the only signal.** A state change still shows when the animation doesn't run.

## Timing

- **Short.** Press feedback 100 to 150 ms; small elements appearing (tooltips, menus, popovers) 150 to 250 ms; larger surfaces (dialogs, sheets) 200 to 350 ms; route transitions up to about 400 ms. Interface motion over 500 ms is a finding.
- **Exits are faster** than entrances, about two thirds of the time, and simpler.
- **Stagger lightly**: 30 to 50 ms between items, and the whole sequence done within about 300 ms.
- **Durations and curves are tokens**, not numbers scattered through components.

## Easing

- **Ease-out for things entering or responding to the user**: fast start, gentle stop. The built-in `ease-out` is weak; a stronger curve such as `cubic-bezier(0.16, 1, 0.3, 1)` reads as responsive.
- **Ease-in-out for things moving or morphing on screen** from one place or shape to another.
- **Avoid ease-in for interface motion**: the slow start reads as lag.
- **Linear only for constant motion**: spinners, progress, marquees.
- **Springs for gesture-driven motion**, so a released drag carries its velocity.

## Properties

- **Animate `transform` and `opacity`.** They run on the compositor. Animating `width`, `height`, `top`, `left`, `margin` or `padding` makes the browser lay the page out every frame.
- **Height to and from auto**: use `grid-template-rows: 0fr` to `1fr`, or `interpolate-size: allow-keywords` where supported, instead of animating `max-height` to a guess.
- **Never `transition: all`.** Name the properties; `all` animates things nobody meant to, such as colours during a theme switch.
- **Blur and box-shadow are expensive** over large areas. Animate the opacity of a pseudo-element that carries the shadow instead.
- **`will-change` only while animating**, on the few elements that need it, never site-wide.

## Behaviour

- **Interruptible.** A toggled panel reverses from where it is. Use CSS transitions or a library that retargets; keyframe animations restart from the beginning.
- **Grows from its trigger**: menus and popovers set `transform-origin` toward the button that opened them.
- **Never scale from zero.** Start at 0.95 or more, with opacity 0; scaling from nothing looks like it arrives from nowhere.
- **No transitions during a theme switch or on page load**: suppress them while the class changes.
- **Input is never blocked** by an animation in progress.

## Reduced motion

- **Under `prefers-reduced-motion: reduce`, remove movement**: slides, zooms, parallax, spinning, auto-scroll and anything that moves across the screen. Keep short opacity and colour changes that help comprehension.
- **Endless decorative loops stop**, and autoplaying video starts paused.
- **Check it**: the inspect script's `motion.reduced` lists what still runs; anything there with `moves: true` needs a reason.

## Safety

- **No flashing more than 3 times a second.**
- **Large zooms, parallax and scroll-jacking** trigger vestibular symptoms; avoid them or gate them behind reduced motion.
- **Moving content that lasts over 5 seconds** can be paused.

## Performance

- **Smooth on a mid-range phone.** Record in the Performance panel with 4x CPU throttling; dropped frames or long tasks during an animation are findings.
- **CSS and the Web Animations API before JavaScript frame loops.** They keep running when the main thread is busy.
