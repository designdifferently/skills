# Visual and copy rules

Use this reference when the rendered interface looks generic, hard to read, or inconsistent with the brand. Bring forward findings that affect the requested UI and have evidence in the project.

## Does the design belong to this product?

Start with real content from the task. Before a broad redesign, sketch one direction using the existing palette, type roles, alignment and the detail that best explains this product. Swap in another product’s name. If the result still fits equally well, look for more specific content. In a workshop catalog that could be a close-up of the joint. In a dispatch queue it might be an overdue job beside its deadline.

Keep expressive choices when they help. Use numbering for sequences, emphasis for meaning and motion to explain a change. Check the rendered result against the brief. If a repair seems to have no effect, inspect computed styles and conflicting selectors.

## Typography and identity

- Find the brand wordmark and defined fonts. A text wordmark can set the heading family, or its font can stay local to the mark. An outlined SVG has no live font to inherit. Keep supplied brand assets. If the logo is a stock icon plus a name, identify the branding opportunity for the owner.
- Treat common scaffold choices such as Inter, Geist, Roboto, Poppins, Playfair Display, or JetBrains Mono as clues. Keep them when they have an intentional role. If replacing a default, choose for the product and reader, test the actual text and scripts, and keep a small type system. One or two families often suffice. Use the system mono stack for code where appropriate.
- Set a few type roles and weights through shared styles. Try tighter leading and balanced wrapping for short headings, comfortable line height and measure for longer text, and tabular digits where values change or line up. Check that long labels, diacritics, and large text still fit.
- Follow [local font delivery](fonts.md) whenever the UI uses webfonts. Test with actual copy and a cold cache.
- Use the actual logo or wordmark to guide the main color. If the project has no approved mark, start from the existing primary action. Keep other accents subordinate and reserve semantic colors for their states. Preserve existing brand decisions.

## Copy

Edit only the text that benefits from a change. Keep claims, facts, names, quotations, localization, and intended tone. A dash, quotation mark, or emoji by itself is insufficient evidence.

| Look for | Repair |
|---|---|
| A rhetorical setup before the actual claim | State what the product does in plain language. |
| Decorative punctuation connecting unrelated selling points | Group genuinely separate claims, or keep the one that matters. |
| Quotation marks used as decorative emphasis | Remove those marks from the product's own copy and preserve real quotations. |
| A setting's helper text repeats its label | Remove the repetition, or state the behavior or consequence. |
| Generic headings and actions | Name the subject or outcome. Preserve the product's chosen voice. |
| Stock emoji used as a control icon | Use the project icon set and retain an accessible name. |

Inspect metadata, localization strings, alt text and on-screen copy in context. Keep literal values, user-generated content, legal copy, and purposeful brand punctuation.

## Visual hierarchy and surfaces

- Remove an eyebrow when it merely repeats the heading. Fold useful context into a heading or body text when that reads better. Keep functional labels such as the active account or current step.
- In a landing hero, make the product, audience, and next action legible before adding decorative elements. Keep a strong existing visual. Declutter stock gradient effects and repeated features when they compete with the main message.
- Review repeated tinted icon boxes, colored left stripes on callouts, and frosted surfaces on dense content. A standalone icon, a quiet neutral frame, or an even border may work better. Keep a semantic callout distinct without making color carry its meaning alone.
- Use solid surfaces where changing content behind a header, menu, or panel hurts legibility. Deliberate translucency on small accents and dimmed or blurred modal backdrops can serve different purposes. Check contrast against the actual background, including both themes and scroll states.
- When a brand tint changes on different backgrounds, consider a stable opaque tonal token, for example `color-mix(in oklch, var(--primary) 12%, var(--surface))`. The amount is illustrative. Check WCAG contrast for text and control boundaries as applicable. A neutral alpha border can still be useful when the edge reads clearly.
- For overlapping SVG strokes that should look even, use an opaque stroke or composite opacity on the group. Match the icon's apparent weight and spacing to the label. Use the existing icon set.

## Components and media

- Reuse shared components and tokens for equivalent jobs. Consolidate accidental duplicates when the affected callers can keep their behavior, state variants, and accessible names. Keep intentionally different controls distinct.
- Style native controls to fit the design when they look disconnected. Preserve their native operation and keyboard support. Style scrollbars when needed and keep a visible, usable thumb.
- Give images intrinsic dimensions or an aspect ratio. Keep decorative imagery from starting an accidental drag and preserve content images that people need to select, save, or drag. Lazy-load below-fold media when it fits the loading strategy.
- Look at the actual favicon and page title. Replace a framework placeholder with an approved asset or a simple derivation of the approved mark. Give inner pages a useful title that identifies the destination. If the identity itself needs design work, leave the decision with the owner.
