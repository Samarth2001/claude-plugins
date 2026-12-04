# Accessibility

The bar is WCAG 2.2 level AA. Numbers in brackets are its success criteria. A failure here is never traded for a visual preference.

## How to check

1. Run the inspect script and read `names`, `keyboard`, `contrast`, `targets`, `document` and `axe` (present when the project has axe-core).
2. Walk the keyboard yourself where the script can't: open every menu, dialog and disclosure, and check where focus lands, where it goes on Escape and where it returns on close.
3. Read the markup for what a measurement can't see: roles, states, labels, live regions, alt text.

## Semantics

- **Native elements first.** `button` acts, `a href` navigates, `input`, `select`, `dialog` and `details` bring their own keyboard and announcements. A click handler on a `div` or `span` is a finding even when it has a role, because the keyboard behaviour still has to be rebuilt by hand. [4.1.2]
- **ARIA only fills gaps.** Every role you add brings duty: `role="tab"` needs arrow keys, `role="menu"` needs the menu pattern. State attributes must track the UI: `aria-expanded`, `aria-pressed`, `aria-selected`, `aria-current`, `aria-invalid`. Never put `aria-hidden="true"` on anything focusable.
- **Structure is navigation.** One `h1`, headings that don't skip levels, and landmarks (`header`, `nav`, `main`, `footer`) are how screen reader users move around. A unique, descriptive `<title>` per page or view [2.4.2] and `lang` on `html` [3.1.1].
- **Order.** DOM order is reading and focus order. CSS that moves things (`order`, grid placement, absolute positioning, `flex-direction: row-reverse`) must not make the visual order disagree with it. [1.3.2, 2.4.3]

## Names

- **Every control has an accessible name.** Icon-only buttons and links get `aria-label` or visually hidden text, and their icon gets `aria-hidden="true"`. [4.1.2]
- **The visible label is inside the name.** A button that shows "Delete order" can't be named "Remove": voice control users say what they see. Start the name with the visible text. [2.5.3]
- **Placeholder is not a label.** It disappears on input and usually fails contrast. Use a visible `label` tied with `for` or by wrapping. [3.3.2]
- **Images by purpose.** Informative: alt says what the image means here. Functional, inside a link or button: alt says where it goes or what it does. Decorative: `alt=""`. Charts and diagrams: a short alt plus the data or summary in text nearby. [1.1.1]
- **Links say where they go.** "Read more" five times is five identical links. Name the destination, or give each a name that includes it. [2.4.4]

## Keyboard and focus

- **Everything works from the keyboard**, with no trap. A modal dialog keeps focus inside while open on purpose; nothing else should. [2.1.1, 2.1.2]
- **Custom widgets follow the ARIA Authoring Practices pattern** for their role: arrow keys inside tabs, menus, radio groups and listboxes; Escape closes; Home and End where the pattern says so.
- **Focus is always visible.** Never remove the outline without a replacement. Style `:focus-visible`, so a mouse click doesn't draw a ring and a keyboard step always does. Aim for an indicator at least 2px thick with 3:1 contrast against what surrounds it. [2.4.7, 2.4.13 as the quality bar]
- **Focus is never hidden.** A sticky header or footer must not cover the focused control. Fix with `scroll-padding-top` (or bottom) equal to the sticky element's height. [2.4.11]
- **Focus moves on purpose.** Opening a dialog moves focus into it; closing returns it to the control that opened it. After a route change, move focus to the new view's heading or `main`. After deleting an item, focus its neighbour, not the top of the page.
- **Skip link** when navigation repeats before the content on every page. [2.4.1]

## Forms

- **Label, group, explain.** A visible label per field, `fieldset` and `legend` for related radios and checkboxes, and format hints in text linked with `aria-describedby`. [1.3.1, 3.3.2]
- **Required is said in words** or with a marker the form explains, never by colour alone.
- **Errors are tied to their field.** `aria-invalid="true"`, the message linked with `aria-describedby`, and focus moved to the first invalid field on submit. A long form also gets a summary at the top that links to each error. [3.3.1, 3.3.3]
- **Autocomplete for personal data.** `autocomplete="name"`, `email`, `tel`, `street-address`, `postal-code`, `cc-number`, `one-time-code` and so on. [1.3.5]
- **Authentication allows paste and password managers.** No puzzles or transcription without an alternative. [3.3.8]
- **Don't ask twice.** Information given earlier in the same process is filled in or selectable. [3.3.7]

## Announcements

- **Status changes are announced without moving focus.** "Saved", "3 results", "Added to cart" go in a `role="status"` region (polite). Reserve `role="alert"` for errors that need attention now. The live region must exist in the DOM before its text changes. [4.1.3]
- **Loading is announced**: `aria-busy` on the region that's updating, and a status message when it finishes.

## Colour and contrast

- **Text contrast**: 4.5:1, or 3:1 for large text (24px and up, or 18.66px and up at bold). Measure the rendered pair in every theme, including placeholder, hover and selected text. Disabled controls are exempt. [1.4.3]
- **Non-text contrast**: 3:1 for the edges of inputs and controls that need them to be found, focus indicators, selected states, and icons and chart marks that carry meaning. [1.4.11]
- **Colour is never the only signal.** Errors get an icon or text, links in body text are underlined (or reach 3:1 against the surrounding text and gain an underline on hover and focus), chart series get labels or patterns, status dots get words. [1.4.1]
- **Text over images** needs a scrim or a solid backing. If the inspect script reports it as unknown, look at the screenshot and judge the worst part of the image.

## Zoom, reflow and text spacing

- **Never block zoom.** No `user-scalable=no` and no `maximum-scale` under 2. [1.4.4]
- **Reflow at 320 CSS px wide** (a 1280px window at 400%) with no sideways scrolling, except content that needs two dimensions: data tables, maps, diagrams. [1.4.10]
- **Text spacing can grow**: line height 1.5, paragraph spacing 2em, letter spacing 0.12em and word spacing 0.16em must not clip or overlap anything. Fixed heights on text containers are the usual cause. [1.4.12]
- **Hover and focus content** (tooltips, popovers) can be dismissed with Escape, can be hovered without vanishing, and stays until dismissed. [1.4.13]

## Pointer and touch

- **Targets are at least 24 by 24 CSS px**, or spaced so a 24px circle centred on each touches no other target. Inline links in a sentence are exempt. [2.5.8] For primary actions on touch screens, use 44 by 44.
- **Dragging has a single-pointer alternative**: buttons to reorder, a click to set a slider value, a field to type a value. [2.5.7]
- **Gestures have a simple alternative.** Anything done by swipe, pinch or multi-finger touch can also be done with one tap or click. [2.5.1]

## Motion and time

- **Respect `prefers-reduced-motion`.** Details in `motion.md`.
- **Moving or auto-updating content that lasts more than 5 seconds** can be paused, stopped or hidden: carousels, tickers, background video. [2.2.2]
- **Nothing flashes more than 3 times a second.** [2.3.1]
- **Time limits** warn before they expire and can be extended. [2.2.1]

## Media

- Captions for video with speech, a transcript for audio, and no audio that plays by itself. [1.2.1, 1.2.2, 1.4.2]
