# Direct manipulation

For a two-stop switch use [the switch rule](#switches-on-a-fixed-track) instead of elastic bounds or release projection.

1. Track the finger from the current displayed value, even during settling. Lock the intended axis after clear intent. Respect page scroll and pinch zoom. Handle pointer capture loss and cancellation. Provide a visible, keyboard-operable alternative to dragging.
2. Drive sheet position, backdrop and related transforms from one clamped progress value. Lift a carried item with a small increase in scale and shadow. Keep it under the pointer. A gentle arc may clarify a programmatic transfer between two known points.
3. At either bound, make added distance produce progressively less movement. For excess distance d ≥ 0 try L × d / (L + d) with a positive limit L. Mirror the sign at the other end. Keep the actual index valid.
4. Sample recent release velocity in consistent units. Project position plus velocity times a short horizon, then choose a permitted snap by direction and distance. Clamp to available stops. Distinguish slow near-threshold releases from deliberate flicks. Never dismiss on cancellation.
5. Settle from the current position with a damped spring seeded by release velocity. Try a bounce-free half-second settle for a large sheet. Prefer native scrolling and snapping where sufficient. Recompute bounds on rotation, resize and keyboard changes. Catching the sheet again must cancel the old completion.
6. For hold-to-confirm, show progress, explain the required hold and provide an accessible alternative. Cancel on early release, leaving the target, lost capture, blur or Escape. Clear timers on unmount. Commit once and never let a follow-up click repeat the action.

## Switches on a fixed track

For a reversible two-state switch, a flick commits **during the move**. Measure recent velocity along the track toward the opposite stop. Start with **> 0.6 CSS px/ms** and **at least 8 CSS px** net movement toward that stop to filter jitter. These are mouse simulation starting values for Theme Switch. Check real touch before tuning. Exclude cards, drawers, lists and destructive actions.

- Below threshold, track 1:1 within bounds. On release use the direction of a fresh push, otherwise the nearer stop. A pre-commit interruption settles to the nearer stop.
- As soon as both gates pass, change state once. Finish from the visible position even if the pointer reverses, leaves the window, loses capture or gets canceled. Blur and the trailing click cannot undo the decision. A new action can. Ease to the target over multiple frames without bounce or overshoot. Keep the intentional knob movement separate from incidental theme transitions.
- Optional squash and stretch suits a simple ball or pill. Scale the effect in proportion to speed, capped at 1. Ease it in and back to 0 as the knob brakes. Start with caps of 9% longer and 5% narrower, using scale `1 + 0.09 × factor` along travel and `1 − 0.05 × factor` across it. Cap the effect by available track clearance. Transform only the visual, preserve the hit area and actual travel, and land exactly at scale 1 on both axes.
- Skip deformation for text, detailed icons, keyboard changes and `prefers-reduced-motion`. Under reduced motion retain direct control and update the endpoint immediately. Check slow and fast gestures in both directions, including recoil and switching apps before release.

## Release, interruption and inertia

- Follow only the initiating pointer. Capture it for continuous drags. A bounded tool may stop at its edge. Stop accepting input on release, cancellation, unexpected capture loss, blur, hidden tab or teardown. On mouse movement check the primary button is still down before applying a delta. Clear drag state once. A late capture-loss event after release must leave legitimate settling alone.
- Choose the endpoint by task. Freeze a resize or precise slider at its valid value. Restore invalid drops. For a freely rotating globe, estimate angular velocity from recent timestamped samples, accounting for angle wrap. A pause before release should yield little or no spin. Ignore stale samples and cap extreme velocity.
- On a deliberate release, let a globe or map coast independently of hover. Decay velocity with elapsed time, for example `v *= exp(-friction * dt)` with positive friction and seconds for dt. Stop below a perceptible threshold. Stop the previous frame loop when grabbed again and start from the displayed pose. Do not launch inertia on cancellation or a missed release. With reduced motion keep direct control and skip decorative coasting.
- Compare a flick with a slow pull and a pause before release. Release outside, then move back over the component without pressing. Compare with a stationary pointer. Any continuing motion must follow the same trajectory. Interrupt, grab again and check for jumps or a second animation loop.

Test slow pulls, quick flings in either direction, diagonal scrolling, cancellation, re-grabbing, first and last cards, reduced motion and keyboard-only completion.
