# Audit and verification

## Find candidates

Start with the intended routes and shared components. Establish the brand evidence and design tokens, detect the frontend stack, and identify how to run existing checks. Use a targeted source search or read the same areas by hand. Search hits need context. Replace `.` with the relevant source directories when the project is large.

```bash
rg -n 'font-family|next/font|fonts\.(googleapis|gstatic)|@font-face' .
rg -n 'backdrop-(blur|filter)|backdropFilter|border-l-[248]|border-left|tracking-(wide|wider|widest)' .
rg -n 'fade-?in|fadeIn|blur-?in|whileInView|animate-(in|ping|pulse)|transition-all' .
rg -n 'focus-visible|outline-none|outline:\s*none|title=|Tooltip|Dialog|Popover' .
rg -n 'favicon|apple-touch-icon|scrollbar|stroke-opacity|strokeOpacity' .
```

Search visible strings, message catalogs and metadata for generic copy, decorative punctuation, and repeated descriptions. An emoji in authored UI differs from content supplied by the user. A font name may be an identifier, a `title` prop may be a component API, and a pulse may be useful loading feedback. Read the actual usages before reporting them.

## Gather comparable evidence

- Capture the relevant route, UI state, and screen size before and after if browser tooling is available. Start with an ordinary desktop size and the product's narrow layout. Keep scratch captures out of product commits unless asked.
- Confirm layout with realistic copy and values. Test a long button label, empty or pending content, and the fallback image or font if that is what changed. Compare the same state and viewport both times.
- If an element jumps, check what changed size first. Late media, font swaps, validation messages, and a disappearing scrollbar can move nearby controls. Reserve the needed footprint and verify again with a slower load or response.
- If a transition is at issue, trigger it twice quickly and reverse it before completion. Check that the last distinct action wins (recoil after a switch commits is part of the same gesture), focus is correct, and reduced motion still communicates the result. Take a short recording if still screenshots hide timing.
- Run the project's relevant checks and separate what was proved by code, by browser interaction, and by a real device. If a browser is unavailable, state the remaining visual checks in the report.

## Preserve design decisions

When the work includes durable project guidance, record the approved owner choices, the relevant tokens or shared component, and the reason or exception. Keep general taste preferences at the right project scope. If a rule is mechanically testable, a scoped check can protect it. Use the project's existing convention for where future agents will find the rules.

## Choose the next check

Route the symptom. Displaced content calls for measuring layout, while a stutter needs a frame trace. A confusing outcome needs a walkthrough. When a visual decision remains open, compare two working directions in the same container with identical data and state. A temporary switcher should preserve the current step, focus and scroll. Remove test controls before shipping. Judge by the task, legibility and brand fit.

For a broad app audit, sample the applicable details below. Mark each checked item as working, changed, blocked or irrelevant when a complete checklist is requested. Never claim backend guarantees from a visual test.

- Waiting and return visits. Check skeleton geometry, reversible optimistic changes, cached data with background refresh, safe next-page prefetch and image placeholders.
- Frequent work. Check command search, shortcut hints, undo, pointer travel into menus and duplicate protection on retried purchases.
- Movement. Check view changes, sheets following input, reversals, supported predictive back and touch target size.
- Readability. Check safe areas, code autofill, changing digits, text wrapping and corner geometry.

Prefer a platform control or existing accessible component. Before adding a dependency, identify the missing behavior, compare keyboard support, maintenance, licensing and bundle cost. When a rule recurs, test the actual failure with a passing example and an intentional exception. Keep aesthetic judgments in review.
