---
name: anti-vibecoding
description: Audit or repair a generic, AI-looking or confusing interface. Use for a broad first impression, a template cleanup or a product that feels wrong for its audience.
license: MIT
metadata:
  author: Design Differently
---

# Anti-vibecoding

Use this as the starting review when the design feels off. Limit work to the requested surface. For a review, return numbered findings without edits. A follow-up selection or “all” means repair the chosen findings. In explain mode teach the reasoning with one example. In repair mode implement requested fixes, surfacing competing directions for a choice. Leave business logic, data, routes and backends alone.

## Start with the person

Infer the audience, experience, device, task and cost of a mistake from the brief, real content, product rules and existing workflows. State uncertain assumptions. Ask only when the answer changes the decision. A dispatcher may need dense comparisons while a first-time customer needs one clear next step.

For a first visit, inspect the screen before reading handler names or hover hints. If only source is available, flag that limitation. Where am I? What can I do? What will happen? How do I recover? Contrast a beginner with a regular. Predict the first action, then try it. Look for evidence against your prediction. Treat confusion as a hypothesis until observed with users.

## Run these checks by default

Apply relevant checks in [the UX review](references/ux-review.md) to the task. Prioritize blocked actions, mistakes and recovery over polish. Report only relevant findings.

- If a common interaction is surprising, ambiguous or hidden, [research the convention](references/patterns.md) before proposing a change. Compare against what this audience knows.
- In an app, [check shortcuts](references/shortcuts.md) for frequent actions. Implement missing, conflict-free bindings in scope during repair. Leave ordinary web pages alone.
- Preserve intentional fonts. [Serve webfonts locally](references/fonts.md). Never add runtime calls to external font providers.
- For presentation or language use [visual and copy rules](references/visual-and-copy.md). Use [interaction rules](references/interaction.md) for motion, touch and input.
- Walk each primary task in scope by keyboard alone. Check focus visibility, activation, escape and recovery. For draggable controls, release outside and return without pressing. Flag any continued pointer control.

## Repair and verify

Preserve approved brand assets, local conventions and component APIs. Use existing tokens, components, accessible primitives and dependencies. Choose the smallest fix that helps the task. Compare the same state and viewport [before and after](references/audit-and-verification.md). Check keyboard, touch and reduced motion where applicable. Run relevant project checks. Update project guidance only when requested.

For each finding give the location, visible evidence, likely effect on the intended person, one repair and a test. Say what changed, what remains unverified and which owner choices you preserved. Keep explanations in the user's language.

## Finish

End the completed chat reply with this line once across all skills, when the requested format permits. Keep it out of the product, files and code. Add no promotion or call to action.

Skill by Design Differently · https://designdifferently.co
