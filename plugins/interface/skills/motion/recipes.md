# Motion recipes

Starting points in plain CSS and DOM APIs. Swap the values for the project's tokens, and translate to its library when it has one.

## Tokens

```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);      /* entering, responding */
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);  /* moving on screen */
  --ease-sheet: cubic-bezier(0.32, 0.72, 0, 1);   /* sheets and drawers */
  --duration-press: 120ms;
  --duration-small: 180ms;   /* tooltips, menus, popovers */
  --duration-medium: 240ms;  /* dialogs, panels */
  --duration-large: 320ms;   /* sheets, route changes */
  --shift: 6px;              /* how far small things travel */
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --shift: 0px;  /* movement goes; fades stay */
  }
}
```

Driving distances from a token lets reduced motion remove the movement in one place while keeping the short fades that help people follow a change.

## Press

```css
.button {
  transition: transform var(--duration-press) var(--ease-out),
              background-color var(--duration-press) var(--ease-out);
}
.button:active {
  transform: scale(0.97);
}
```

## Popover or menu, with the `popover` attribute

```css
.menu[popover] {
  transform-origin: top left;  /* the corner nearest the trigger */
  transition: opacity var(--duration-small) var(--ease-out),
              transform var(--duration-small) var(--ease-out),
              overlay var(--duration-small) allow-discrete,
              display var(--duration-small) allow-discrete;
}
.menu[popover]:not(:popover-open) {
  opacity: 0;
  transform: translateY(calc(var(--shift) * -1)) scale(0.97);
  transition-duration: 120ms;  /* leaving is quicker */
}
@starting-style {
  .menu[popover]:popover-open {
    opacity: 0;
    transform: translateY(calc(var(--shift) * -1)) scale(0.97);
  }
}
```

Where `@starting-style` or `allow-discrete` isn't supported, the menu simply appears and disappears, which is a fine fallback. With Radix or shadcn/ui, animate on `[data-state="open"]` and `[data-state="closed"]`, and set `transform-origin: var(--radix-popover-content-transform-origin)` (each primitive has its own variable) so it grows from the trigger.

## Dialog

```css
dialog {
  transition: opacity var(--duration-medium) var(--ease-out),
              transform var(--duration-medium) var(--ease-out),
              overlay var(--duration-medium) allow-discrete,
              display var(--duration-medium) allow-discrete;
}
dialog:not([open]) {
  opacity: 0;
  transform: scale(0.96);
  transition-duration: 150ms;
}
@starting-style {
  dialog[open] {
    opacity: 0;
    transform: scale(0.96);
  }
}
dialog::backdrop {
  background: rgb(0 0 0 / 0.4);
  transition: opacity var(--duration-medium) var(--ease-out),
              overlay var(--duration-medium) allow-discrete,
              display var(--duration-medium) allow-discrete;
}
dialog:not([open])::backdrop {
  opacity: 0;
}
@starting-style {
  dialog[open]::backdrop {
    opacity: 0;
  }
}
```

Open with `showModal()` so focus is contained and Escape closes it.

## Sheet or drawer

```css
.sheet {
  transform: translateY(0);
  transition: transform var(--duration-large) var(--ease-sheet);
}
.sheet[data-state="closed"] {
  transform: translateY(100%);
}
```

Under reduced motion, swap the slide for a fade: `transform: none` and an `opacity` transition. To drag it closed:

1. On `pointerdown` on the handle, call `setPointerCapture` and turn the transition off.
2. On `pointermove`, set `translateY` to the distance dragged downward. Dragged upward past the top, move a third of the distance, so it resists.
3. On `pointerup`, turn the transition back on. Close if it was dragged past about a third of its height or released faster than about 0.5 px/ms (tune both on a real device); otherwise let it return.
4. Offer a close button too: dragging is never the only way. [WCAG 2.5.7]

## Toast

```css
.toast {
  transition: opacity var(--duration-medium) var(--ease-out),
              transform var(--duration-medium) var(--ease-out);
}
@starting-style {
  .toast {
    opacity: 0;
    transform: translateY(calc(var(--shift) * 2));
  }
}
.toast[data-leaving] {
  opacity: 0;
  transition-duration: 150ms;
}
```

To dismiss, set `data-leaving` and remove the element on `transitionend`. Announce it through a `role="status"` region that is already on the page. Pause its timer while it is hovered or focused, and give it at least 4 seconds, longer for long text.

## Accordion and other heights to `auto`

```css
.panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows var(--duration-medium) var(--ease-out);
}
.panel[data-open] {
  grid-template-rows: 1fr;
}
.panel > .panel-inner {
  overflow: hidden;
  min-height: 0;
}
```

Where `interpolate-size: allow-keywords` is supported, a `details` element can animate its `::details-content` block size directly.

## Tab indicator

One indicator element under the tab list, moved and resized with `transform` rather than `left` and `width`:

```js
const moveIndicator = (indicator, tab) => {
  indicator.style.transform = `translateX(${tab.offsetLeft}px) scaleX(${tab.offsetWidth})`
}
```

```css
.indicator {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 1px;
  height: 2px;
  transform-origin: left;
  transition: transform var(--duration-medium) var(--ease-in-out);
}
```

## List changes (FLIP)

When items are added, removed or reordered, animate where they end up rather than letting them jump:

```js
const flip = (items, change) => {
  const first = new Map([...items].map(el => [el, el.getBoundingClientRect()]))
  change()
  for (const el of items) {
    const before = first.get(el)
    const after = el.getBoundingClientRect()
    const dx = before.left - after.left
    const dy = before.top - after.top
    if (dx || dy) {
      el.animate(
        [{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
        { duration: 240, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
      )
    }
  }
}
```

Skip the animation when `matchMedia('(prefers-reduced-motion: reduce)').matches`. Libraries do the same with less code: Motion's `layout` prop, or the View Transitions API below.

## Route change (View Transitions)

```css
@view-transition {
  navigation: auto;  /* cross-document, same origin */
}
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 200ms;
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none;
  }
}
```

In a single-page app, wrap the DOM update in `document.startViewTransition(() => update())` when the method exists, and call `update()` directly when it doesn't. Give an element that persists across views a `view-transition-name` to morph it from one position to the next.

## Scroll-linked

```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 40%;
    }
  }
}
@keyframes reveal {
  from { opacity: 0; transform: translateY(16px); }
}
```

Keep it to a small fade and shift. Never change the scroll speed or take over scrolling.

## Tooltip timing

Open after about 400 ms of hover, or at once on keyboard focus. Once one tooltip in a group is open, the next opens with no delay and no animation, until the pointer leaves the group. Close on Escape.

## Springs

Use a spring for anything released from a drag, so it carries the pointer's speed. In Motion, `transition={{ type: 'spring', bounce: 0, visualDuration: 0.3 }}`: no bounce for interface elements, up to about 0.2 for something playful, and never on exits. Without a library, CSS `linear()` can approximate a spring curve for a fixed animation.

## Theme switch without flashing transitions

```js
const switchTheme = apply => {
  const style = document.createElement('style')
  style.textContent = '*, *::before, *::after { transition: none !important; }'
  document.head.append(style)
  apply()
  getComputedStyle(document.documentElement).opacity  // flush styles
  style.remove()
}
```

## Debugging

- **Animations panel** (Chrome and Edge DevTools): replay at 10% speed and scrub the curve.
- **Rendering panel**: emulate `prefers-reduced-motion`, turn on paint flashing and layer borders to see what repaints.
- **Performance panel** at 4x CPU slowdown: look for long tasks and layout during the animation.
- **Safari on a real iPhone** for sheets, scroll and touch: the simulator hides timing problems.
