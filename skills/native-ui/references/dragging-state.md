# End a drag reliably

A move can update an existing drag. Only a fresh press can start one. Keep hover, dragging and any independent settling animation separate. Prefer native controls or the product’s gesture primitive when they already handle the lifecycle.

## Decide what crossing the edge means

| Surface | While held | On release |
| --- | --- | --- |
| Resize handle or slider | Follow outside the small handle. Clamp to valid bounds. | Keep the last valid size or value. No momentum. |
| Planet, map or canvas | Choose the interaction boundary. For a bounded rotation, stop at the edge and require a fresh press. For a continuous orbit, follow the held pointer outside. | Keep the pose or coast from recent velocity when appropriate. Hover never steers it. |
| Two-state switch | Follow the track until a decisive flick commits the opposite state. | Keep that decision. For an undecided drag use the rules below. |
| Card or file drop | Track across valid targets and show the destination. | Commit once on a valid target. Otherwise restore the original location. |
| Hover effect or hold confined to a target | End on leaving its area. | Clear feedback. Never confirm an interrupted hold. |

## Guard the pointer lifecycle

1. On a valid `pointerdown`, record the initiating `pointerId`, starting value and position. For a primary mouse drag require `button === 0`. Ignore unrelated pointers unless the tool explicitly supports multiple contacts. Separate a tap from a drag using the existing movement threshold.
2. Use `setPointerCapture(pointerId)` on a stable element for a custom drag that must follow the pointer. Scope `touch-action` to the required axis before the gesture. Preserve compatible scrolling and pinch zoom. With capture, event targets and `pointerleave` can hide boundary crossings. For a bounded gesture compare client coordinates to the intended surface bounds. For drops, hit-test the actual destination.
3. Before applying any movement, verify the active ID. For a mouse, if `(event.buttons & 1) === 0`, end stale ownership immediately without applying that move. This also covers a missed release outside the window. Never restart on pointer entry, focus return or movement with a button held.
4. Finish on the owning `pointerup`. Cancel on `pointercancel`, unexpected `lostpointercapture`, window blur, a hidden document (`visibilitychange`), teardown or Escape when supported. On cancellation apply the control’s own rule. A switch may already have committed. For other tools freeze the last valid value or restore the starting state as appropriate. Do not drop, confirm, fling or resume after cancellation.
5. Use one idempotent finish path. Mark the drag inactive before releasing held capture with `hasPointerCapture` and `releasePointerCapture`. Clear temporary listeners, pending writes, timers, selection overrides, grabbing cursor and drag visuals. Ignore late events, including capture loss after a normal release. Guard against accidental post-drag activation while keeping ordinary clicks and keyboard activation working.

Provide a non-drag pointer action and keyboard equivalent where feasible, such as a Move menu, step buttons or an editable size field. Keep focus and the resulting value clear.

## Two-state switches

A firm flick should feel like flipping a light switch. Use this rule for a reversible two-stop control on a fixed track. Keep cards, drawers and scrollable lists interruptible. Never use a flick threshold to authorize deletion or another destructive action.

1. Preserve normal tap and Space activation. For a drag, measure displacement from the press and recent velocity from timestamped pointer samples along the track, positive toward the other stop. Respect reversed tracks and RTL. Ignore duplicate timestamps and perpendicular movement.
2. On each owning `pointermove`, check **both** gates together. Start with speed **> 0.6 CSS px/ms** toward the other stop and **at least 8 CSS px** of net travel toward it. Distance filters hand jitter. Speed decides intent. These Theme Switch defaults were simulated with a mouse. Calibrate on real touch hardware.
3. At the first crossing, latch the opposite value before callbacks. Update the control, its accessible checked state and its change notification once, immediately. Let the knob finish smoothly inside the track without bounce. Never wait for release or animation completion.
4. Ignore recoil and further input from this drag. Exit, blur, `pointercancel`, `lostpointercapture` and release may clean up ownership but cannot reverse that choice. Consume the drag’s follow-up click only. A fresh press or keyboard action can switch back.
5. Until both gates pass, follow the pointer 1:1 within bounds. On release, use the direction of a clear recent push. After a pause or without a push, choose the nearer stop. On interruption before commitment, always use the nearer stop, ignoring velocity. At a tie keep the starting value unless the product specifies otherwise.

For a plain ball or pill, optional stretch can show speed. Ease up to 9% longer along travel and 5% narrower across it, limited by track clearance. Return to the exact original shape at rest. Skip stretch for text, detailed icons, keyboard input and reduced motion. With reduced motion keep direct tracking and settle immediately.

Test both directions. Flick and reverse before release, leave the window or switch apps mid-flick. Check the value changed before release and stayed changed exactly once. Repeat with a short twitch, a slow pull followed by a pause, cancellation on either side of center and a fresh tap.

## Reproduce the stuck state

Press inside, move outside, release outside, return and move without pressing. Verify the value, cursor and selection state. Repeat by leaving and returning while still held, releasing inside, losing capture, switching windows, hiding the tab and canceling mid-gesture. Check a secondary pointer cannot end the first drag. Start a fresh drag after each interruption. Confirm exactly one result per successful drag and no changes from stale events.
