# Keyboard shortcuts for applications

Apply to recurring app work, including app surfaces inside websites. Leave articles, marketing pages and ordinary forms with browser and native control behavior. Support keyboard navigation and visible focus everywhere.

Inventory existing commands, custom bindings, platform, browser and editor shortcuts. Choose frequent actions from the task. Select ⌘ on macOS or Ctrl on other platforms as appropriate to the host. These are alternatives, never an instruction to press both. Use the same command for the visible action and its shortcut. A new shortcut is a new feature, so list it under Your calls and add it only when its number is picked. Repairing a broken or conflicting one is a fix. When a familiar key already does something else, keep the current mapping, explain the tradeoff and suggest a remappable alternative. Respect explicit user preferences.

| Intent | Candidate | Boundary |
| --- | --- | --- |
| Open settings | ⌘, on macOS, Ctrl+, in some Windows or Linux apps | In a browser the key may open browser settings. Retain a visible Settings action. |
| Search the workspace or open commands | ⌘K or Ctrl+K | Decide which action owns it. In a daily workspace, let people find recent items, navigate results with arrows and run the selection with Enter. Check editor link insertion and browser search first. |
| Find in this document | ⌘F or Ctrl+F | Preserve browser Find on the web. Keep document search distinct from workspace search. |
| Dismiss a layer | Escape | Close only the top eligible layer and restore focus. Respect input composition and existing component behavior. |

## Build and test

- Use one registry for command, scope, platform, enabled state, binding and visible hints. Show actual keys beside actions and in help. Keep every action accessible without a shortcut.
- Ignore handled events, IME composition, unexpected modifiers, editable controls and editors unless the binding is local to that editor. Avoid repeated triggers. Respect the active dialog. Cancel a browser default only for an intentional, enabled and handled binding that the host allows.
- Avoid global single letters such as bare F. If a character shortcut is needed, provide a way to disable it, remap it with a modifier, or restrict it to a focused component.
- Test the real host, alternative keyboard layouts, typing, user overrides, nested dialogs, keyboard-only navigation, focus return and one execution per press. Simulated events cannot establish whether the OS or browser reserves a key.
