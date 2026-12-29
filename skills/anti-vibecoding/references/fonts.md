# Pick and serve type locally

Check brand guidelines, assets, tokens, production usage and history first. Keep an intentional brand face or deliberate system stack. A framework default is a candidate for comparison only if it lacks evidence and a change would help. Test one family first. Add a second only for a clear role. A logo alone does not license a font.

## Starter list

A new typeface is the owner's call. Try at most two plausible candidates on the same real content. These are starting points for comparison. Replace this list with the owner's library when available.

| Need | Candidates | What to compare |
| --- | --- | --- |
| Long shifts, similar identifiers | Atkinson Hyperlegible Next, Public Sans | I l 1, O 0, smallest labels and row density |
| Everyday forms and navigation | Figtree, Funnel Sans | Long verbs, selected tabs and friendly or neutral tone |
| One family for UI and headings | Mona Sans, Instrument Sans | Distinction between roles and available width axes |
| Articles, explainers and reports | Source Serif 4, Schibsted Grotesk | Reading rhythm, line length and dense captions |
| Short expressive headlines | Bricolage Grotesque, Wix Madefor Display | Brand fit, wrapping and clarity at smaller widths |
| Actual code | System monospace stack, Commit Mono | Distinguishable punctuation and alignment |

## Verify delivery

1. Confirm web embedding and redistribution rights for the exact release. Obtain authorized files once. Keep the copyright and license in the distribution. If unavailable, keep the brand decision open, flag the blocker and use an approved local or system fallback. Never fetch restricted assets or silently replace a chosen brand.
2. Ship WOFF2 in project assets via local font declarations, a local framework loader or a bundled dependency. Keep a single font token per role. Prefer builds that work without contacting a font provider. Distinguish a build-time fetch from a visitor request.
3. Include only required weights, styles and scripts. Check the actual files for glyphs. Polish often needs both Latin and Latin Extended. Try “Zażółć gęślą jaźń”, uppercase accents, currencies and digits. Test fallback metrics, wrapping, zoom and layout shift. Use an appropriate display strategy such as swap.
4. Remove obsolete provider links, CSS imports, preconnects and injected loaders. Test the production build with a cold cache, including lazy screens and locales. Inspect rendered fonts and network requests for stylesheets and font files. Require zero external font-provider requests. Block those hosts and confirm the intended glyphs still render locally. Report any unverified check.
