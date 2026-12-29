# Design Differently Skills

Seven design skills for coding agents, by **Design Differently**. They find the typical signs of a vibecoded interface and more than 300 small UI and UX details that are easy to miss. Your design stays yours.

Every skill works in the same order. It proposes a numbered list, waits for your pick, changes only that and shows before and after.

## Install

Run this in your project folder. Choose the skills you want and the agent you use.

```bash
npx skills@latest add designdifferently/skills
```

For just the starting review, install Anti-vibecoding.

```bash
npx skills@latest add designdifferently/skills --skill anti-vibecoding
```

To install the whole set for Codex in this project, run

```bash
npx skills@latest add designdifferently/skills --skill '*' --agent codex --yes
```

Add `--global` for access across projects. Use `--list` with the first command to see the available skills without installing.

### Claude Code

Choose one installation method. For all seven skills as a plugin, run this inside Claude Code 2.1.275 or later.

```text
/plugin install dd --marketplace designdifferently/skills
```

Run `/reload-plugins` to refresh the current session. Type `/dd:` to see the available commands. For example, try

```text
/dd:anti-vibecoding Check the first screen for a new customer.
/dd:native-ui Check keyboard focus and a drag released outside the panel.
```

For a single skill, run the installer in your project terminal instead.

```bash
npx skills@latest add designdifferently/skills --agent claude-code --skill native-ui
```

This gives you `/native-ui` without the plugin prefix. Both methods use the same `SKILL.md` files and references.

## Run one skill, a few or the whole set

The seven skills stay separate. You decide how many run.

**One skill**, when you know what feels off. It stays in its own area and does not start the others.

```text
/ui-layout Check the invoice table.
```

**A few skills**, when you name them.

```text
Use ux-flows and native-ui on the sign-up form.
```

**The whole set**, for a full review before a launch or after a long session with AI. Install all seven first.

```text
Run all Design Differently skills on the dashboard.
```

You still get one list, one question and one before and after. The skills run in this order: anti-vibecoding, ux-flows, ui-layout, ui-typography, ui-visuals, native-ui, ui-animations. A full review takes longer and uses more tokens, so name the screens you care about.

With the Claude Code plugin the commands start with `/dd:`, for example `/dd:ui-layout`. In Codex use `$ui-layout`.

| Skill | When to use it |
| --- | --- |
| [anti-vibecoding](skills/anti-vibecoding/SKILL.md) | Your screen looks like every other AI-made screen. Finds unchosen defaults, unfinished parts and missed details. |
| [ux-flows](skills/ux-flows/SKILL.md) | People get stuck. Walks through the first visit, forms, empty states, errors and the way back. |
| [ui-layout](skills/ui-layout/SKILL.md) | Things jump, overflow or compete. Tests the screen with real content. |
| [ui-typography](skills/ui-typography/SKILL.md) | Text is hard to read or the font is a default. Checks reading, numbers, languages and font files. |
| [ui-visuals](skills/ui-visuals/SKILL.md) | Colors, icons and images do not match. Also checks dark mode and the link preview. |
| [native-ui](skills/native-ui/SKILL.md) | It feels wrong on a phone or by keyboard. Also fixes a [drag that sticks after release](skills/native-ui/references/dragging-state.md). |
| [ui-animations](skills/ui-animations/SKILL.md) | Motion feels late, breaks when interrupted or gets in the way. |

## What happens in a run

1. **Before.** The agent captures the screens while nothing has changed.
2. **The list.** You get two kinds of items. *Fixes* are things that fail, such as cut text or a link to nowhere. *Your calls* are matters of taste, such as a gradient or a typeface. Each item says why it matters.
3. **Your pick.** Reply `all` for every fix, or give numbers. Your calls change only when you pick their number. `Explain 4` tells you more. Nothing is edited before you answer, even if you asked for a fix.
4. **After.** The agent changes what you picked and shows each screen before and after. Without a browser it shows the old and the new code and says that nobody has seen the screen yet.

Deliberate choices stay. Tell the agent about them, or keep them in a brand file it can read. At the end it offers to save your decisions in the project, so the next AI edit does not bring the defaults back.

If you already know the reasons, ask for the list only.

## Compatibility and updates

Use Claude Code, Codex, Cursor or another agent supported by the installer. If you copy files manually, keep the full folder for each skill, including its references. For an installation managed by `npx`, run `npx skills@latest update` or repeat the install command. Update the Claude Code plugin through `/plugin`. If you used the former `design-differently` skill, remove it and start with `anti-vibecoding`.

Version 2 renamed four skills, so they do not clash with other skills in your project. Install the new ones and delete the old folders.

| Before | Now |
| --- | --- |
| `animations` | `ui-animations` |
| `layout` | `ui-layout` |
| `typography` | `ui-typography` |
| `visual-design` | `ui-visuals` |

Working on the skills? Run `node tests/check.mjs`. [The test pages](tests/README.md) show what an agent finds and what it should leave alone.

[Guide and examples](https://designdifferently.co/freebies/design-differently) · [MIT License](LICENSE)
