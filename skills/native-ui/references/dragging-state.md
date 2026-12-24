# End a drag reliably

A move can update an existing drag. Only a fresh press can start one. Keep hover, dragging and any independent settling animation separate. Prefer native controls or the product’s gesture primitive when they already handle the lifecycle.

## Decide what crossing the edge means

| Surface | While held | On release |
| --- | --- | --- |
| Resize handle or slider | Follow outside the small handle. Clamp to valid bounds. | Keep the last valid size or value. No momentum. |
| Planet, map or canvas | Choose the interaction boundary. For a bounded rotation, stop at the edge and require a fresh press. For a continuous orbit, follow the held pointer outside. | Keep the pose or coast from recent velocity when appropriate. Hover never steers it. |
| Card or file drop | Track across valid targets and show the destination. | Commit once on a valid target. Otherwise restore the original location. |
| Hover effect or hold confined to a target | End on leaving its area. | Clear feedback. Never confirm an interrupted hold. |

## Guard the pointer lifecycle

1. On a valid `pointerdown`, record the initiating `pointerId`, starting value and position. For a primary mouse drag require `button === 0`. Ignore unrelated pointers unless the tool explicitly supports multiple contacts. Separate a tap from a drag using the existing movement threshold.
2. Use `setPointerCapture(pointerId)` on a stable element for a custom drag that must follow the pointer. Scope `touch-action` to the required axis before the gesture. Preserve compatible scrolling and pinch zoom. With capture, event targets and `pointerleave` can hide boundary crossings. For a bounded gesture compare client coordinates to the intended surface bounds. For drops, hit-test the actual destination.
3. Before applying any movement, verify the active ID. For a mouse, if `(event.buttons & 1) === 0`, end stale ownership immediately without applying that move. This also covers a missed release outside the window. Never restart on pointer entry, focus return or movement with a button held.
4. Finish on the owning `pointerup`. Cancel on `pointercancel`, unexpected `lostpointercapture`, window blur, a hidden document (`visibilitychange`), teardown or Escape when supported. On cancellation freeze at the last valid value or restore the starting state as the tool requires. Do not drop, confirm, fling or resume after cancellation.
5. Use one idempotent finish path. Mark the drag inactive before releasing held capture with `hasPointerCapture` and `releasePointerCapture`. Clear temporary listeners, pending writes, timers, selection overrides, grabbing cursor and drag visuals. Ignore late events, including capture loss after a normal release. Guard against accidental post-drag activation while keeping ordinary clicks and keyboard activation working.

Provide a non-drag pointer action and keyboard equivalent where feasible, such as a Move menu, step buttons or an editable size field. Keep focus and the resulting value clear.

## Reproduce the stuck state

Press inside, move outside, release outside, return and move without pressing. Verify the value, cursor and selection state. Repeat by leaving and returning while still held, releasing inside, losing capture, switching windows, hiding the tab and canceling mid-gesture. Check a secondary pointer cannot end the first drag. Start a fresh drag after each interruption. Confirm exactly one result per successful drag and no changes from stale events.
