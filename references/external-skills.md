# External Skills

The master skill works by itself. External skills are optional task-specific references, not dependencies and not a substitute for checking current official sources.

## Technical authority: official shadcn skill

The [official shadcn skill](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn) is the preferred technical companion for projects using shadcn/ui. It reads `components.json`, documents current CLI and registry workflows, and links to base-specific composition rules. If it is available, load it with only the relevant rule files. If it is absent, follow [shadcn-ecosystem.md](shadcn-ecosystem.md), use the project's shadcn CLI context/docs or official documentation, and continue without installing anything.

Do not copy or vendor the upstream skill. The `shadcn-ui/ui` repository is MIT licensed. This package links to it and does not redistribute its skill source. See [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).

The master skill controls product requirements, execution mode, art direction, accessibility, security, and evidence gates. The official shadcn source controls shadcn component APIs, composition, presets, CLI behavior, and base-specific implementation. Optional skills cannot override either source.

## Optional specialist skills

Use at most one specialist skill for the current phase. Check its source, current license, dependencies, hooks, network behavior, and compatibility before installing or executing it. Do not install it automatically.

| Skill | Use when | Boundary |
| --- | --- | --- |
| [Taste Skill](https://github.com/Leonxlnx/taste-skill) | Early art direction needs structured exploration beyond the product brief. | Use it only for direction. Review its hooks and fixed visual rules before adoption. |
| [Emil Kowalski Skills](https://github.com/emilkowalski/skills) | Motion and micro-interactions are a substantial part of the requested work. | Load only the relevant animation skill after layout and interaction states are established. |
| [Impeccable](https://github.com/pbakaus/impeccable) | A late-stage polish pass or visual language critique is requested. | Review its CLI, hooks, downloads, and telemetry behavior first. Keep its changes within scope. |
| [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | A targeted web-interface quality review is requested or needed. | Use its current source only. Retain this package's browser evidence gates if unavailable. |
| [Google Chrome modern web guidance](https://github.com/GoogleChrome/modern-web-guidance) | A task needs current platform guidance, a legacy-pattern scan, or a targeted browser/API recommendation. | Search or retrieve only relevant guides; do not install the full toolset by default or duplicate its reference knowledge here. |

When two optional skills overlap, choose the one closest to the phase and skip the other. Never load the full set just because it is installed.
