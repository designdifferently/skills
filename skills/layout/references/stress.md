# Reproduce failures before adjusting CSS

Inventory rendered fields, derived labels, fallbacks and container sizes. Use safe fixtures through the real component. Include its sidebar, nested grid, modal or split pane. Test both sides of breakpoints, a narrow width near 320 CSS px, zoom and text enlargement. Exercise right-to-left layouts when supported.

| Fixture | What to verify |
| --- | --- |
| Missing avatar, single name, multi-part family name, different scripts | Use an explicit display name, approved fallback or neutral avatar. Avoid undefined, forced Western initials and exposing a private email. |
| Long unbroken identifier beside a status and row actions | Decide what may shrink. Try min-inline-size: 0 on the flexible item. Preserve action hit areas. Wrap prose, break long tokens, preserve the distinguishing end of a path or filename. Let people read and copy the full value without hover. |
| Empty, one, full page, page plus one, duplicates and reordered data | Distinguish loading, empty and filtered results. Use stable IDs. Selection and focus should follow the item after sorting or removal. |
| Negative amounts, large counts, localized dates, late badges | Preserve sign, units, currency and identifying digits. Check the longest valid formatted value and status together. |

## Find a jump

1. Record a cold load with slow media and fonts. Repeat hydration, filtering, validation, dialog open and late insertions. Compare a filmstrip with layout-shift events and affected nodes. A low CLS score can miss interaction shifts.
2. Trace back from the moving victim. Reserve intrinsic image dimensions or aspect ratio. Match skeleton and resolved geometry. Align fallback type metrics. Reserve expected slots for status and delayed sections without leaving arbitrary blank blocks.
3. Make the first client render agree with server markup. Check localization, theme, viewport and storage-dependent content. Handle scrollbar width changes on overlays and preserve the visible item and offset when prepending.
4. Repeat with the same fixture and viewport. State which route, field, content, width and interaction failed, what moved, how it affects use and what the retest showed. Add a targeted regression for a reproducible failure.
