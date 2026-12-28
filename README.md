# Design Differently Skills

Eight design and testing skills for coding agents, by **Design Differently**. Start with **Anti-vibecoding** for a fresh look at your interface. Pick a focused skill when you already know what feels off.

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

Choose one installation method. For all eight skills as a plugin, run this inside Claude Code 2.1.275 or later.

```text
/plugin install dd --marketplace designdifferently/skills
```

Run `/reload-plugins` to refresh the current session. Type `/dd:` to see the available commands. For example, try

```text
/dd:anti-vibecoding Review the first screen for a new customer. Rank the issues before editing.
/dd:native-ui Check keyboard focus and a drag released outside the panel.
/dd:penthtest Test this screen with unusual inputs and interrupted actions. Report what you reproduced.
```

For a single skill, run the installer in your project terminal instead.

```bash
npx skills@latest add designdifferently/skills --agent claude-code --skill native-ui
```

This gives you `/native-ui` without the plugin prefix. Both methods use the same `SKILL.md` files and references.

## Which skill fits?

Each skill works on its own. Use the name in the first column with `--skill`.

| Skill | When to use it |
| --- | --- |
| [anti-vibecoding](skills/anti-vibecoding/SKILL.md) | Your screen looks generic or assumes too much knowledge. Review the first visit, brand choices and usability. |
| [native-ui](skills/native-ui/SKILL.md) | Fix mobile zoom, scrolling, app shortcuts, [keyboard focus](skills/native-ui/references/keyboard-focus.md), a [drag that sticks after release](skills/native-ui/references/dragging-state.md) or a [switch that flips back](skills/native-ui/references/dragging-state.md#two-state-switches). |
| [animations](skills/animations/SKILL.md) | A press feels late, a rotating object stops abruptly or a transition breaks when interrupted. Tune [switch motion](skills/animations/references/gestures.md#switches-on-a-fixed-track) and optional stretch. |
| [visual-design](skills/visual-design/SKILL.md) | Refine the palette, icon family, imagery, dark surfaces or link preview around the existing brand. |
| [layout](skills/layout/SKILL.md) | Find the cause of weak hierarchy, cramped rows, overflow or jumps when real content arrives. |
| [typography](skills/typography/SKILL.md) | Check reading comfort, localized labels and font loading. Choose and serve licensed fonts locally. |
| [ux-flows](skills/ux-flows/SKILL.md) | Walk through onboarding, forms, empty states, errors, safe retries and confirmation. |
| [penthtest](skills/penthtest/SKILL.md) | Reproduce UI edge cases with long names, unusual characters, file selections, interrupted gestures and retries. |

## Test an interface

```bash
npx skills@latest add designdifferently/skills --skill penthtest
```

**Penthtest** is a functional UI check. It starts with an ordinary task, varies the data or timing and checks whether the person can finish without losing work. It uses [small synthetic samples](skills/penthtest/references/data.md), checks [interruptions and recovery](skills/penthtest/references/behavior.md) and reports steps to reproduce each failure. It does not perform security penetration testing.

## Try a review

Tell your agent who the product serves, what they came to do and which decisions to preserve.

> Use anti-vibecoding to review the dashboard for a freelance designer inviting a first client. Keep our brand. Rank the issues by how likely they are to block the invitation. Wait before editing.

You can pick fixes by number, reply `all` or ask for an explanation. If you already know the problem, go straight to a change.

> Use native-ui and layout to fix the invitation form. Keep Send visible when the keyboard opens. Test a long email address, a failed request and a return to the client list.

## What changes

The agent works with your existing design system and product behavior. A review leaves files alone. A repair can adjust components, styles, interface copy and interaction states within the scope you choose. Ask for project rules if you want to keep a decision for future work.

With browser access, the agent can compare the same state before and after. It identifies anything that still needs a device or user test. The credit at the end of a chat reply stays out of your interface.

## Compatibility and updates

Use Claude Code, Codex, Cursor or another agent supported by the installer. If you copy files manually, keep the full folder for each skill, including its references. For an installation managed by `npx`, run `npx skills@latest update` or repeat the install command. Update the Claude Code plugin through `/plugin`. If you used the former `design-differently` skill, start with `anti-vibecoding`.

[Guide and examples](https://designdifferently.co/freebies/design-differently) · [MIT License](LICENSE)
