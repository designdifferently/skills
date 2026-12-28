# Interaction rules

Use these when the visible symptom involves motion, focus, touch, or a component's changing state.

## Motion and state

- Identify why the animation exists, how often it plays, and what it explains. Keep useful feedback and spatial continuity. Inspect the live effect, component context, and project decisions. History and custom timing are clues. Frequent navigation, keyboard selection, and lists generally benefit from immediate feedback.
- Remove repetitive scroll reveals and idle effects that compete with the task. Before removing motion, check for initial hidden styles, timers, delayed unmount, stale callbacks, layout changes, and focus restoration. Keep state and input responsive throughout the change.
- For purposeful motion, use the simplest driver that fits. A small anchored overlay can open quickly from the trigger with opacity and a scale near one. Use the real placement to determine the origin. A centered modal may stay centered. Start with the project's timing tokens and check ease-out against the actual interaction.
- Give a press immediate visual feedback. Keep the hit area stable and distinguish acknowledgment of the press from success of the operation. Reserve room for loading and success labels so nearby controls stay put.
- Prefer transform and opacity for movement that should leave layout unchanged. An expanding accordion intentionally changes layout. Name the animated properties and profile a visible stutter before adding layer hints.
- Accept a new action while a transition is in progress. Start from the currently displayed position rather than replaying the previous start. Keep a short opacity or color cue when it helps under reduced motion, and make the result legible without movement.
- Use a live indicator only for a meaningful live state. Pair it with a label. Prefer a quiet static treatment when continuous motion would distract.

## Keyboard and dragging audit

- Follow each primary task with Tab and Shift+Tab, including its error path and return. Check native Enter and Space activation, arrows within composite controls, and Escape for the top layer. Preserve text editing. Check for traps, double activation and lost focus after deletion or validation.
- Verify a steady, high-contrast `:focus-visible` indicator with no layout shift. Test keyboard use after a mouse click. Keep browser focus cues for text entry. Check clipping, sticky bars, long lists, dark mode and forced colors.
- Drag past the component, release outside, return and move with no buttons down. Repeat with window blur or canceled capture. An orbit may coast independently, a resize should hold its last size. Neither should follow hover. Check the cursor resets, a fresh drag works and the action has keyboard and non-drag alternatives.
- For a reversible two-stop switch, test a deliberate flick in both directions. Start above 0.6 CSS px/ms along the track with at least 8 CSS px toward the other stop. The state should change once during movement and survive recoil, exit or capture loss. Check touch separately. Keep drawers reversible and exclude destructive actions.
- Record the failing sequence and resulting state. With source alone, identify the untested behavior explicitly.

## Overlays and focus

- Use the project's dialog or popover primitive. Place modal focus predictably, contain it while the modal is active, support dismissal, and restore focus to the trigger or a logical next target. Leave a visible `:focus-visible` style on keyboard controls.
- A dialog whose content changes should keep nearby actions stable. Reserve room for expected changes, or let its body scroll while Save, Close, and Cancel remain reachable. Check a narrow viewport and a longer real label. A scrim can distinguish a modal task from the underlying page.
- For applications follow the [shortcut checks](shortcuts.md). Move focus only when the action calls for it.

## Tooltips and help

- Give the control an accessible name. Use the existing tooltip for a short label or shortcut on an icon button, or an accessible expansion of truncated text. Skip duplicate labels. Important information belongs in visible text or explicit help.
- Use hover and keyboard focus for desktop tooltips. Keep the bubble dismissible, hoverable, and persistent while its trigger or content is active. Support Escape, respect viewport edges, and keep the pointer path between trigger and bubble. Use the primitive's positioning and dismissal behavior rather than duplicating it per control.
- Set a threshold for the first tooltip on a toolbar. Let nearby tooltips open immediately during the continuation window. Avoid a fresh delay and entrance animation on each move.
- Use a real button for contextual help on touch. Use a popover or disclosure when help is longer or interactive. Leave important landing-page information visible to people who cannot hover.

## Touch and small screens

- Aim for comfortable tap areas such as `44 × 44px` on common touch controls. Enlarge the functional target around a small icon and verify neighboring targets remain distinct.
- Gate hover by pointer capability. Provide a visible pressed state when replacing the browser's tap highlight. Preserve pinch zoom and keep iOS form text large enough for normal focus behavior, typically at least `16px`.
- Check fixed actions and sheets against the software keyboard and safe-area insets. A dynamic app shell can follow browser chrome with `dvh`. A full-height hero whose size should stay stable can use `svh`. Leave inner content room to grow.
