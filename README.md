# Modern Web Engineering

Shadcn-first Agent Skill for building, refining, redesigning, rebuilding, and auditing production web interfaces, including agent-oriented readiness. It uses progressive disclosure: the agent reads `SKILL.md` first and loads focused references only when the task needs them.

## Supported agents

The package follows the [Agent Skills format](https://agentskills.io/specification). It is intended for compatible clients such as Codex, Claude Code, Cursor, and Antigravity. Discovery locations and remote-repository support vary by client; follow its current installation instructions.

| Agent | Suggested project location |
| --- | --- |
| Codex | `.agents/skills/modern-web-engineering/` |
| Antigravity | `.agents/skills/modern-web-engineering/` |
| Claude Code | `.claude/skills/modern-web-engineering/` |
| Cursor | `.cursor/skills/modern-web-engineering/` or `.agents/skills/modern-web-engineering/` |

## Install

Clone or download [this repository](https://github.com/NhanAZ/modern-web-engineering) and copy its root contents to a location supported by the target client. Keep `SKILL.md` beside `references/`, `assets/`, `agents/`, and `scripts/`. References are local files, not automatically fetched from links. Reload the client if the skill is not discovered. This repository does not install external skills, packages, browser drivers, or plugins.

## Use

Invoke the skill with the client’s syntax or describe a web task in plain language. No special keywords or prompt template are required. If only the skill name or repository link is provided, the agent should inspect the entrypoint when available and ask what you want done.

Examples:

```text
Build a small product site from this brief.
Replace the frontend while preserving routes and authentication.
Check this dialog on mobile and in both themes.
```

The skill infers one execution mode and one architecture profile independently. Modes are **CREATE**, **REFINE**, **REDESIGN**, **REBUILD**, and **AUDIT**. Profiles are **STATIC** (new-project default), **HYBRID**, and **FULL-STACK**. Public-site and agent-operated flows include task-specific agent-readiness evidence; this does not require agent APIs or protocols. See [`references/preferred-stack.md`](references/preferred-stack.md) when runtime or deployment choices matter.

For new Next.js work, the verified official shadcn/Create preset is in [`assets/shadcn-default-preset.json`](assets/shadcn-default-preset.json); [the shadcn reference](references/shadcn-ecosystem.md) explains when to use it. Existing projects retain compatible foundations unless a change is needed and authorized.

## Package map

- [`SKILL.md`](SKILL.md): activation, workflow, reference routing, evidence states, and change control.
- [`references/`](references/): task-specific execution, architecture, design, component, and quality guidance.
- [`assets/`](assets/): optional project/design/report templates and the verified preset.
- [`tests/`](tests/): behavioral evaluation cases and evaluation protocol, not benchmark results.
- [`scripts/validate_skill.py`](scripts/validate_skill.py): standard-library package checks.
- [`scripts/check_static_routes.py`](scripts/check_static_routes.py): directory-index route-to-file preflight for static exports.
- [`IMPROVEMENT-REPORT.md`](IMPROVEMENT-REPORT.md): evidence scope and known limitations for the hardening work.

## Validate

Requires Python 3.10 or later:

```powershell
python scripts/validate_skill.py
python -m unittest discover -s tests -p 'test_check_static_routes.py'
python -m unittest discover -s tests -p 'test_validate_skill.py'
```

The validators check package structure, local references, contracts, templates, evaluation cases, and static route-to-file mapping. For a built static site, use `scripts/check_static_routes.py --output out --base-path /demo --route /demo/ --route /demo/projects/` with the actual required routes. It is a file-mapping preflight, not proof of host rewrites or browser behavior. These checks do not prove an agent follows the skill, visual quality, accessibility conformance, browser rendering, external link availability, or deployment success. Behavioral evaluation must use the protocol in [`tests/evaluation-protocol.md`](tests/evaluation-protocol.md).

## Limitations

Agent discovery and available tools depend on the client. Browser automation, isolated contexts, external services, credentials, and deployment permissions depend on the environment. Specialist skills are optional. Evaluation cases specify expected behavior; they are not evidence that a benchmark passed. No with/without-skill result or token benchmark is claimed without a controlled run.

## License

Original repository content is licensed under MIT; see [`LICENSE`](LICENSE). Referenced upstream projects retain their licenses. No upstream skill source or executable installer is bundled here.
