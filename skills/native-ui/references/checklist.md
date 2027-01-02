# Checklist

Go through every row that applies to the screens in scope. **Fix** means something fails and can be repaired without changing the design. **Call** means it works, but the owner decides. A deliberate, documented choice goes under Kept, whatever the row says.

## Phone and pointer input

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| N01 | Fix | Page zooms in when a field gets focus on iPhone | Computed font size of at least 16 px in fields |
| N02 | Fix | Pinch zoom is blocked | Remove maximum-scale and user-scalable=no |
| N03 | Fix | Wrong keyboard for email, codes, numbers or search | Matching type, inputmode and enterkeyhint |
| N04 | Fix | Autofill, paste or password manager does not work | Correct autocomplete and no paste blocking |
| N05 | Fix | One-time code split into boxes that break paste | One field with autocomplete="one-time-code" |
| N06 | Fix | Keyboard covers the field, the error or the main button | Shrink or scroll the body and keep the action visible |
| N07 | Fix | 100vh hides the bottom under browser bars | dvh or svh, chosen by purpose |
| N08 | Fix | Content under the notch or home indicator | Safe-area insets, added once |
| N09 | Fix | Hover sticks after a tap, flashes on entry or flickers at the edge | Gate hover by capability and keep the [hit area steady](touch.md#reach-and-feedback) |
| N10 | Fix | No feedback on press | Pressed state right away |
| N11 | Fix | Neighboring tap targets too close | More space, or a bigger hit area |
| N12 | Fix | Page behind a sheet scrolls | Lock it and give the scroll position back |
| N13 | Fix | Pull-to-refresh fires inside a scrolling panel | Contain the overscroll |
| N14 | Fix | Double tap on a repeated control zooms | touch-action: manipulation |
| N15 | Call | Main action far from the thumb | Lower position that does not cover content |

## Keyboard and focus

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| N16 | Fix | Focus order differs from reading order | DOM order, no positive tabindex |
| N17 | Fix | Action that appears only on hover | Show it on focus and touch too |
| N18 | Fix | Focus hidden under a sticky bar | Scroll margin or padding |
| N19 | Fix | Focus lost after closing, deleting or submitting | Trigger, next item or first error |
| N20 | Fix | Tab leaves an open modal | Real modal behavior, inert background |
| N21 | Fix | Escape closes everything, or nothing | Close the top layer only |
| N22 | Fix | Enter and click both fire | Let the native control handle it |
| N23 | Fix | Arrows do nothing in tabs, menus or radio groups | The expected pattern |
| N24 | Fix | Ring appears after a mouse click on a button | :focus-visible |
| N25 | Fix | No way to skip a long navigation | Skip link that shows on focus |
| N26 | Fix | Focus ring disappears in forced colors | Outline, not only a shadow |

## Pointer and dragging

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| N27 | Fix | Drag continues after release outside | Pointer capture and one cleanup path |
| N28 | Fix | Hover moves an object after the drag ended | Move only while the first pointer is down |
| N29 | Fix | Second finger takes over a drag | Follow one pointer id |
| N30 | Fix | Drag starts on a simple click | Movement threshold |
| N31 | Fix | Dragging selects text or images | Limit selection only during the drag |
| N32 | Fix | Cursor stays “grabbing” | Reset it on every way out |
| N33 | Fix | No way to do it without dragging | Buttons, a menu or a number field |
| N34 | Fix | Submenu closes on the way to it | Safe corridor or a short delay |

## Navigation and shortcuts

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| N35 | Fix | Back button loses the place, filter or scroll | Keep them in the URL or history |
| N36 | Fix | Link that cannot open in a new tab | Real link with an address |
| N37 | Fix | Anchor lands under the header | scroll-padding-top |
| N38 | Fix | Current page is not marked | Visible mark and aria-current |
| N39 | Fix | Shortcut fires while typing | Ignore fields, editors and composition |
| N40 | Fix | Shortcut takes over a browser command by accident | Free the key, keep the action visible |
| N41 | Fix | Mac symbols on Windows | Keys for the current platform |
| N42 | Fix | Tooltip is stuck, unreachable or flickers between buttons | Open on focus, close on Escape and leave, check the [warm handoff](navigation.md#grouped-tooltips) |
| N43 | Fix | List jumps when new items arrive above | Keep the visible item in place |
| N44 | Fix | Wrong theme flashes on load | Set the theme before first paint |
| N45 | Call | Frequent action without a shortcut | One familiar, free key, shown beside the action |
| N46 | Call | Daily app without quick search | Command menu with the existing actions |

Do not show IDs in the proposal. Use the running numbers there.
