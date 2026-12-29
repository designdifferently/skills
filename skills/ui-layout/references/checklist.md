# Checklist

Go through every row that applies to the screens in scope. **Fix** means something fails and can be repaired without changing the design. **Call** means it works, but the owner decides. A deliberate, documented choice goes under Kept, whatever the row says.

## Hierarchy

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| L01 | Fix | Two or more primary buttons in one view | One primary, the others quieter |
| L02 | Fix | Heading levels skipped or chosen for size | Order by meaning, style separately |
| L03 | Fix | Explanation far from its value | Put them together |
| L04 | Fix | Equal actions in a different order on each screen | One order |
| L05 | Fix | Important information looks like an ad or banner | Ordinary page content |
| L06 | Call | First screen does not say what, for whom and what next | Reorder the existing content |
| L07 | Call | Several things compete for first look | One lead element |
| L08 | Call | Rare option takes a prime place | Move it behind a disclosure |

## Spacing and alignment

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| L09 | Fix | Heading equally far from both neighbors | Closer to what it introduces |
| L10 | Fix | Gap inside a group is as big as between groups | Smaller inside, bigger between |
| L11 | Fix | One-off spacing beside a spacing scale | Nearest token |
| L12 | Fix | Edges that almost line up | One shared line |
| L13 | Fix | Label and field far apart in a wide form | Narrower form, or labels above |
| L14 | Fix | Card contents start at different heights | Shared rows |
| L15 | Fix | Button padding looks uneven with an icon | Balance it by eye |
| L16 | Fix | Corner button does not follow the container curve | Equal inset on both sides |
| L17 | Fix | Content touches the edge on a small screen | Fluid side padding |
| L18 | Fix | Double borders where two boxes meet | One border |
| L19 | Fix | Line of text runs the whole width of a large screen | Maximum width |

## Real content

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| L20 | Fix | Long name pushes the actions out | Let the text shrink with min-width: 0 |
| L21 | Fix | Truncated text with no way to read it | Full text on focus, touch or a detail view |
| L22 | Fix | Two different file names look the same when cut | Keep the end visible |
| L23 | Fix | Long word or address breaks the box | overflow-wrap on that text |
| L24 | Fix | One item stretches like a full row | Sensible maximum width |
| L25 | Fix | Grid leaves a lonely last item by accident | Let the columns fit the count |
| L26 | Fix | Large or negative numbers do not fit | Test the widest real value |
| L27 | Fix | Missing avatar or image leaves a hole | Neutral fallback in the same size |
| L28 | Fix | Table hides columns on a phone without a hint | Show the scroll, or give a compact view |
| L29 | Fix | Right-to-left text breaks the layout | Logical properties |

## Stability and size

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| L30 | Fix | Image without size moves the page | Width and height, or aspect-ratio |
| L31 | Fix | Skeleton has a different shape than the content | Same geometry |
| L32 | Fix | Error message pushes the button down | Reserved line, or stable place |
| L33 | Fix | Dialog changes height between tabs | Stable frame |
| L34 | Fix | Page shifts when the scrollbar disappears | Stable scrollbar gutter |
| L35 | Fix | Banner arrives late and moves everything | Reserve its place or overlay it |
| L36 | Fix | Last row hidden behind a fixed bar | Bottom padding the size of the bar |
| L37 | Fix | Layout breaks between breakpoints | Fix the range, not one device |
| L38 | Fix | Content lost at 200% zoom or 320 px | Let it wrap in one column |
| L39 | Fix | overflow: hidden cuts menus or focus rings | Move the clipping to the right element |
| L40 | Fix | Sticky header takes half a small landscape screen | Let it scroll away there |
| L41 | Fix | Visual order differs from keyboard order | Same order in the DOM |

Do not show IDs in the proposal. Use the running numbers there.
