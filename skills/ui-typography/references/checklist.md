# Checklist

Go through every row that applies to the screens in scope. **Fix** means something fails and can be repaired without changing the design. **Call** means it works, but the owner decides. A deliberate, documented choice goes under Kept, whatever the row says.

## Typeface and loading

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| T01 | Fix | Declared font never loads, the fallback shows | Correct file, name and weight |
| T02 | Fix | Font comes from an outside provider at runtime | Local file with its license |
| T03 | Fix | Bold or italic is faked by the browser | Load the real style, or do not use it |
| T04 | Fix | Polish or other letters come from another font | Add the missing subset |
| T05 | Fix | Text is invisible while the font loads | font-display: swap or optional |
| T06 | Fix | Text jumps when the font arrives | Matched fallback metrics |
| T07 | Fix | Unused weights are downloaded | Load only what is used |
| T08 | Fix | Different font in buttons and fields | font: inherit |
| T09 | Call | Typeface with no reason behind it | Compare one or two on real text |
| T10 | Call | Three or more families | One or two with clear roles |

## Reading

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| T11 | Fix | Body text smaller than the reader needs | About 16 px for reading, 12 px as a floor for labels |
| T12 | Fix | Lines much longer than 75 characters | Maximum width in ch |
| T13 | Fix | Long text is tight, or a large heading is loose | About 1.5 for text, 1 to 1.2 for large headings |
| T14 | Fix | Accents are cut off in a tight heading | A little more line height |
| T15 | Fix | One word alone in the last line of a heading | text-wrap: balance |
| T16 | Fix | Long centered or justified paragraph | Align to the start |
| T17 | Fix | Pale gray body text | 4.5:1 contrast |
| T18 | Fix | Light weight at a small size | Regular |
| T19 | Fix | Capitals in long labels or sentences | Sentence case |
| T20 | Fix | Links in text shown only by color | Underline with a small offset |
| T21 | Fix | Text set in px does not follow the browser setting | rem |
| T22 | Call | Letter spacing opened on small letters | Normal tracking |

## System

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| T23 | Fix | Sizes one pixel apart | One of them |
| T24 | Fix | Heading and body hard to tell apart | Clear step in size or weight |
| T25 | Fix | Bold everywhere | Bold for the one thing that matters |
| T26 | Fix | Same role has different sizes on different screens | One text style |
| T27 | Fix | Fluid heading too big on a phone or huge screen | clamp() with checked limits |
| T28 | Call | Too many sizes for the amount of content | Fewer roles |

## Characters and numbers

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| T29 | Fix | Straight quotes in prose | Quotes of that language |
| T30 | Fix | Three periods, x or hyphen in place of the right sign | Ellipsis, ×, en dash in ranges |
| T31 | Fix | Number and unit split between lines | Non-breaking space |
| T32 | Fix | Digits jump in timers, prices and counters | tabular-nums |
| T33 | Fix | Numbers in a column start-aligned | Align to the end or the decimal |
| T34 | Fix | Date, price or number in the wrong local format | Intl formatting |
| T35 | Fix | “1 items” | Plural rules of the language |
| T36 | Fix | Page has no lang, or the wrong one | Correct lang |
| T37 | Fix | Selected tab turns bold and moves its neighbors | Reserve the bold width |
| T38 | Fix | Translation does not fit the button | Let it grow or wrap |
| T39 | Fix | I, l, 1 and O, 0 look the same in codes | Face or mono that separates them |

Do not show IDs in the proposal. Use the running numbers there.
