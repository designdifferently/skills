# Checklist

Go through every row that applies to the screens in scope. **Fix** means something fails and can be repaired without changing the design. **Call** means it works, but the owner decides. A deliberate, documented choice goes under Kept, whatever the row says.

## Color

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| V01 | Fix | Text below 4.5:1, or large text below 3:1 | Nearest darker or lighter token |
| V02 | Fix | Field border or icon below 3:1 when it is needed | Stronger token |
| V03 | Fix | State shown only by color | Text, shape or icon too |
| V04 | Fix | Red or green used as decoration | Keep them for errors and success |
| V05 | Fix | Link and plain text look the same | One consistent link style |
| V06 | Fix | Same meaning has several colors | One semantic token |
| V07 | Fix | Brand tint changes on different backgrounds | Opaque tint for each surface |
| V08 | Fix | Brand color typed by hand in several shades | One token |
| V09 | Call | Many vivid colors compete | One leads, the rest go neutral |
| V10 | Call | Muddy middle of a gradient | Interpolate in OKLCH, or use a solid |
| V11 | Call | Pure black on pure white, or the reverse | Slightly softer pair that passes contrast |

## Surfaces and depth

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| V12 | Fix | Shadow light comes from different sides | One direction |
| V13 | Fix | Border, shadow and fill all mark the same edge | One or two of them |
| V14 | Fix | Same component has different radii | One token |
| V15 | Fix | Inner corners do not follow outer corners | Subtract the gap |
| V16 | Fix | Text over an image is hard to read | Stable backdrop or another place |
| V17 | Fix | Transparent menu over moving content | Solid surface |
| V18 | Fix | Reduced transparency or forced colors break it | Solid backgrounds and visible edges |
| V19 | Call | Heavy shadow on flat content | Lighter shadow or none |
| V20 | Call | Frame around every group | Space first, frames for real boundaries |

## Dark mode

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| V21 | Fix | Black logo or icon disappears | Version for dark backgrounds |
| V22 | Fix | Raised surface is darker than the page | Lighter surface for higher layers |
| V23 | Fix | White image box glows | Cutout, or a neutral frame |
| V24 | Fix | Shadows carry depth nobody can see | Surface lightness or a border |
| V25 | Fix | Native controls stay light | color-scheme |
| V26 | Fix | Browser bar in the wrong color | theme-color for each theme |
| V27 | Call | Brand color glares on dark | Calmer tone for dark, approved by the owner |

## Icons

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| V28 | Fix | Icons from several families | One family |
| V29 | Fix | Stroke gets thinner or thicker with size | Same apparent weight |
| V30 | Fix | Play or arrow looks off-center | Center by visible mass |
| V31 | Fix | Overlapping transparent strokes get dark spots | Opacity on the group |
| V32 | Fix | Same icon means two things | One icon, one meaning |
| V33 | Fix | Unfamiliar icon without words | Visible label |
| V34 | Fix | Service logo redrawn or recolored | Official asset |
| V35 | Fix | Decorative icon read aloud | aria-hidden |

## Images and identity

| ID | Kind | Look for | Repair |
| --- | --- | --- | --- |
| V36 | Fix | Blurry image on a sharp screen | Source with enough pixels |
| V37 | Fix | Large image slows the first view | Right size, modern format, no lazy loading there |
| V38 | Fix | Face or product cropped badly on a phone | object-position or another crop |
| V39 | Fix | Alt text missing or repeats the caption | Useful text, or empty for decoration |
| V40 | Fix | Different crops or light in one row | One treatment |
| V41 | Fix | Screenshot with test data or private data | Safe, realistic data |
| V42 | Fix | Favicon unreadable at 16 px | Simpler approved mark |
| V43 | Fix | Shared link shows no image, or a cut one | Absolute 1200 × 630 image with safe margins |
| V44 | Fix | Logo stretched or too close to other elements | Original proportions and clear space |
| V45 | Call | Stock or generated image that fits any product | Real product detail |

Do not show IDs in the proposal. Use the running numbers there.
