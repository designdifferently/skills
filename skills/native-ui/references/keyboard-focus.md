# Keyboard navigation and focus

Follow the whole task in both directions. A shortcut is optional. Every action needs a keyboard path, including controls normally revealed on hover and alternatives to dragging.

## Make the current position obvious

- Use the platform focus indicator or style `:focus-visible` with the project’s focus token. Keep the browser fallback. Avoid global outline resets, forced blur and a permanent halo on every pointer click. A clicked text field or a user preference may still call for a visible indicator.
- Let pointer clicks focus controls natively when possible. Calling `.focus()` in `pointerdown` can show an unnecessary keyboard ring during a drag. Compare click, drag and Tab on the actual control. Preserve visible focus when switching back to keys.
- Show a steady ring immediately, with no layout shift or pulsing. Try a 2 CSS px outline with 2 px offset, following the control shape. Aim for at least 3:1 contrast against adjacent colors. Use a second contrasting edge over varied imagery. Check light, dark and forced colors. Keep an outline fallback when shadows disappear.
- Distinguish focus from hover, selection and error. Check clipped corners, overflow, sticky bars and zoom. Reserve room for the ring or inset it. Reveal the active item in its scroll container with minimal movement, including when focus stays on a combobox input. Avoid scrolling on every render.

## Use the keys people expect

Start with native HTML and existing accessible primitives. Let the browser activate them. Avoid firing an action twice by handling both keydown and click.

| Context | Expected behavior |
| --- | --- |
| Page and forms | Tab and Shift+Tab follow meaningful DOM order. Avoid positive tabindex. Keep hidden or inert UI out of the sequence. Enter submits through the form when appropriate. Preserve newlines, caret movement, text selection and IME composition. |
| Buttons, links and toggles | Enter activates links. Enter or Space activates buttons. Space toggles a checkbox or switch. Ensure activation runs once. |
| Tabs and radio groups | Use one tab stop per group. Arrows move within it according to orientation. Radio selection follows the native pattern. Activate a tab on focus only if the panel appears immediately. Otherwise use Enter or Space. |
| Menus and suggestions | Up and Down move among options. Enter accepts. Escape closes the current popup. Keep the input editable in a combobox. Ordinary navigation links retain normal Tab behavior. |
| Sliders, splitters and grids | Arrows adjust the value or move between grid cells. Home and End reach bounds where the pattern supports them. Preserve editing keys inside cells. Leave a static table as a table. |

For a custom composite use roving tabindex or a supported `aria-activedescendant` pattern. Keep the active item mounted, named, visibly indicated and in view. Let Tab leave the widget. Scope key handling to the active control and consume only handled keys.

## Hand focus to the next task

Focus search or the name field when opening a dedicated search or creation dialog. For long instructions, consider a heading with tabindex="-1". For irreversible choices prefer a safe initial action. Contain page focus only in a true modal. Check that Tab cannot reach background controls. Respect access to the browser’s own controls. Escape dismisses the top eligible layer. Restore its opener or a logical successor if it disappeared.

After deleting the focused row, move to the next equivalent control, then the previous one, then the empty-state action. On failed submission focus the first invalid field or a linked error summary. Associate errors with fields. Avoid stealing focus on background updates.

## Verify without a mouse

Start at the entry point. Complete each in-scope primary task, recover from an error and go back using only keys. Repeat through nested layers and a long list. Check the visible indicator and actual active element after each change. Switch from a pointer click back to Tab. Report the first failing key, expected destination and actual result, or the exact path tested.
