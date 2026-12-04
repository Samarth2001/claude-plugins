# Tasks

Whether a person can finish what they came to do, without help and without losing work. Run this pass first: a screen that blocks its task is broken however it looks.

## How to check

Walk each flow in scope as someone who has never seen it, through every path:

1. **First visit**: nothing saved, nothing typed, no data yet.
2. **Happy path** to the end.
3. **Errors**: wrong input, empty required fields, a failed request, a slow network (throttle it).
4. **Interruptions**: refresh halfway, press Back, open a link in a new tab, come back tomorrow.
5. **Extremes**: no items, one item, a thousand items, the longest real name or value.

Read the code paths for the states you can't trigger: error branches, empty arrays, pending promises.

## Orientation

- **Say what this is and what to do next** within a glance: a heading that names the place, and one visible primary action. Two equally loud buttons ask the user to make your decision.
- **Show where they are.** Current navigation item marked (`aria-current="page"` as well as visually), breadcrumbs or a heading for anything deeper than one level.
- **Use the words and conventions people already know.** A cart icon means cart; a trash can deletes. A familiar pattern beats a clever one.

## Feedback and waiting

- **Respond within 100 ms** to every press: a pressed state at least. People repeat actions they think didn't register.
- **Over about 1 second, show progress.** Over about 10 seconds, show how far along it is, or let people leave and come back.
- **Don't flash loaders.** Delay a spinner or skeleton by 150 to 300 ms so fast responses show nothing, and once shown keep it about 300 ms so it doesn't flicker.
- **Skeletons match what loads**: same size and layout as the real content, so nothing jumps when it arrives.
- **A busy button keeps its label**, shows a spinner beside it, and ignores further presses until the request settles. Disable it when the request starts, not before.
- **Optimistic updates roll back visibly.** If the server refuses, restore the old state and say what failed, with a retry.

## Errors

- **Prevent first**: constrain input where the format is fixed (a date picker, `inputmode="numeric"`), confirm before anything irreversible, and show limits before they're hit ("12 of 20 characters").
- **When something fails, say what happened and how to fix it**, next to where it happened. Keep everything the person entered. Never clear a form on error.
- **Validate when it helps**: format errors when the field loses focus, not on every keystroke; required fields on submit. Clear an error as soon as it is fixed.
- **Recover from system errors**: a failed load shows a retry, not a blank region. A 404 offers a way back.

## Control and safety

- **Undo beats confirm** for reversible actions: delete with an undo toast for a few seconds. Confirm only what can't be undone, and name the thing and the consequence in the dialog.
- **Destructive actions look different** from safe ones and never sit where a safe action usually is.
- **Unsaved work is protected**: warn before leaving a page with unsaved changes, or save drafts as people type.
- **Every state has a way out**: Escape or a close button for overlays, Cancel for multi-step flows, Back that does what people expect.

## State and navigation

- **The URL holds the state people would want to share or return to**: search terms, filters, sort, tab, page, the open item. Refresh, Back and a copied link must land in the same place.
- **Navigation uses real links** (`a href`), so Cmd or Ctrl-click, middle-click and "open in new tab" work. Buttons that navigate break all three.
- **Back restores scroll position** and any loaded "more" items in lists.
- **No dead ends.** Empty results offer to clear filters, an empty list offers its first action, a finished flow says what happens next.

## Forms

- **Fewer fields.** Every field must earn its place; ask for optional details later.
- **The right input**: `type="email"`, `tel`, `url`, `number` only for quantities (not card numbers or postcodes), plus `inputmode` and `autocomplete` so phones show the right keyboard and browsers can fill it.
- **Never block paste**, and allow any characters while typing; check them after.
- **Enter submits** a single-field form. In a `textarea`, Enter adds a line, and Cmd or Ctrl+Enter may submit.
- **Don't pre-disable Submit.** Let people press it and show what's missing. A disabled button gives no reason.
- **Trim surrounding whitespace** before validating: autofill and text replacement add it.
- **Clicking a label focuses or toggles its control**, and a checkbox's label and box form one target with no dead gap.
- **Defaults that fit most people**, pre-filled from what you already know.

## Help

- **Hints sit by the field**, visible before the error. A tooltip is a last resort: it is hidden on touch and from many screen readers.
- **Help that is offered** (contact, chat, docs) appears in the same place on every page.
