# Typeset the product

Use one family or a distinct headline face plus a workhorse for the rest. Judge x-height and apparent size, not just nominal size. Compare similar characters, punctuation, numerals and accents. Check kerning for awkward pairs, tracking for the whole run and optical sizing for a supported variable font. Limit changes to the intended role.

Keep long copy regular and start-aligned in the reading direction. Try around 45–75 characters per line for prose with comfortable leading. Test text-wrap: pretty for paragraphs and balance for short headlines. Tighten large heading line height without clipping accents. Use a bounded fluid scale such as clamp(2rem, 1rem + 5vw, 4rem) and verify zoom. Let blocks grow with the text.

## Small details with measurable effects

- Align different text sizes by baseline. For a visibly off-center short label try text-box-trim: trim-both with text-box-edge: cap alphabetic where supported. Verify accents and non-Latin scripts. Keep a working padding fallback.
- To keep tabs still, use inline-grid. Stack the label and an invisible bold copy in grid-area: 1 / 1. Hide the copy from accessibility APIs and update both from the same translation. Alternatively keep a constant weight and indicate selection separately.
- Start link underlines near text-underline-offset: .2em and check descenders. A superscript can keep line-height: 0, vertical-align: baseline, position: relative and top: -.5em. Check collisions with the previous line.
- Use locale-appropriate quotation marks and apostrophes in prose. Preserve literal code. For loud acronyms try true all-small-caps if supported. Check legibility and the brand spelling.
- Set the correct lang on the page and language changes. Try hyphens: auto for narrow prose. Avoid arbitrary breaks in names and codes. For comparable cards, reserve two title lines if useful. Clamp only when the complete title remains accessible and discoverable.
- For a long filename keep the extension in a nonshrinking span, with a shrinkable basename using min-width: 0, nowrap, hidden overflow and ellipsis. Preserve the distinguishing suffix if needed. Keep full text available for reading and copying.
- Use tabular-nums for changing figures. Align comparable numbers to the end or decimal point. Format numbers, currencies, counts, dates, time zones and plurals with locale-aware utilities. Test zero, negatives, large numbers, daylight-saving boundaries and different numeral systems.

Observe the fallback before fonts load. Measure actual faces and match size-adjust, ascent-override, descent-override and line-gap-override when needed. Use measured values per fallback. Test with fonts delayed and blocked. Check heading wraps, row height and nearby controls at both stages.
