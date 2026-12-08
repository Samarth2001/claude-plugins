# Content

The words in the interface: labels, buttons, messages, empty states, and how numbers and dates read.

## How to check

1. Find the voice first: read existing copy, a style guide, `DESIGN.md`, or the strings file. Match the project's spelling (British or American), capitalisation and tone, and report only departures from it or the rules below.
2. Read every string in scope out loud, in the order someone meets it.
3. Collect the same concept across screens and check it has one name.

## Voice

- **Plain words, short sentences, active voice.** "We couldn't save your changes", not "Your changes could not be saved due to an error".
- **Talk to the reader** as "you". Use "we" for the product only when a person would.
- **One capitalisation rule** for headings, buttons, labels and menu items. Sentence case is easiest to read and translate.
- **No filler**: drop "please", "simply", "just", "successfully" and exclamation marks unless the voice uses them.

## Labels and actions

- **Buttons say what happens**: a verb and, where it helps, the object. "Save changes", "Delete project", "Send invite". Avoid "OK", "Submit", "Yes" and "Confirm".
- **Dialog buttons repeat the action** from the title: "Delete 3 files?" with "Delete" and "Cancel".
- **One name per concept.** If it's a "project" in the menu, it isn't a "workspace" in the dialog. Different words must mean different things: "Remove" from a list is not "Delete" for good.
- **Field labels are nouns**, short and specific: "Work email", not "Please enter your email address".
- **Placeholders show an example**, such as "name@company.com", and never replace the label.
- **A setting describes its on state**: "Email me when someone comments", so the toggle's meaning is clear both ways. Toggles act at once; checkboxes wait for Save.
- **Menu items that open something further** end with an ellipsis: "Rename…".

## Messages

- **Errors say what happened and how to fix it**, in that order, without blame or codes alone: "Enter a date after today", not "Invalid input". Put a code after the sentence if support needs it.
- **Confirmations name the thing and the consequence**: "Delete 'Q3 report'? You can't undo this."
- **Success is often silent.** When the state change is visible, a message adds nothing. When it isn't, keep it short: "Saved".
- **Empty states explain and point forward**: what will appear here, and the one action that makes it appear.
- **Progress says what's happening**: "Uploading 3 of 12…", not "Loading…", when the detail is known.

## Links

- **Link text names the destination** or the action: "View invoice", not "Click here".
- **Say when a link leaves or downloads**: "Pricing (opens in a new tab)", "Report (PDF, 2 MB)".

## Numbers, dates and units

- **Format with `Intl`**: `Intl.NumberFormat` for numbers, currency and units, `Intl.DateTimeFormat` for dates, `Intl.RelativeTimeFormat` for "3 days ago", `Intl.PluralRules` for counts. Never "1 item(s)".
- **Relative times carry the exact time** on hover or in a `time` element's `datetime`.
- **Keep numbers with their units** using a non-breaking space: `24&nbsp;GB`, `page&nbsp;3`.

## Typographic detail

- **Real characters**: the ellipsis `…`, curly quotes and apostrophes `“ ” ’`, the multiplication sign in `1920×1080`, and an en dash for ranges, `9–5`.
- **Don't type in capitals**: use `text-transform: uppercase`, so screen readers don't spell words out and the source stays editable.

## Ready for translation

- **No sentences built from pieces**: `"Delete " + count + " files"` can't be translated. Use whole messages with placeholders.
- **Room to grow**: translated text runs about 30% longer than English in long passages, and two to three times longer in short labels ([W3C](https://www.w3.org/International/articles/article-text-size)). Nothing that holds text should have a fixed width.
- **Mark what must not be translated**: brand names and code with `translate="no"`.
- **Use logical CSS properties** (`margin-inline-start`, `padding-block`) so right-to-left languages work.
