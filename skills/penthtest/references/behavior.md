# Interrupt the task, then finish it

For each applicable path, note the starting value, the last deliberate action and how many results should exist. Use the app's test environment or local mocks to control timing. Keep real user data and external services untouched.

| Try | Check |
| --- | --- |
| Complete the task with Tab, Shift+Tab, Enter or Space. Use arrows inside composite controls and Escape on an overlay. | Focus is visible and follows the task. Hidden content stays out of reach. Closing returns focus. Editing keys still work and one activation produces one result. |
| Open a phone keyboard, rotate, scroll a sheet to its edge and dismiss it. Repeat near 320 CSS px and at enlarged text size. | Fields, errors and actions remain reachable. No unintended zoom, trapped scrolling, background movement or stuck hover. Check real hardware separately. |
| Drag beyond the component, release outside and return without pressing. Repeat with lost capture, blur and a second pointer. | Hover cannot steer the value. A resize stops, an invalid drop restores and a released globe may coast independently. A new press works. |
| For a fixed two-state switch, flick toward the opposite stop and recoil before release. Repeat with pointer cancellation, window exit or app switching. | Once the threshold is crossed, the change must already be visible in the checked state and fire once. No rollback or extra click. Below threshold, interrupt on either side of center and verify the nearer stop wins. |
| Reverse an animation halfway through, repeat quickly, then enable reduced motion. | The latest distinct action wins. No jump, invisible hit target or blocked next action. Recoil in a committed switch gesture is still the same action. |
| Submit twice quickly, then try Enter and click together. Delay the result. | Check pending feedback and the number of actual writes in the test harness. A single success message alone proves nothing about duplicate writes. |
| Simulate a known failure, go offline and return, retry, then simulate a lost response after a successful save. | Keep safe edits and a clear next step. For an unknown outcome, check existing status before retrying. Never repeat a real charge or send. |
| Return an older result after a newer one. Navigate Back, reopen, change filters or resume after test-session expiry. | Stale replies cannot overwrite newer work. Keep the correct selection and scroll position where expected. Distinguish a missing result, expired access and a recoverable error. |

For a switch without documented calibration, try 8 CSS px in 10 ms and 8 px in 20 ms along the track, starting at rest. Only the fast move crosses the suggested speed gate of > 0.6 px/ms. A 7 px twitch in 5 ms fails the distance gate. Inspect the state **before** release in both directions. Use controlled timestamps in a component test, not the wall time of browser automation. Treat these numbers as mouse simulation starting points.
