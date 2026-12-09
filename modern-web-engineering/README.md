# Modern Web Engineering

A portable Agent Skill for designing, building, rebuilding, refining, and auditing production web frontends. It combines a concise workflow with on-demand references, reusable project templates, and explicit quality gates.

## Supported agents

The skill uses the open Agent Skills layout: a folder with `SKILL.md`, optional `references/`, `assets/`, and `scripts/`. It is intended for agents that read this format, including Codex, Claude Code, Cursor, and Google Antigravity. Discovery paths and support for optional metadata differ by client; check that client’s current documentation.

| Agent | Suggested project location |
| --- | --- |
| Codex | `.agents/skills/modern-web-engineering/` |
| Antigravity | `.agents/skills/modern-web-engineering/` |
| Claude Code | `.claude/skills/modern-web-engineering/` |
| Cursor | `.cursor/skills/modern-web-engineering/` or `.agents/skills/modern-web-engineering/` |

See the current client guidance for [Codex](https://learn.chatgpt.com/docs/build-skills), [Claude Code](https://docs.anthropic.com/en/docs/claude-code/skills), [Cursor](https://cursor.com/blog/agent-best-practices), and [Antigravity](https://antigravity.google/docs/skills). These paths were checked on 2026-12-09 and may change. Availability of automatic discovery, slash invocation, or remote sessions depends on each client and its version.

## Installation

Copy this whole folder into the supported location for the target agent. Keep the nested `references/` and `assets/` folders beside `SKILL.md`; references are local files and are not fetched from web links automatically. Restart or reload the agent if it does not discover a new skill. Use the client’s own import flow when it does not support project-folder discovery.

This repository does not install external skills, packages, browser drivers, or plugins. Check the agent client’s current installation guidance before using a different location or distribution method.

## Execution modes

- **CREATE:** Build a new website or web application.
- **REFINE:** Polish an existing interface while retaining its system and main layout.
- **REDESIGN:** Change information architecture and interaction design, reusing suitable existing parts.
- **REBUILD:** Replace the frontend presentation layer from a clean slate while preserving product behavior and contracts.
- **AUDIT:** Review and repair scoped UI/UX, accessibility, responsive, motion, consistency, or performance issues.

## Usage examples

Invoke `modern-web-engineering` explicitly using the host’s syntax, or let the agent select it from the task description:

```text
Use modern-web-engineering in CREATE mode to build a product site for the supplied brief.
Use modern-web-engineering in REBUILD mode to replace the entire frontend and preserve existing behavior.
Use modern-web-engineering in AUDIT mode to inspect the theme switcher and dropdown interactions in a browser.
```

For REBUILD, the skill requires a functional specification and a design phase isolated from legacy visual decisions. If the agent cannot create a genuinely isolated context, it records that limitation and separates the functional and design stages.

## Repository contents

- `SKILL.md` — short router and core workflow.
- `references/` — mode, architecture, design, accessibility, browser, and quality guidance loaded only when needed.
- `assets/` — templates for `DESIGN.md`, `AGENTS.md`, `FUNCTIONAL-SPEC.md`, and quality reports.
- `tests/evaluation-cases.json` — ten behavioral evaluation cases and pass criteria.
- `scripts/validate_skill.py` — standard-library structural validation for this skill package.
- `THIRD_PARTY_NOTICES.md` — upstream research, attribution, license notes, and review date.

## Limitations

The package defines workflows; it cannot guarantee that an agent follows them or that a client supports every Agent Skills feature. Browser automation, project dependencies, credentials, deployment access, and isolated contexts depend on the host environment. External design skills are optional and are not bundled. Evaluation cases are specifications, not evidence of benchmark performance; no with/without-skill comparison is claimed.

## Validate

Requires Python 3.10 or later and no third-party packages:

```powershell
python scripts/validate_skill.py
```

The validator checks frontmatter essentials, the entrypoint line limit, local Markdown links, required files, and evaluation-case structure. It does not prove behavioral quality, browser rendering, accessibility, or external-link availability.

## License

This repository’s original content is licensed under the MIT License. See [LICENSE](LICENSE). Referenced upstream projects keep their own licenses; no upstream skill source or executable code is bundled here.
