# Direct manipulation

1. Track the finger from the current displayed value, even during settling. Lock the intended axis after clear intent. Respect page scroll and pinch zoom. Handle pointer capture loss and cancellation. Provide a visible button or keyboard alternative to dragging.
2. Drive sheet position, backdrop and related transforms from one clamped progress value. Lift a carried item with a small increase in scale and shadow. Keep it under the pointer. A gentle arc may clarify a programmatic transfer between two known points.
3. At either bound, make added distance produce progressively less movement. For excess distance d ≥ 0 try L × d / (L + d) with a positive limit L. Mirror the sign at the other end. Keep the actual index valid.
4. Sample recent release velocity in consistent units. Project position plus velocity times a short horizon, then choose a permitted snap by direction and distance. Clamp to available stops. Distinguish slow near-threshold releases from deliberate flicks. Never dismiss on cancellation.
5. Settle from the current position with a damped spring seeded by release velocity. Try a bounce-free half-second settle for a large sheet. Prefer native scrolling and snapping where sufficient. Recompute bounds on rotation, resize and keyboard changes. Catching the sheet again must cancel the old completion.
6. For hold-to-confirm, show progress, explain the required hold and provide an accessible alternative. Cancel on early release, leaving the target, lost capture, blur or Escape. Clear timers on unmount. Commit once and never let a follow-up click repeat the action.

Test slow pulls, quick flings in either direction, diagonal scrolling, cancellation, re-grabbing, first and last cards, reduced motion and keyboard-only completion.
