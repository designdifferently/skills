# Search guide

`scripts/scan.sh` reads the source and prints places to look at, grouped by the IDs of [the checklist](checklist.md). It changes nothing and needs only a shell with `grep`.

```bash
bash <this skill's folder>/scripts/scan.sh src app components
```

Give it the folders with interface code. Set `MAX=50` for more hits per check. Include design tokens, global styles, message files and the page metadata.

## Without a shell

Open the shared components, global styles, layout, first screen and message files. Search them by reading for the names in the first four parts of the checklist.

## Read the hit

- One hit is not a problem and no hits are not an all-clear. The scan cannot see hierarchy, alignment, contrast, states or whether a claim is true. It finds roughly a third of the checklist.
- A tinted background can be a selected row. `animate-pulse` can be a loading skeleton. `outline-none` can sit next to a good `focus-visible` style. Glass on a photo can be the brand.
- `next/font/google` downloads at build time, so visitors do not contact Google. It is a different case from a runtime link to `fonts.googleapis.com`.
- An `<img>` can get its size from CSS. Check the rendered page.
- Text from users, legal copy, quotations and code samples are not the product's own copy.
- Look at how often a pattern repeats. The same choice on every screen can be a system or a template. Tokens, comments and brand files tell you which.
