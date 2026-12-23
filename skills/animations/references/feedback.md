# Timing and feedback

Start with the product’s timing. The values below are trial settings. Compare variants on the same path and device. Avoid a delay between intent and acknowledgment. Use a stronger ease-out for a small arrival, ease-in-out for movement between visible endpoints and a quick unobtrusive exit. Keep routine interactions free of visible bounce. Leave keyboard selection and repeated row highlighting instant.

## A press, a result

- Try scale: .97 while active with a 150 ms ease-out transition on scale. Animate a child when shrinking the control would change the hit area. Keep hover detection on a stable parent. Preserve keyboard focus and disabled behavior.
- For a failed password submit, start with a clear error and a way to retry. An optional 360 ms horizontal shake can use 0, −10, 10, −6, 6, −3, 0 px. Do not rely on red or movement. Avoid shaking on every keystroke.
- Confirm a completed operation with one restrained pulse or a check. A press acknowledges input, while success follows a real result. If sound or haptics already exist, sync them to the same event, respect preferences and deduplicate them.
- Keep an icon swap inside one frame. Overlap incoming and outgoing opacity. Try a short blur up to 4px on the departing glyph when it helps smooth the change. Keep the accessible label in sync with the current action. Make only one state interactive.
- Roll changing digits in fixed tabular columns when direction matters. Announce the final value once. For a toggle move the indicator that changed. Allow a small attached detail to settle after its parent. Stop decorative loops on interaction, hidden tabs or reduced motion.

## Orientation

- Start small overlays near scale .97 or .95 with opacity zero. Keep the scale near one. Try 120–200 ms for small transitions. Anchor a popover at its actual trigger edge after collision handling. Keep centered dialogs centered.
- Slide a wizard in travel direction, reversing for Back and considering writing direction. Move focus to the new step and communicate its position. A shared selection marker should travel between actual measured bounds.
- Reveal an accordion with scoped interpolate-size: allow-keywords where supported, from a length to auto. Otherwise use measured height or instant disclosure. Keep expanded state, hidden descendants and keyboard access correct throughout. Let large resizes take slightly longer within bounds.
- For one trigger and several related items, cap any stagger and keep the last item available immediately. When removing a row, close the gap as the departing visual exits. Move focus and remove the departing interactive node from navigation.
- A purposeful reveal can follow a clipping edge or mask to recolor a single surface. Keep one visual lead and retain one accessible copy. Use 3D perspective on a shared parent only for a meaningful depth relationship. Check distortion, back faces, legibility and the static fallback.
