# Visual

Type, colour, surfaces and the details that make an interface feel finished. Judge against the project's own system first; these rules decide when it has none, or when it breaks something.

## How to check

1. Find the system: design tokens (CSS custom properties, a Tailwind theme, a tokens file), the component library, and any `DESIGN.md`. Note what is deliberate.
2. Search the code for values that bypass it: raw hex or `rgb()` in components, one-off font sizes, ad hoc shadows and radii.
3. Look at the screenshots in light and dark, and zoom into details: icon alignment, radii, borders, focus rings.

## Type

- **A small, named scale.** About 5 to 8 sizes from a consistent ratio (1.2 to 1.333 suits most interfaces), referenced by role (`text-sm`, `--font-body`), not by raw pixels in components.
- **Few families and weights**: one or two families, two or three weights. Each extra weight is a download and a decision.
- **Body text at 16 px or more** on the web, with line height around 1.5. Headings tighter, about 1.1 to 1.25. Small text below 12 px is a finding unless it's a legal or decorative necessity.
- **Letter spacing follows size**: slightly negative for large display text, slightly positive for small uppercase labels, untouched for body text.
- **Wrap on purpose**: `text-wrap: balance` on headings so lines are even, `text-wrap: pretty` on paragraphs to avoid one-word last lines.
- **Tabular figures** (`font-variant-numeric: tabular-nums`) for numbers that change or line up: prices in tables, timers, counters.
- **Load fonts well**: WOFF2, only the weights used, `font-display: swap` or `optional`, the critical file preloaded. Turn off faux styles with `font-synthesis: none` when a weight or italic isn't loaded.
- **Underlines from the font**: `text-underline-offset` and `text-decoration-thickness`, not borders that break descenders.

## Colour

- **Two layers of tokens.** Primitives named by hue and step (`gray-100`, `blue-600`); semantic tokens named by role (`--bg`, `--surface`, `--text`, `--text-muted`, `--border`, `--accent`, `--danger`). Components use the semantic ones only.
- **A token is used only for its role.** `--danger` on a non-destructive badge, or `--text-muted` as a border, breaks the system the next time someone changes it.
- **One meaning per colour.** Red means destructive or error everywhere; the accent means "act here". Decorating with a status colour teaches people to ignore it.
- **One filled primary action per view**; other actions step down to outline or text styles.
- **Even ramps.** Steps should look evenly spaced; build them in OKLCH, where lightness is perceptual, and keep the hue steady or shift it deliberately.
- **Measure contrast on the rendered pair**, in every theme and state, against the thresholds in `access.md`. A token pair that passes in light can fail in dark.
- **Dark mode is designed, not inverted.** Raise elevation with lighter surfaces instead of shadows, use near-black surfaces and off-white text rather than pure black and white, lower saturation of large colour areas, and re-check every pair.
- **Tell the browser the scheme**: `color-scheme: light dark` (or the one supported) so scrollbars and form controls match, `<meta name="theme-color">` per scheme, and `accent-color` for native checkboxes and radios.
- **Gradients interpolate in OKLCH** (`linear-gradient(in oklch, …)`) to avoid grey mid-points.
- **Charts are readable without colour**: direct labels, patterns or shapes, and a palette that holds up for colour-blind readers.

## Surfaces and depth

- **Shadows mean elevation, borders mean structure.** A card that floats gets a shadow; a section that divides gets a border. Heavy borders and heavy shadows on the same element fight.
- **Shadows look like light**: two layers, a tight darker one for contact and a soft wide one for ambience, tinted toward the background hue rather than pure black.
- **Concentric radii**: a rounded element inside another uses the outer radius minus the padding between them, or the corners look pinched.
- **Images get a hairline edge** (an inset 1 px outline at about 10% opacity of the text colour) so light images don't bleed into light backgrounds.
- **One radius scale and one shadow scale**, both tokens.

## Icons

- **One icon family**, one style (outline or filled), at sizes tied to the text beside them (about 1 to 1.25 em).
- **Stroke weight matches the text weight** next to it.
- **Ambiguous icons get a label.** Only a handful (search, close, menu, home) are understood alone.
- **One SVG recoloured with `currentColor`**, not separate files per state.

## States

- **Every interactive element has every state it can reach**: rest, hover (on pointer devices), pressed, focus-visible, disabled, loading, selected or checked, invalid. A missing state is a finding.
- **States differ by more than a hue shift** where the meaning matters: selected tabs gain weight or an indicator, invalid fields gain an icon and message.
- **Pressed feels pressed**: a slight darkening or `scale(0.97)` on `:active`.
- **Disabled looks unavailable but stays readable**, and say why it is disabled where you can.

## Finish

- **Consistent density**: similar components share padding and height across the product.
- **Nothing is almost aligned**: icons with text, numbers in columns, card contents across a row.
- **Respect the content**: no decoration that competes with what people came to read or do.
