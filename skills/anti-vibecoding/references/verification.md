# Verification

Use this for the captures before a change and the check after it.

## Gather comparable evidence

- Always capture the route, UI state and screen size before and after. Follow [the workflow](workflow.md) for sizes, storage and what to show without a browser.
- Confirm layout with realistic copy and values. Test a long button label, empty or pending content, and the fallback image or font if that is what changed. Compare the same state and viewport both times.
- If an element jumps, check what changed size first. Late media, font swaps, validation messages, and a disappearing scrollbar can move nearby controls. Reserve the needed footprint and verify again with a slower load or response.
- If a transition is at issue, trigger it twice quickly and reverse it before completion. Check that the last action wins, focus is correct, and reduced motion still communicates the result. Take a short recording if still screenshots hide timing.
- Run the project's relevant checks and separate what was proved by code, by browser interaction, and by a real device. If a browser is unavailable, show the code before and after and state the remaining visual checks.

## Preserve design decisions

When the work includes durable project guidance, record the approved owner choices, the relevant tokens or shared component, and the reason or exception. Keep general taste preferences at the right project scope. If a rule is mechanically testable, a scoped check can protect it. Use the project's existing convention for where future agents will find the rules.

## Choose the next check

Route the symptom. Displaced content calls for measuring layout, while a stutter needs a frame trace. A confusing outcome needs a walkthrough. When the owner picks an open visual decision, compare two working directions in the same container with identical data and state. A temporary switcher should preserve the current step, focus and scroll. Remove test controls before shipping. Judge by the task, legibility and brand fit.

Never claim backend guarantees from a visual test. In a broad app review also check these.

- Waiting and return visits. Check skeleton geometry, reversible optimistic changes, cached data with background refresh, safe next-page prefetch and image placeholders.
- Frequent work. Check command search, shortcut hints, undo, pointer travel into menus and duplicate protection on retried purchases.
- Movement. Check view changes, sheets following input, reversals, supported predictive back and touch target size.
- Readability. Check safe areas, code autofill, changing digits, text wrapping and corner geometry.

Prefer a platform control or existing accessible component. Before adding a dependency, identify the missing behavior, compare keyboard support, maintenance, licensing and bundle cost. When a rule recurs, test the actual failure with a passing example and an intentional exception. Keep aesthetic judgments in review.
