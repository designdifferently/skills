# Design Differently Skills

A quick cure for vibecoded apps and sites. The library starts with **Anti-vibecoding**, a frontend audit that flags generic design defaults, fixes the issues you choose, and helps future changes stay consistent with your brand.

## Install

Run this from your project directory and select the agent you use.

```bash
npx skills@latest add designdifferently/skills
```

To install just Anti-vibecoding, use this command.

```bash
npx skills@latest add designdifferently/skills --skill anti-vibecoding
```

For installation across projects, add `--global`. To see available skills without installing, add `--list`.

| Skill | When to use it |
| --- | --- |
| [Anti-vibecoding](skills/anti-vibecoding/SKILL.md) | Your frontend feels generic, shows scaffold defaults, or has inconsistent interactions. |

## What it does

Open your coding agent and ask it to use **Anti-vibecoding**. The [example prompt](PROMPT.md) starts with a review and a numbered list. Reply `all` or pick the fixes you want. If you already know which screens or fixes you want, include them in your request.

The agent inspects examples such as generic font and icon choices, repetitive effects, templated copy, jumpy dialogs, and hard-to-reach controls. It applies the selected fixes and reports how it checked them, with before-and-after screenshots when available.

## What you will notice

Most of the change shows up when you use the product. Dialog actions stay in reach. Tooltips appear when useful and go away when they should. Keyboard focus stays visible. Copy reads like a person wrote it.

## Your brand stays

The skill works from what you already built. It uses your logo, fonts, colors, and existing design system as evidence. If the branding itself needs a decision, the report flags it for you.

## What happens to your repo

| Area | Expected change |
| --- | --- |
| Presentation | Scoped updates to styles, tokens, shared components, or page metadata. |
| Copy | Light edits that preserve meaning and tone. |
| Interaction | Improvements to behavior such as focus, overlays, touch targets, or feedback. |
| Design rules | Approved project-specific decisions recorded in the existing guidelines or `DESIGN_RULES.md` when useful. |

If you run the skill again, it reads your existing design rules and keeps the decisions you added by hand.

## Built for

Claude Code, Codex, Cursor, and other coding agents supported by the `skills` installer. An agent with repository and browser access can run the full workflow. For an agent or hosted builder without the installer, give it the [complete skill folder](skills/anti-vibecoding) so it can also read the supporting references.

## Updates

Run `npx skills@latest update anti-vibecoding` to update a managed installation, or run the install command again. If you installed the former `design-differently` skill, switch your calls to `anti-vibecoding` and remove the old local copy when you no longer need it.

## License and resources

The public skill files and documentation are available under the [MIT License](LICENSE).

[More free resources from Design Differently](https://designdifferently.co/freebies)
