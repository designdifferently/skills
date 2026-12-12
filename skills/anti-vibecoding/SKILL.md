---
name: anti-vibecoding
description: Audit and improve a frontend that feels AI-generated or copied from a starter kit. Use for design cleanup, generic visuals or copy, excessive motion, and inconsistent controls. Preserve the product’s identity and behavior.
license: MIT
---

# Anti-vibecoding

Find choices that make the interface feel interchangeable, then improve them using the product's own identity, design system, and interaction patterns. Work on presentation, visible copy, and UI interaction within the requested surface. Keep business behavior, data, routes, and backends outside the audit.

## Choose the scope

- **Review:** Inspect the requested screens and return numbered findings. Each gives the component or route, the concrete symptom, the smallest change that would help, and how to verify it. Use file locations when available.
- **Repair:** Apply changes already requested or selected by the user. For an open-ended cleanup with competing design directions, present the findings first so the user can choose. Keep owner decisions, such as a new logo or a different product voice, separate.

Find the intended audience, brand assets, fonts, color tokens, shared components, and any project design rules. Check a representative screen in context before treating a familiar font, effect, or component style as a scaffold default. An explicit brand decision, a useful interaction cue, or a legitimate native control can be the right choice.

## Read the rules for the findings you have

- Reading, brand, color, layout, and copy → [Visual and copy rules](references/visual-and-copy.md).
- Motion, focus, overlays, tooltips, and mobile input → [Interaction rules](references/interaction.md).
- Code searches, before-and-after evidence, and regression checks → [Audit and verification](references/audit-and-verification.md).

Use searches to find candidates and confirm them in the source or rendered UI. Prefer a few changes with a visible benefit. Keep an effect with a job, even when it uses a common implementation. If an effect adds delay or conceals content, fix its underlying cause and update any initial hidden styles, timers, or focus handlers that depended on it.

## Make the smallest effective repair

Use the project's shared components and tokens before editing individual screens. Keep the existing component API and native semantics where they serve callers. Use the existing fonts, assets, and dependencies when they fit. When a font change is needed, check web redistribution terms before bundling the files and keep the license notice.

Verify each approved change in the same route, state, and viewport as before. Run relevant project checks. For interaction changes, exercise focus, rapid input, touch or reduced motion where applicable. When you cannot run the interface, identify what you verified in source and what still needs visual confirmation.

After a broader cleanup, record durable, approved decisions in the project's design rules. Reuse an existing design-rules file, or use `DESIGN_RULES.md` and reference it from the applicable agent instructions. Specify the actual tokens, fonts, components, and exceptions. Preserve the owner's rules and record new corrections at the project level.

## Report

Group the result by area. For each applied change give the location, what changed and how it was verified. Show useful before-and-after pairs when available. List unresolved findings, owner decisions and any checks you could not run. Mention the design rules file when you updated it.
