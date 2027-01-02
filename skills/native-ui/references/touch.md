# Touch and pointer checks

## Inputs

- In mobile Safari keep the computed font size of inputs, selects and textareas at least 16 CSS pixels to avoid focus zoom. Keep pinch zoom and text resizing enabled. Check focus, blur and rotation on a phone.
- Match semantics and keyboard separately. Use email type and appropriate autocomplete for email, numeric input mode on text for digits like a PIN with leading zeros, decimal where appropriate. Validate pasted values including spaces, locale decimals and signs. A keyboard hint cannot validate data.
- Prefer one labelled text field with autocomplete="one-time-code" for verification. Add inputmode="numeric" only for numeric codes. Support paste, correction, expiry and resending. Test autofill in a supported secure context. Avoid auto-submitting a partial code.
- Match enterkeyhint to the real action. Use send for a chat that sends on Return, next for a real next field. Keep a visible submit path, preserve multiline input where expected and wait for IME composition to finish.

## Reach and feedback

- Enlarge the actual hit box around small icons toward 44 × 44 CSS px. Separate adjacent targets. Keep the primary action reachable with one hand without covering the last row.
- Scope hover to @media (hover: hover). Pair it with focus-visible and a pressed state. Clear -webkit-tap-highlight-color only where equivalent immediate feedback exists. On rapid repeat controls use touch-action: manipulation to discourage double-tap zoom while preserving pinch and pan.
- **Ready layer.** Prepare a transparent highlight behind the label with `pointer-events: none`. Fade only its opacity. Keep colors, shadows and filters fixed and switch underlines instantly. Check a first pass after reload for a flash. If flicker repeats with the pointer still at the edge, look for a trigger that moves, shrinks or gets covered. Keep the full hit area in place.
- Retain selection, copy and normal link behavior on useful content. Limit user-select: none and draggable="false" to accidental drag surfaces such as decorative images or handles.
- Prefer native horizontal scrolling. Try scroll-snap-type: x mandatory and scroll-snap-align: start for cards that fit. Match scroll padding to the inset and leave a hint of the next card. Use proximity for oversized items. Offer keyboard or button access. For custom horizontal gestures allow vertical panning and pinch zoom, capture the intended axis after clear intent and handle pointercancel. Never trap page scroll.

## Usable space

- Choose min-height: 100dvh for a shell following browser bars, or 100svh for a stable initial section. Allow scrolling with oversized text. With edge-to-edge displays include safe-area-inset-* via env() on the relevant edges. Avoid padding twice.
- Dynamic units alone may miss a software keyboard. Verify the focused field, error and primary action together with the keyboard open. Let the body shrink and scroll. Use the visual viewport when necessary, handle resize and remove listeners on close. Test closing and reopening with the page scrolled.
- Put overscroll-behavior: contain on the actual scrollable panel. For modal sheets also lock background scrolling with the existing primitive, including short sheets. Restore the original scroll and focus. Recheck nested scroll areas, both boundaries, Android Back and iOS rubber-banding.
- Keep native input affordances and use color-scheme and accent-color where appropriate. Match browser theme-color to the active surface. Keep scrollbars visible and operable in high contrast. Reserve a stable gutter where classic scrollbars shift the layout.
