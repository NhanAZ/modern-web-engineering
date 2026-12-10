---
name: modern-web-engineering
description: Build or rebuild production web interfaces, design systems, and accessible responsive applications. Use for new websites, complete frontend replacements, UI implementation, and evidence-based browser quality work.
---

# Modern Web Engineering

Build the requested product, preserve its behavior, and verify the rendered interface. Compilation alone does not establish visual or functional quality.

## Workflow

1. Choose one execution mode from [execution-modes.md](references/execution-modes.md). A complete frontend replacement is **REBUILD**.
2. Inspect the repository, instructions, working tree, routes, contracts, stack, and actual installed UI components. Preserve user changes and compatible architecture.
3. Choose one architecture profile independently of the mode. Derive it from requirements and the inspected runtime; new projects default to **STATIC**. See [preferred-stack.md](references/preferred-stack.md).
4. For shadcn work, use [shadcn-ecosystem.md](references/shadcn-ecosystem.md). The official shadcn skill and current docs govern shadcn APIs. This skill governs product intent and validation.
5. Record users, tasks, content, brand constraints, and layout density. If a visual reference is supplied, classify it and preserve its acceptance requirements using [visual-references.md](references/visual-references.md).
6. Establish specific project tokens and component dimensions in `DESIGN.md` before building shared UI. For REBUILD, complete a functional spec and independent design stage first.
7. Implement complete routes and interactions with the existing component system. Read only relevant references. Fix shared causes at their source and verify every affected instance.
8. Review anti-slop signals as contextual warnings, not bans. Keep patterns that serve product needs and remove unsupported defaults. See [anti-slop.md](references/anti-slop.md).
9. Run technical, functional, interaction, accessibility, responsive, theme, visual, and performance checks as separate evidence classes. Use [browser-validation.md](references/browser-validation.md) and [quality-gates.md](references/quality-gates.md).
10. Report each gate with evidence and a status. Verify the deployed revision and live UI when deployment is requested. Never claim visual PASS without an inspected rendered result or functional PASS without exercised behavior.

## Modes

- **CREATE:** Build a new website or application from requirements.
- **REFINE:** Fix or polish scoped details while preserving the established system and main structure.
- **REDESIGN:** Change hierarchy, layout, or flows while retaining useful product behavior and compatible parts.
- **REBUILD:** Replace the complete presentation layer while preserving product behavior and contracts.
- **AUDIT:** Find and repair scoped interface defects without unrelated redesign.

## Shared rules

- Follow explicit product, brand, and approved reference requirements. Do not weaken them during planning or implementation.
- Make `DESIGN.md` a concrete contract: actual token values, typography, spacing, control sizes, icon metrics, themes, and responsive rules.
- For a new project with no brand direction, start from the verified Base UI/Nova/Neutral/Geist/Lucide preset. A preset is a starting point, not a mandate for projects with established identity.
- Do not choose or reject a palette by trend. Derive brand colors from approved inputs. Use semantic tokens and verify their computed values and rendered surfaces.
- Use shadcn/ui as the primary component system for new React work. Keep an existing compatible system and avoid overlapping libraries.
- Preserve required UI components while fixing geometry and containment. The mandatory **Component Quality Contract** covers upstream parity, shared foundation integrity, anatomy, state styling, composition, spatial integrity, scroll ownership, and reviewed browser evidence. See [component-engineering.md](references/component-engineering.md).
- For a reported UI defect, follow Identify → Trace Root Cause → Find All Affected Instances → Fix Shared Foundation → Verify All Instances → Prevent Regression. Do not infer system-wide coverage from one screenshot or one representative instance.
- Preserve usable conventions and avoid novelty for its own sake. Minimalism must retain needed content, actions, and information density.
- Use semantic HTML, keyboard access, visible focus, reduced motion, and WCAG 2.2 AA as the target. Prefer static rendering when compatible. Preserve server-side authorization and input validation.
- Keep source and documentation in English. Write product copy in the requested language.
- Before creating, editing, reviewing, translating, or generating human-facing content, read [writing-style.md](references/writing-style.md). Apply it to prose in docs, UI strings, comments, diagnostics, and reports. Preserve technical syntax, facts, and localized contracts. Treat AI-slop patterns as review signals, never authorship evidence.

## Reference routing

- [Shadcn ecosystem](references/shadcn-ecosystem.md): official skill, CLI, project context, presets, styles, and component APIs.
- [Preferred stack](references/preferred-stack.md): new-project defaults and compatibility decisions.
- [Execution modes](references/execution-modes.md) and [clean-slate rebuild](references/clean-slate-rebuild.md): scope and legacy behavior separation.
- [Design direction](references/design-direction.md), [design system](references/design-system.md), and [visual references](references/visual-references.md): tokens, identity, and reference fidelity.
- [Component engineering](references/component-engineering.md), [anti-slop](references/anti-slop.md), [theming](references/theming.md), and [motion](references/motion.md): UI implementation and review.
- [Writing style](references/writing-style.md): canonical English and Vietnamese conventions for project-authored human-facing content.
- [Accessibility](references/accessibility.md), [performance](references/performance.md), and [security](references/security.md): scoped engineering checks.
- [Browser validation](references/browser-validation.md) and [quality gates](references/quality-gates.md): independent evidence before completion.
