# Modern Web Engineering

A portable Agent Skill for designing, building, rebuilding, refining, and auditing production web frontends. It combines a concise workflow with on-demand references, reusable project templates, and explicit quality gates.

This repository is the `modern-web-engineering` skill package. Its root contains `SKILL.md` and all supporting files.

The skill is shadcn-first for new React interfaces. It directs agents to the current official shadcn skill, CLI, component docs, registries, and theme system without bundling a copy of upstream guidance. A verified Base UI/Nova/Neutral/Geist/Lucide starter preset is included for new Next.js projects. Existing projects keep their compatible base and architecture.

## Supported agents

The skill uses the open Agent Skills layout: a folder with `SKILL.md`, optional `references/`, `assets/`, and `scripts/`. It is intended for agents that read this format, including Codex, Claude Code, Cursor, and Google Antigravity. Discovery paths and support for optional metadata differ by client. Check that client's current documentation.

| Agent | Suggested project location |
| --- | --- |
| Codex | `.agents/skills/modern-web-engineering/` |
| Antigravity | `.agents/skills/modern-web-engineering/` |
| Claude Code | `.claude/skills/modern-web-engineering/` |
| Cursor | `.cursor/skills/modern-web-engineering/` or `.agents/skills/modern-web-engineering/` |

See the current client guidance for [Codex](https://learn.chatgpt.com/docs/build-skills), [Claude Code](https://docs.anthropic.com/en/docs/claude-code/skills), [Cursor](https://cursor.com/blog/agent-best-practices), and [Antigravity](https://antigravity.google/docs/skills). These paths were checked on 2026-12-09 and may change. Availability of automatic discovery, slash invocation, or remote sessions depends on each client and its version.

## Installation

Clone or download [the repository](https://github.com/NhanAZ/modern-web-engineering), then copy its root contents into the supported location for the target agent, such as `.agents/skills/modern-web-engineering/`. Keep `SKILL.md` beside `references/`, `assets/`, `agents/`, and `scripts/`. References are local files and are not fetched from web links automatically. Restart or reload the agent if it does not discover a new skill. Use the client's own import flow when it does not support project-folder discovery.

This repository does not install external skills, packages, browser drivers, or plugins. Check the agent client's current installation guidance before using a different location or distribution method.

## Execution modes

- **CREATE:** Build a new website or web application.
- **REFINE:** Polish an existing interface while retaining its system and main layout.
- **REDESIGN:** Change information architecture and interaction design, reusing suitable existing parts.
- **REBUILD:** Replace the frontend presentation layer from a clean slate while preserving product behavior and contracts.
- **AUDIT:** Review and repair scoped UI/UX, accessibility, responsive, motion, consistency, or performance issues.

## Architecture profiles

Execution modes describe the change being made. Architecture profiles describe runtime and deployment needs; choose one from each axis. New projects default to **STATIC**, using build-time output without requiring a server, database, or authentication. Choose **HYBRID** when a static or mostly static frontend depends on required APIs or managed services. Choose **FULL-STACK** only when server-side logic, protected secrets, authorization, dynamic rendering, or persistent server writes require a runtime. Keep compatible architecture in existing projects. See [preferred-stack.md](references/preferred-stack.md) for selection and compatibility checks.

## Usage examples

Invoke `modern-web-engineering` explicitly using the host's syntax, or let the agent select it from the task description:

```text
Use modern-web-engineering in CREATE mode with the STATIC profile to build a product site for the supplied brief.
Use modern-web-engineering in CREATE mode with the HYBRID profile for a static frontend connected to the existing managed API.
Use modern-web-engineering in CREATE mode with the FULL-STACK profile for a protected, data-backed application that requires server authorization.
Use modern-web-engineering in REBUILD mode with the existing HYBRID profile to replace the frontend and preserve external service contracts.
Use modern-web-engineering in AUDIT mode to inspect the theme switcher and dropdown interactions in a browser.
```

For REBUILD, the skill requires a functional specification and a design phase isolated from legacy visual decisions. If the agent cannot create a genuinely isolated context, it records that limitation and separates the functional and design stages.

## shadcn workflow

For a new Next.js project, use the verified starter preset in `assets/shadcn-default-preset.json` and the instructions in `references/shadcn-ecosystem.md`. The preset was generated in [shadcn/create](https://ui.shadcn.com/create) and verified with `shadcn preset decode`. Pass the separate `--template next` and `--base base` options; do not restate settings already owned by the preset.

For existing projects, inspect `components.json`, actual installed component source, and the configured base before using CLI or adding components. The default preset does not authorize migrating or overwriting an existing design system.

## Repository contents

- `SKILL.md`: short router and core workflow.
- `IMPROVEMENT-REPORT.md`: evidence classifications, enforcement map, tests, and remaining limitations for this hardening pass.
- `references/`: mode, shadcn, architecture, design, accessibility, browser, and quality guidance loaded only when needed.
- `references/writing-style.md`: the canonical style for human-facing project content in English and Vietnamese.
- `assets/`: templates for `DESIGN.md`, `AGENTS.md`, `FUNCTIONAL-SPEC.md`, quality reports, and the verified shadcn preset.
- `assets/VISUAL-REQUIREMENTS.template.md`: preserve supplied screenshot/mockup acceptance invariants across plan and implementation changes.
- `assets/ui-regression.spec.ts.template`: adapt Playwright screenshot, theme-token, overflow, text-fit, touch-target, overlay, console, and request assertions to a project's routes.
- `tests/evaluation-cases.json`: behavioral evaluation cases for design, architecture profiles, shadcn implementation, rebuilds, and verification.
- `scripts/validate_skill.py`: standard-library structural validation for this skill package.
- `THIRD_PARTY_NOTICES.md`: upstream research, attribution, license notes, and review date.

## Limitations

The package defines workflows. It cannot guarantee that an agent follows them or that a client supports every Agent Skills feature. Browser automation, project dependencies, credentials, deployment access, and isolated contexts depend on the host environment. External design skills are optional and are not bundled. Evaluation cases are specifications, not evidence of benchmark performance. No with/without-skill comparison is claimed.

## Validate

Requires Python 3.10 or later and no third-party packages:

```powershell
python scripts/validate_skill.py
```

The validator checks frontmatter essentials, the entrypoint line limit, local Markdown links, required files, evaluation-case structure, and required regression coverage. It does not prove behavioral quality, browser rendering, accessibility, or external-link availability. The Playwright file is a project template. Adapt and run it inside the target application. It is not executed against the skill repository.

## License

This repository's original content is licensed under the MIT License. See [LICENSE](LICENSE). Referenced upstream projects keep their own licenses. No upstream skill source or executable code is bundled here.
