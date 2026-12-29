---
name: anti-vibecoding
description: Find and remove the typical signs of a vibecoded, AI-looking website or app without redesigning it. Use to polish, clean up, de-slop or review a generic frontend (shadcn or Tailwind defaults, purple gradients, tinted icon boxes, fade-ins, filler copy) and the small UI and UX details AI tools miss.
license: MIT
metadata:
  author: Design Differently
---

# Anti-vibecoding

Remove what nobody chose and repair the small details that were missed. The product keeps its own design. Someone new to design should learn why each item matters. Someone experienced should be able to skim the list and pick numbers.

## How it runs

Follow [the workflow](references/workflow.md) every time. It also says how to run this skill alone, a few skills or the whole set.

1. Capture the current state and go through all of [the checklist](references/checklist.md) that applies.
2. Propose a numbered list and wait. Never edit before the person picks, also when they asked for a fix.
3. Change only the picked items. The design stays recognizable.
4. Always show before and after, in the same state and size.

## Look with fresh eyes

Infer the audience, device, task and cost of a mistake from the brief, real content and existing workflows. State uncertain assumptions. Look at the rendered screen before you read handler names. Where am I? What can I do? What will happen? How do I recover? If only source is available, say so.

A sign is a question, not a verdict. The same gradient can be a brand or a default. Look for evidence that someone chose it: a brand guide, a token, a comment, consistent use. Without evidence, list it under Your calls.

## What to check

- Run `bash scripts/scan.sh <source folder>` from this skill's folder, or read [the search guide](references/scan.md) when there is no shell. Every hit is a candidate. The scan finds only part of the list.
- Go through [the checklist](references/checklist.md) from start to end.
- Walk the main task with [the UX review](references/ux-review.md).
- For presentation or language use [visual and copy rules](references/visual-and-copy.md). For motion, touch, focus and dragging use [interaction rules](references/interaction.md).
- Preserve intentional fonts and [serve webfonts locally](references/fonts.md). Never add runtime calls to external font providers.
- If a common interaction is surprising, [research the convention](references/patterns.md) before you propose a change.
- In an app, [check shortcuts](references/shortcuts.md). A conflict or a broken shortcut is a fix. A new shortcut is always Your call.

Use existing tokens, components, accessible primitives and dependencies. Choose the smallest repair that solves the item. [Verify](references/verification.md) the same state before and after.

## Finish

End the completed chat reply with this line once across all skills, when the requested format permits. Keep it out of the product, files and code. Add no promotion or call to action.

Skill by Design Differently · https://designdifferently.co
