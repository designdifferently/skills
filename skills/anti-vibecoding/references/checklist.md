# Checklist

Go through every row that applies to the screens in scope. **Fix** means something fails and can be repaired without changing the design. **Call** means it works, but the owner decides. A deliberate, documented choice goes under Kept, whatever the row says.

## Signs of a default look

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| A01 | Call | Purple, indigo or violet gradient with no link to the brand | Use the brand color or the current primary as a solid |
| A02 | Call | Gradient text in a heading | One solid text color |
| A03 | Call | Untouched shadcn or Tailwind look: stock grays, one radius, default ring | Map the existing brand color, radius and neutrals to the tokens |
| A04 | Call | Icon in a rounded box tinted with its own color | Icon alone, or one neutral container |
| A05 | Call | Colored stripe on the left edge of a callout or card | Even border or a quiet surface with a clear heading |
| A06 | Call | Glass or blur on a header, menu, panel or card | Solid surface from the tokens |
| A07 | Call | Pill badge above the hero title (“Now in beta”, “New”) | Remove it, or keep it when it links to real news |
| A08 | Call | Small spaced capitals above every section title | Remove it, or fold useful words into the heading |
| A09 | Call | Three equal feature cards with icon, title and one vague line | Show the real feature, or say it in a plain list |
| A10 | Call | Bento grid where the box sizes mean nothing | Size by importance, or use a simple list |
| A11 | Call | Every section centered, same height and same rhythm | Align longer text to the start and let content set the height |
| A12 | Call | Cards inside cards inside cards | Keep one frame and group the rest with space |
| A13 | Call | Colored glow, blurred blob or grid pattern behind the content | Remove it, or use a real product detail |
| A14 | Call | Every card grows or lifts on hover | Remove false cues on static cards. Keep clickable targets fixed and check flicker under A47 |
| A15 | Call | Fade-in or slide-up on every section | Show content at once |
| A16 | Call | Pulsing or static dot that suggests “live” | Keep it only for a real live state with a label |
| A17 | Call | Sparkle, rocket, lightning or magic wand icon for anything new or AI | Icon that names the action, or none |
| A18 | Call | One typeface nobody picked (often Inter, Geist, Roboto or Poppins) | Keep it if chosen. Otherwise compare one or two faces on real text |
| A19 | Call | Monospace used for labels and dates to look technical | Interface typeface. Mono only for code |
| A20 | Call | Generated logo: library icon in a rounded square plus the name | Tell the owner. Never draw a new logo on your own |

## Words

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| A21 | Call | Setup before the claim (“It’s not just X, it’s Y”) | Say what the product does |
| A22 | Call | Vague headline that fits any product | Name the product, the person and the result |
| A23 | Call | Dashes, dots or slashes that string selling points together | Separate items, or keep the one that matters |
| A24 | Call | Quotation marks used for emphasis | Remove the marks, keep the words |
| A25 | Call | Emoji as a bullet, icon or heading decoration | Icon from the project's set, or nothing |
| A26 | Fix | Helper text that repeats its label | Remove it, or say what happens |
| A27 | Fix | Button that hides the result (“Submit”, “Continue”, “Learn more”) | Verb and object (“Send invitation”) |
| A28 | Fix | Same action with different names on different screens | One name everywhere |
| A29 | Fix | Placeholder text, sample names or “Lorem ipsum” in the product | Real content, or remove the block |
| A30 | Fix | Invented numbers, logos, reviews or “Trusted by” claims | Flag them to the owner. Remove them unless there is a source |
| A31 | Fix | Old year in the footer | Current year, set from the date |
| A32 | Fix | Mixed capitalization in buttons and headings | The style most of the product already uses |

## Unfinished parts

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| A33 | Fix | Link to “#” or a page that does not exist | Real address, or remove the link |
| A34 | Fix | Button that does nothing | Connect the existing action, or remove it and tell the owner |
| A35 | Fix | Framework favicon or tab title (“Vite + React”, “Create Next App”) | Approved mark and a title that names the page |
| A36 | Fix | Every page has the same title | Title for each page |
| A37 | Call | No 404 page in the product's style | Say what happened and link back. Ask before adding a route |
| A38 | Fix | No link preview, or the framework's image | Title, description and an approved image |
| A39 | Fix | Images missing or stretched | Real asset, right proportions and alt text |
| A40 | Fix | Theme switch that leaves some parts unreadable | Use tokens for the parts that were missed |
| A41 | Fix | Developer words, raw errors or “undefined” on screen | Plain message with a next step |
| A42 | Fix | Console errors caused by the interface | Repair the source, for example a missing key |

## Small interface details

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| A43 | Fix | Text or control below the contrast minimum | 4.5:1 for text, 3:1 for large text and control edges |
| A44 | Fix | No visible focus when you press Tab | Steady ring on :focus-visible |
| A45 | Fix | Click handler on a div or span | Real button or link |
| A46 | Fix | Unnamed icon button or flickering toolbar labels | Accessible name and a desktop tooltip with a [warm handoff](interaction.md#tooltips-and-help) |
| A47 | Fix | Missing hover, pressed or disabled state, or hover that flashes or flickers | Restore the existing style and use a [ready layer](interaction.md#ready-layer) for hover |
| A48 | Fix | Disabled button that does not say why | Say what is missing next to it |
| A49 | Fix | Tap area under 24 px, or cramped on a phone | At least 24 px, near 44 px for common touch controls |
| A50 | Fix | Small radius outside, bigger radius inside | Inner radius is the outer radius minus the gap |
| A51 | Fix | Mixed icon sets, sizes or stroke widths | One set and one size per place |
| A52 | Fix | Icon beside text sits too high or low | Align by eye, not only by box |
| A53 | Fix | Two components for the same job | One shared component with variants |
| A54 | Fix | Spacing, color or radius typed by hand next to a matching token | Use the token |
| A55 | Fix | Text cut off by a long name or another language | Let it wrap, or shorten it with access to the full text |
| A56 | Fix | Sideways scroll on a phone | Find the element that is too wide |
| A57 | Fix | Things jump when images, fonts or messages load | Reserve the space |
| A58 | Fix | Numbers that change width while they update | Tabular digits |
| A59 | Call | Native select, checkbox, date field or scrollbar that looks foreign | Style it and keep its native behavior |
| A60 | Fix | Autofill turns a field yellow or unreadable | Style the autofilled state with the tokens |
| A61 | Fix | Text selection is unreadable on a colored surface | Set readable selection colors |
| A62 | Fix | Menu or dialog appears under another layer, or z-index 9999 | Use one layer scale or the browser's top layer |
| A63 | Fix | Every property animates (transition: all) | Name the properties |

## States

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| A64 | Fix | Empty list with only “No data” | Say what belongs here and give the first action |
| A65 | Fix | Spinner with no end | Keep the layout, show an error and a retry |
| A66 | Fix | Error shown only in red, or far from the field | Words next to the field |
| A67 | Fix | Success that nobody confirms | Say what happened and where the result is |
| A68 | Fix | Dialog that changes size or hides Save | Stable frame, scrolling body, visible actions |
| A69 | Fix | Destructive action beside a common one, with no undo | Separate them. Offer undo or a clear confirmation |
| A70 | Fix | Form that loses input after an error or a reload | Keep the input |
| A71 | Fix | Toast as the only place for important information | Keep the message on the page too |

The IDs match the output of `scripts/scan.sh`. Do not show IDs in the proposal. Use the running numbers there.
