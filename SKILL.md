---
name: modern-web-engineering
description: Build, refine, redesign, rebuild, or audit production web interfaces and applications. Use for frontend implementation, shared UI quality, agent readiness, or web deployment; preserve existing product behavior and verify changes with evidence.
---

# Modern Web Engineering

Use this skill for a clear web task whether invoked explicitly or recognized from the request. Infer scope, execution mode, and architecture profile from the task and repository; ask only when a missing decision materially changes the result. If the user provides only this skill name or a repository URL, inspect the entrypoint when available, then ask what they want done.

## Workflow

1. Infer one mode: **CREATE**, **REFINE**, **REDESIGN**, **REBUILD**, or **AUDIT**. Replacing the full presentation layer is **REBUILD**.
2. Inspect relevant project instructions, working tree, routes, contracts, stack, and installed UI foundation. Identify the owning source for tokens, shared components, and compositions before adding styles. Preserve user changes, approved visual requirements, business behavior, data, and security boundaries.
3. Choose one architecture profile independently after inspection: **STATIC**, **HYBRID**, or **FULL-STACK**. New projects default to **STATIC**. Keep compatible existing architecture.
4. For multi-route, cross-cutting, rebuild, or deployment work, make a concise roadmap with acceptance criteria and TODOs using native planning tools when available. Create a durable `TODO.md` only when work must resume across sessions. On resume, read it, continue incomplete items, preserve completed evidence, and reopen any regressed item. Skip planning documents for small changes.
5. Load only applicable references below. Follow current official specialist documentation for APIs; this skill defines orchestration, product scope, and evidence requirements. If reproducible evidence challenges the guidance, use the revision process in [quality gates](references/quality-gates.md); do not silently change the skill outside authorized scope.
6. Implement the requested result, run each applicable quality gate, fix failures at their owning layer, and verify affected instances. Do not stop at a plan when implementation is requested.
7. Report status and evidence per gate. Never claim a pass from source inspection alone when the gate requires runtime or visual evidence.

## References: load by task

- [Execution modes](references/execution-modes.md): read when scope is ambiguous or to confirm mode boundaries. [Clean-slate rebuild](references/clean-slate-rebuild.md): **REBUILD only**.
- [Preferred stack](references/preferred-stack.md): new projects, runtime/profile choices, dependencies, backend, or deployment. [shadcn ecosystem](references/shadcn-ecosystem.md): shadcn projects, upstream discovery and reuse, component APIs, CLI, presets, or foundation changes.
- [Design direction](references/design-direction.md) and [design system](references/design-system.md): CREATE/REDESIGN/REBUILD or token/system changes. [Visual references](references/visual-references.md): only when the user supplies or approves a visual reference. [Anti-slop](references/anti-slop.md): visual design, creation, or audit.
- [Component Quality Contract index](references/component-engineering.md): substantive UI/shared-component work. Load its linked [foundation](references/component-foundation.md), [anatomy and state](references/component-anatomy.md), [spatial integrity](references/spatial-integrity.md), or [theme, locale, and regression](references/component-validation.md) modules only for affected concerns.
- [Design system consistency audit](references/design-system-consistency.md): broad UI audits or repeated cross-route variation; use its Playwright inventory as candidate discovery, not automatic defect classification.
- [Browser validation](references/browser-validation.md) and [quality gates](references/quality-gates.md): all UI/behavior changes; deployment checks when deployment is requested.
- [Writing style](references/writing-style.md): substantial user-facing copy, localization, documentation, comments, or reports. Skip for code-only work and routine label changes.
- [Motion](references/motion.md), [theming](references/theming.md), [accessibility](references/accessibility.md), [performance](references/performance.md), and [security](references/security.md): when changed, requested, or materially implicated by the task.
- [External skills](references/external-skills.md): only when selecting a task-specific specialist skill.

Use templates, scripts, and evaluation material only when creating that artifact, changing the skill, or validating the corresponding contract. Do not read every reference or evaluation case by default.

## Completion and change control

Use **TODO** (not started), **IN_PROGRESS** (active or reopened), **PASS** (required evidence recorded), **FAIL** (checked and failed), **BLOCKED** (a required tool/service is unavailable, with reason), and **N/A** (truly inapplicable, with reason). Missing evidence is never PASS. See [quality-gates.md](references/quality-gates.md) for applicability and evidence. Keep user-facing copy in the requested language; keep this skill and project-authored technical documentation in English unless the repository requires otherwise.

Preserve the working tree and Git history. Before commits, inspect status and staged diff; selectively stage related changes and use separate Conventional Commits for independent logical changes. Never rewrite history. Do not perform destructive changes, migrations, external writes, or deployments unless the user authorized them.
