# Layout

How space, order and size carry meaning, and whether that holds at every width, zoom level and content length.

## How to check

1. Look at the inspect script's screenshots at each width and at 200% zoom. Read `layout` for sideways scrolling, elements past the viewport edge and clipped text.
2. Resize slowly between the widths too: breakpoints fail in between them.
3. Feed it extremes: the longest real name, a 60-character word or URL, an empty list, a translated sentence 30% longer than English and a label three times as long.
4. On touch layouts, check the safe areas and what happens when the on-screen keyboard opens.

## Hierarchy

- **One focal point per view.** The most important thing is the largest, heaviest or highest-contrast thing, and only one thing wins.
- **Order by importance**: what people need first comes first in reading order, on every width. A mobile layout that pushes the primary action below secondary content is a finding.
- **Visual order matches DOM order**, so keyboard and screen reader users meet things in the same sequence.

## Grouping and spacing

- **Space groups before lines do.** Space inside a group is smaller than space between groups: if the gap between a label and its field equals the gap to the next field, they don't read as a pair. Add a divider only when space alone can't do it.
- **Spacing comes from a scale** (a 4 or 8 px base is common). When the project has one, an off-scale value is a finding; when it doesn't, recommend one only if inconsistency is visible.
- **Controls don't touch.** Leave space between adjacent targets (8 px is a common minimum) and keep buttons clear of a phone's screen edges (16 px is common).

## Alignment

- **Share edges.** Elements on the same axis line up on the same left edge, baseline or centre. Near-misses of 1 to 4 px look like mistakes.
- **Align optically where geometry looks wrong**: a play triangle nudged right, an icon centred on the cap height of its text rather than the line box, punctuation hanging outside a quote.
- **Numbers align right** in tables and columns, with tabular figures so digits line up.

## Width and measure

- **Body text runs 45 to 75 characters a line**; set `max-width` in `ch` on text containers. Full-width paragraphs on a wide screen are a finding.
- **Content has a maximum width** on large screens, and backgrounds may bleed while content doesn't.

## Responsive behaviour

- **No sideways scrolling at 320 px** except content that needs two dimensions (data tables, maps, code), and that content scrolls inside its own container.
- **Breakpoints come from the content** breaking, not from device names. Prefer layouts that adapt without them: `flex-wrap`, `grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr))`, `clamp()` for type and space.
- **Components adapt to their container** with container queries when they appear in places of different widths.
- **Mobile viewport height**: use `100dvh` (or `svh` when the layout must not move) instead of `100vh`, which hides content behind browser bars on phones.
- **Safe areas**: with `viewport-fit=cover`, pad full-bleed edges and fixed bars with `env(safe-area-inset-*)`.
- **The on-screen keyboard** must not cover the field being typed in or a fixed submit button.

## Content resilience

- **Long text wraps or truncates on purpose.** `overflow-wrap: anywhere` for user content and URLs; in flex rows, give the shrinking child `min-width: 0` so truncation works.
- **Truncated text stays reachable**: a tooltip, a `title`, an expandable row or a detail view. Truncating a value with no way to read it in full is a finding.
- **Plan for counts**: zero, one, many and too many. Lists over a few hundred rows are paginated or virtualised.
- **Fixed heights on text break** under translation, zoom and text spacing. Use `min-height`.

## Stability

- **Reserve space for anything that arrives late**: `width` and `height` (or `aspect-ratio`) on images and video, a fixed box for embeds and ads, skeletons the size of the content.
- **Web fonts swap without a jump**: a fallback with matching metrics (`size-adjust`, `ascent-override`) or `font-display: optional`.
- **Scrollbars don't shift the page**: `scrollbar-gutter: stable` where content toggles between scrolling and not.
- **Banners and toasts overlay or push predictably**, never moving content under the pointer just before a click.

## Scroll

- **Sticky headers set `scroll-padding-top`** so anchors and focused fields aren't hidden under them.
- **Scrolling inside overlays stays inside**: `overscroll-behavior: contain` on modals, sheets and drawers, and the page behind doesn't scroll.
- **Avoid nested scroll areas** on touch screens; a scroll region inside a scrolling page traps the thumb.

## Layers

- **z-index comes from a short named scale** (base, dropdown, sticky, overlay, modal, toast), not escalating numbers.
- **Overlays render above everything they must cover**, including sticky headers, and in a portal or the top layer (`dialog`, `popover`) so a parent's `overflow` doesn't clip them.

## Touch

- **Hover effects only where hover exists**: wrap them in `@media (hover: hover) and (pointer: fine)`, or tapped buttons stay stuck in their hover state on phones.
- **Inputs use 16 px text or larger** on phones; smaller text makes iOS Safari zoom the page on focus.
- **`touch-action: manipulation`** on controls removes the double-tap zoom delay, and `-webkit-tap-highlight-color` is set on purpose rather than left as a grey flash.
- **Horizontal carousels** use `scroll-snap-type: x mandatory` and native scrolling, with buttons as an alternative to swiping.
