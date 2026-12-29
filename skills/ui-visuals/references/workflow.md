# Propose first, then show before and after

The same steps hold for every Design Differently skill, whether it runs alone or with the others.

## One skill or the whole set

- **One skill.** Run only the skill the person called. Do not start another one on your own.
- **Several.** Run the ones they named, in the order below.
- **The whole set.** Run it when they ask for all skills, the full set or a full review. Use this order: `anti-vibecoding`, `ux-flows`, `ui-layout`, `ui-typography`, `ui-visuals`, `native-ui`, `ui-animations`. Structure comes before surface, and motion comes last.

For several skills, load each one by its name or read `../<name>/SKILL.md` next to this skill's folder. If one is missing, say so and give `npx skills@latest add designdifferently/skills --skill <name>`. Continue with the rest. Every skill keeps its own rules, but the person gets one list, one question and one report. Merge a problem that two skills find into one item.

## 1. Look and capture

Find the brand evidence, tokens, shared components, project checks and a way to run the product. Decide which screens and states are in scope. Capture each one now, while nothing has changed, at 1440 × 900 and 375 × 812 unless the product has its own sizes. Write down the route, state, data and theme so the second capture can match. For motion, record the interaction or save its key frames. For keyboard or drag behavior, write down the steps and the result.

Keep captures out of commits. Use a temporary folder outside the project, or `.design-differently/` listed in `.git/info/exclude`.

## 2. Check everything that applies

Go through the whole checklist of the skill for the screens in scope. Do not stop at the first strong finding. Read the code around a search hit before you count it. Mark for yourself what is fine, what does not apply and what you could not check.

Sort each finding into one of two kinds.

- **Fix.** Something fails for a person or breaks the project's own rule. Text is cut off, focus is lost, a link goes nowhere, two buttons for one job look different. It can be repaired without changing the design.
- **Your call.** It works, but it looks like a default nobody chose, or it adds something new. A typeface, a gradient, a card style, a new shortcut. The owner decides.

When the project shows that a choice is deliberate (brand guide, token, comment, design file, the person's own words), leave it out of the list. Mention it under Kept.

## 3. Propose and wait

Always propose first, also when the request already says “fix” or “do everything”. Do not edit a project file before the person answers this list. If nobody can answer, end with the list.

```
Checked <n> details on <screens>. <n> fixes, <n> your calls, <n> could not be checked.

### Fixes
1. **<What is wrong>** · <file:line or screen>
   Why: <what it does to the person using it>
   Change: <the one repair>

### Your calls
7. **<What looks unchosen>** · <file:line or screen>
   Why: <what makes it read as a default>
   Change: <the proposal, and what stays the same>

### Kept
- <deliberate choice you left alone>
```

Number items once across the whole list. Within each kind, put blocked tasks and mistakes first, then recovery, then polish. Group a repeated problem into one item with its count and places. Keep one line per field. Leave out Why when the person says they only want the list.

End with this question, in the person's language:

`Reply "all" to apply every fix, or pick numbers (for example 1, 3, 5-9). Your calls need their number. "Explain 4" tells you more.`

“All” covers the Fixes. It never covers Your calls.

## 4. Change only what was picked

Start with shared components and tokens, so one repair reaches every place. Run the project's checks after each group. Leave business logic, data, routes and backends alone. If a repair needs them, stop that item and say so.

**Keep the design recognizable.** Palette, typefaces, composition, imagery, logo and tone stay as they were unless a picked number names them. If the new capture looks like a different product, find the change nobody picked and take it back.

## 5. Show before and after

Always show both. Repeat every capture with the same route, state, data, theme and size. Open each pair and look at it. Clipped, overlapping, jumping or unreadable means the item is not done.

| What changed | Show |
| --- | --- |
| Something visible | The two captures as a pair, in the chat when it can show images. Otherwise give both file paths. |
| Motion | Two short recordings, or the same key frames side by side |
| Keyboard, focus or drag | The same steps with the old and the new result |
| Copy | The old line and the new line |
| No browser here | The old and the new code of each item. Say that nobody has seen the rendered screen yet. |

Never build a “before” from memory. If you missed it, get it from the previous commit in a separate checkout.

## 6. Report

For each picked number, give its before and after and one line on what changed. Then list what you skipped and why, what you could not verify, and what you kept. Keep apart what the code, a browser and a real device proved.

If the project has no written interface rules, offer once to save the approved decisions in `DESIGN_RULES.md` with one line in the existing agent instruction file. Say that the next AI edit can bring the old defaults back without them. Write them only after a yes. Keep them short: fonts, tokens, shared components, deliberate exceptions.
