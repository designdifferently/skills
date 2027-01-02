# Checklist

Go through every row that applies to the screens in scope. **Fix** means something fails and can be repaired without changing the design. **Call** means it works, but the owner decides. A deliberate, documented choice goes under Kept, whatever the row says.

## Feedback

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| M01 | Fix | Visible wait between press and response | Pressed state at once |
| M02 | Fix | Animation blocks the next click | Accept input at any moment |
| M03 | Fix | Success shown before the real result | Separate “pressed” from “done” |
| M04 | Fix | Hit area shrinks with the pressed button | Scale the inside, keep the target |
| M05 | Fix | Hover keeps flickering under a still pointer | Keep the hit area fixed and the [highlight](feedback.md#ready-layer) out of hit testing |
| M06 | Fix | Loading label changes the button width | Reserve the widest state |
| M07 | Fix | Icon swap changes its label too late | Update both together |
| M08 | Call | Shake on an error | Clear message first, small shake at most once |
| M09 | Call | Bounce on a routine action | Calm ease-out |

## Transitions

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| M10 | Fix | Menu grows from the wrong corner | Origin at its trigger |
| M11 | Fix | Closing in the middle jumps to the end | Continue from the visible value |
| M12 | Fix | Last click does not win after fast repeats | Cancel the older transition |
| M13 | Fix | Exiting element can still be clicked or focused | Remove it from input right away |
| M14 | Fix | Back moves in the same direction as Next | Reverse it, also for right-to-left |
| M15 | Fix | Content stays hidden when scripts or observers fail | Visible by default |
| M16 | Fix | Everything animates during a theme change | Pause transitions for that moment |
| M17 | Fix | transition: all | Name the properties |
| M18 | Call | Small transition over about 250 ms | Try 120 to 200 ms |
| M19 | Call | List items arrive one by one | Show them together, or cap the total delay |
| M20 | Call | Same fade for every element | Keep the one that explains a change |
| M21 | Call | Page load animation | Show the page |

## Gestures

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| M22 | Fix | Object jumps when you grab it again | Start from the displayed position |
| M23 | Fix | Slow release throws the object | Use only recent speed |
| M24 | Fix | Canceled drag still commits | Cancel returns or freezes |
| M25 | Fix | Diagonal swipe blocks page scroll | Lock the axis after clear intent |
| M26 | Fix | Hard stop at the end of a sheet | Growing resistance |
| M27 | Fix | Hold to confirm fires after release | Clear the timer on every way out |
| M28 | Call | Freely rotating object stops dead | Short coasting that follows the release speed |

## Reduced motion and speed

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| M29 | Fix | Reduced motion is ignored | Remove travel, parallax, loops and large scaling |
| M30 | Fix | Reduced motion also removes the information | Keep a short, still cue |
| M31 | Fix | Loop runs in a hidden tab or off screen | Pause it |
| M32 | Fix | Autoplay movement over five seconds with no pause | Pause control |
| M33 | Fix | Animating top, left or width drops frames | Transform and opacity when layout stays the same |
| M34 | Fix | Permanent will-change | Add it only after a measured gain |
| M35 | Fix | Timers and loops remain after leaving | Clean up on exit |
| M36 | Fix | Number counter announces every step to screen readers | Announce the final value once |
| M37 | Call | Decorative loop near text | Stop it or remove it |

## Hover and grouped tooltips

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| M38 | Fix | A toolbar leaves a trail of tooltips, flashes empty or makes you wait at every icon | Use a [warm handoff](feedback.md#warm-handoff) and verify one visible tooltip per frame |
| M39 | Fix | First hover flashes or animates a background, shadow or filter | Use a [ready layer](feedback.md#ready-layer) and fade only its opacity |

Do not show IDs in the proposal. Use the running numbers there.
