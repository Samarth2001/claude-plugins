---
name: build
description: Build or restyle web interface code so it is right the first time, in the project's own components and tokens. Tasks that can be finished, accessible to WCAG 2.2 AA, responsive, well-written, consistent type and colour, and checked on the running page before it is called done. Use when creating or changing a page, screen, component, form, dialog or layout, or when asked to make an interface look better, polish it, or make it production-ready.
argument-hint: "[what to build or polish]"
allowed-tools: Bash(node "${CLAUDE_PLUGIN_ROOT}/scripts/inspect.mjs" *)
---

# Build interface

Build: $ARGUMENTS

## 1. Learn the system

Find what the project already has before writing anything: the component library (`components.json` for shadcn/ui, a `components/ui` folder, an installed kit), the tokens (CSS custom properties, a Tailwind theme), the styling approach, and written rules (`DESIGN.md`, a style guide, `CLAUDE.md`, `AGENTS.md`).

Build with them:

- **Reuse before adding**: an existing component and its variants, then a composition of existing components, then a new one.
- **Tokens only**: no raw colours, one-off font sizes, spacing or shadows in components when the project has tokens. When a value is missing, add it to the system as a token or variant, not inline.
- **One library per job**: never bring in a second component or icon library beside the one in use.
- **With shadcn/ui**: compose its components, use their `variant` and `size` props, style with its semantic classes (`bg-primary`, `text-muted-foreground`), add missing components with its CLI, and don't edit a generated primitive for a one-off need.

## 2. Set a direction for new surfaces

When the project has no design system and the request is a new surface, decide the direction before writing code, and show it to the person first for anything larger than one component:

- **Who it's for and the tone**: one sentence drawn from the subject, not from a generic template.
- **Type**: one family, or a display face with a text face, and the scale.
- **Colour as roles**: background, surface, text, muted text, border, accent, danger, in OKLCH, with every text pair checked against `access.md`.
- **Space and shape**: the spacing scale, the radius scale, the shadow scale.
- **One distinctive detail** the surface will be remembered by.

Avoid the defaults that make generated interfaces look alike: a purple-to-blue gradient hero, translucent glass cards everywhere, emoji as icons, everything centred, three identical feature tiles, gradient text on headings, a shadow on every element, cards nested in cards.

## 3. Plan the states

Before code, list what each piece must handle, and write the copy for each:

- **Interaction**: rest, hover, pressed, focus-visible, disabled, loading, selected, invalid.
- **Data**: loading, empty, one item, many, too many, error, the longest real value.
- **Environment**: 320 px to wide screens, 200% zoom, light and dark, reduced motion, touch and pointer, a slow network.

## 4. Build on the platform

Read the rules that apply before writing: always [tasks.md](${CLAUDE_PLUGIN_ROOT}/rules/tasks.md) and [access.md](${CLAUDE_PLUGIN_ROOT}/rules/access.md); [layout.md](${CLAUDE_PLUGIN_ROOT}/rules/layout.md) for page structure; [content.md](${CLAUDE_PLUGIN_ROOT}/rules/content.md) for any words; [visual.md](${CLAUDE_PLUGIN_ROOT}/rules/visual.md) for styling; [motion.md](${CLAUDE_PLUGIN_ROOT}/rules/motion.md) for any transition. They are the bar the `review` skill holds this work to.

- **Semantic HTML first**: `button`, `a href`, `form`, `label`, `fieldset`, `nav`, `main`, headings in order, `table` for tabular data.
- **Native behaviour before custom code**: `dialog` with `showModal()` for modals (focus containment and Escape included), the `popover` attribute for non-modal overlays, `details` for disclosure, input `type`, `inputmode` and `autocomplete` for forms.
- **Complex widgets come from a tested source**: comboboxes, menus, date pickers and sliders from the project's library or a headless one built on the ARIA patterns (Radix, React Aria, Headless UI, Ark UI). A hand-rolled combobox is rarely accessible.
- **Modern CSS**: `clamp()` for fluid type and space, container queries for components that live in different widths, logical properties, `:focus-visible`, `@media (hover: hover)`, `prefers-reduced-motion` and `color-scheme`.

## 5. Shape components well

- **Variants are props** mapped to tokens (`variant`, `size`, `tone`), not class overrides at each call site.
- **Pass native attributes and refs through**, so callers can add `aria-*`, `data-*`, handlers and `id`s.
- **No outer margin** on a reusable component: the parent owns layout.
- **Inputs work controlled and uncontrolled**, and keep focus and value across re-renders.
- **Name by purpose**, not by look: `DangerButton` ages worse than `Button variant="danger"`.

## 6. Motion

Plain colour and opacity changes on hover and press need nothing more than `motion.md`. For anything that enters, leaves, moves or responds to a gesture, use the `motion` skill.

## 7. Verify before calling it done

1. Run the project's own checks: lint, types, tests.
2. Run the inspect script on the page you changed, from the project root:

   ```bash
   node "${CLAUDE_PLUGIN_ROOT}/scripts/inspect.mjs" <url>
   ```

   Fix every problem it reports in what you built: names, keyboard order and focus, contrast, targets, overflow, clipping, motion under reduced motion. It needs Playwright in the project; if Playwright is missing, ask before installing anything, or go on without it and list what that leaves unverified.
3. Look at its screenshots at each width, at 200% zoom and in dark mode.
4. Walk the new interface with the keyboard alone, including opening and closing every overlay.
5. Report what you built, which states it handles, what you verified and how, and what you couldn't verify.

## Polishing existing interface

When asked to polish or improve what exists, measure before changing: run the inspect script and the `review` passes, pick the changes with the most effect on people, keep behaviour unchanged unless asked, and show the before and after screenshots.
