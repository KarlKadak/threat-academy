---
name: agent-setup
description: How to improve this repository's git-tracked agent configuration. Covers when to write a new skill versus extending AGENTS.md, a feature doc under docs/, a path-scoped rule, a hook or a permission entry, the SKILL.md format and description style, how Claude Code loads each file (eager or lazy), and how to verify a change. Use after learning something non-obvious about the repo, when a task was harder than it should have been, when the user asks to change AGENTS.md, skills, rules, hooks or settings, or before finishing any task where a skill would have helped.
---

# Agent setup

## Where knowledge goes

| Kind of knowledge                                           | Put it in                                                    |
| ----------------------------------------------------------- | ------------------------------------------------------------ |
| A workflow, convention or gotcha needed only for some tasks | a skill under `.claude/skills/<name>/`                       |
| Rules and invariants of one feature area                    | `docs/<AREA>.md`, listed in `AGENTS.md`                      |
| A rule tied to specific files or directories                | `.claude/rules/<name>.md` with `paths:`                      |
| Something that must happen on every edit, without judgement | a hook in `.claude/hooks/`, wired in `.claude/settings.json` |
| A safe command that keeps asking for approval               | `permissions.allow` in `.claude/settings.json`               |
| A fact every single task needs                              | `AGENTS.md`, one or two lines                                |

Default to a skill. Add to `AGENTS.md` only when omitting the line would cause mistakes on most
tasks. It is loaded on every session and should stay under about 100 lines.

Good triggers for a new skill: a task needed three or more files to be read before the pattern was
clear, a command sequence took several attempts, a domain rule surprised you, the user corrected an
assumption, or a feature area has neither a skill nor a doc yet. The server code (`src/cmd`,
`src/db`, `src/actions`) and the games (`src/gameAssets`) have neither so far.

## Writing a skill

- `.claude/skills/<kebab-name>/SKILL.md`, frontmatter on line 1 with `name` and `description`.
- The description is the only thing in context until the skill is used, so it decides whether the
  skill loads. State what it covers, name the concrete files, models and commands a task would
  mention, then say "Use when ..." with the situations. Two to four sentences.
- The body is read only when needed: keep it under about 80 lines, lead with the checklist or the
  rules, point at files by path instead of copying code, and verify every path and identifier
  exists before writing it. Stale references are worse than none.
- Supporting material goes next to `SKILL.md` and is linked with a relative link.
- Update the "Where the rest lives" list in `AGENTS.md` when adding a skill.

## Loading behaviour

- Root `AGENTS.md` is read at launch, but only while no project `CLAUDE.md` exists in the
  repository root or a parent. Never create one.
- Skills: the description is always in context, the body loads on use.
- `.claude/rules/*.md` with `paths:` load when a matching file is read or edited. A rule without
  `paths:` loads at launch. Folders with brackets or parentheses in the name are written with a
  wildcard in rule paths (`src/app/*/scenarios/**` for `src/app/[locale]/scenarios/`), because
  those characters are glob syntax.
- `docs/*.md` are never loaded on their own. A table in `AGENTS.md` and the matching rule are what
  send an agent there. A new feature doc gets both.
- `.claude/settings.json` is shared and tracked. `.claude/settings.local.json` is personal and
  git-ignored.
- `.claude/hooks/format.sh` runs Prettier on each edited file, but only when Prettier is installed
  in `node_modules`. It is not a dependency of the project yet, so until it is added the hook does
  nothing.

## Verifying

Run a throwaway session from the repository root and ask what is in context, for example:

```bash
claude -p --model sonnet "Do not use tools. List the project skills available to you."
```

For a path-scoped rule, allow `Read`, have the session read a matching file first and ask again.

Mention every configuration change in the final report so it is reviewed with the code.
