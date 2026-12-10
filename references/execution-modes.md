# Execution Modes

Select one primary mode from the user's stated outcome. If work spans modes, state the primary mode and the bounded secondary work.

Execution mode and architecture profile are independent choices: mode defines the change scope; profile defines runtime and deployment needs. Select one of each. For example, a new static site is CREATE + STATIC, while a frontend replacement that retains external services may be REBUILD + HYBRID. New projects default to STATIC; preserve a compatible existing architecture. See [preferred-stack.md](preferred-stack.md).

| Mode | Intent | Preserve | Required output |
| --- | --- | --- | --- |
| CREATE | Build a new website or web app. | Supplied product requirements, brand facts, and constraints. | Working implementation, project design system, and verified quality report. |
| REFINE | Improve an existing interface without changing its basic structure. | Existing information architecture, layout, tokens, behavior, and component language except where a requested fix needs adjustment. | Focused changes with the original design system updated only when needed. |
| REDESIGN | Change hierarchy, page structure, or interaction patterns. | Useful business logic, API contracts, data, routes, and compatible design-system parts. | New flows/layout with retained product contracts and a coherent design system. |
| REBUILD | Replace the complete frontend presentation from a clean slate. | Product purpose, behavior, data integrity, authorization, APIs, and necessary route compatibility. | `FUNCTIONAL-SPEC.md`, independent design exploration, new `DESIGN.md`, parallel presentation implementation, parity evidence, and quality report. Read [clean-slate-rebuild.md](clean-slate-rebuild.md). |
| AUDIT | Find and fix scoped user-experience or UI quality defects. | Scope, business logic, and unrelated visual decisions. | Evidence-backed findings and fixes limited to the requested quality area. |

## Routing rules

- "Build from scratch" means CREATE unless a legacy UI is being replaced. A full replacement means REBUILD.
- A request to "rebuild the entire frontend" always means REBUILD. Do not downgrade it to polish, reskin, or incremental redesign.
- A request to make an existing page look better means REFINE unless the user asks to change its structure or experience.
- A requested UI/UX audit means AUDIT. Do not add new product features or redesign unrelated pages.
- Ask only for information that materially blocks a safe product or design decision. Otherwise state a reasonable assumption and continue.

## Shared boundaries

- Inspect routes, forms, data behavior, permissions, tests, current changes, and architecture before making edits.
- Keep product functionality and visual design decisions distinct. In REBUILD, only the functional requirements cross into the independent design phase.
- Use a branch, worktree, or preview when the repository supports it. Do not overwrite uncommitted user work or remove the old frontend before parity and quality gates pass.
- Report scope changes and limits explicitly.
