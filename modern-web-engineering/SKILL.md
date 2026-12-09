---
name: modern-web-engineering
description: Build, rebuild, refine, redesign, or audit production-ready websites and web applications. Use for frontend implementation, complete UI rebuilds, responsive design systems, component engineering, or comprehensive browser-based UI quality work.
---

# Modern Web Engineering

Build usable, distinctive, production-ready web experiences. Preserve product behavior while making deliberate presentation choices. A successful build, polished mockup, or screenshot alone is not completion.

## Workflow

1. Choose one mode from [execution-modes.md](references/execution-modes.md). Treat an explicit request to rebuild the whole frontend as **REBUILD**.
2. Inspect the repository, current changes, product requirements, and existing stack before editing. Preserve working behavior and uncommitted user changes.
3. Read only the relevant references. Read [preferred-stack.md](references/preferred-stack.md) before adding technology; keep an existing compatible stack and verify current official docs before version or compatibility decisions.
4. Establish product intent and a design direction before coding. For REBUILD, follow [clean-slate-rebuild.md](references/clean-slate-rebuild.md) before looking at old visual decisions as design guidance.
5. Create or update `DESIGN.md`, build shared foundations first, then implement complete pages and real interactions. Use [component-engineering.md](references/component-engineering.md) and the other references linked there as needed.
6. Run an anti-slop and design consistency review. Use [external-skills.md](references/external-skills.md) only when an optional upstream skill is relevant and its current behavior has been reviewed.
7. Validate the running product in a browser. Follow [browser-validation.md](references/browser-validation.md), then complete [quality-gates.md](references/quality-gates.md). Fix defects at their shared root cause and recheck affected flows.
8. Report what changed, what was verified, and each blocked or unverified gate. Never claim a test, browser review, metric, or functional parity result without evidence.

## Mode routing

- **CREATE:** New website or application. Establish requirements and a fresh design system.
- **REFINE:** Improve selected details while preserving the established system and primary layout.
- **REDESIGN:** Change hierarchy, layout, or flows while retaining suitable parts of the current system.
- **REBUILD:** Replace the complete presentation layer through the clean-slate protocol; preserve product behavior and contracts.
- **AUDIT:** Find and fix requested UI/UX, accessibility, responsive, motion, consistency, or performance defects. Keep scope bounded; do not redesign unrelated areas.

## Shared requirements

- Prefer a product-specific visual identity over familiar templates. The default direction is modern functional minimalism with intentional density, strong hierarchy, and restrained detail; adapt it to the product.
- Use the project’s `DESIGN.md` as its design authority. For a REBUILD, author a new one from the independent design phase; do not inherit the old visual system.
- Use shadcn/ui as the primary component system when starting fresh. Check actual rendered and source-used components, including spacing, alignment, focus, open/selected states, portals, clipping, and theme. A package dependency alone proves nothing.
- Design Light and Dark themes to equal quality. Support System, Light, and Dark selection, prevent theme flash, and inspect portaled content in both themes.
- Prefer native CSS for simple motion and Motion for interactions that need it. Respect reduced motion and keep controls immediately responsive.
- Use semantic HTML, target WCAG 2.2 AA, design mobile through desktop, and keep server-side authorization and validation intact.
- Write product UI copy in the language the user requests. Keep code identifiers, comments, and technical documentation in English unless the project already requires a different convention.
- Keep implementation static-first where compatible, reduce client JavaScript, and avoid redundant dependencies. Do not force static export when runtime behavior requires a server.
- Use actual browser evidence: interact with the product, inspect console/network failures, capture and view screenshots, then fix visual and functional defects.

## Reference routing

- [Execution modes](references/execution-modes.md): choose scope and outputs.
- [Clean-slate rebuild](references/clean-slate-rebuild.md): required for REBUILD.
- [Preferred stack](references/preferred-stack.md): new projects, dependency changes, and deployment choices.
- [Design direction](references/design-direction.md) and [design system](references/design-system.md): all design work.
- [Component engineering](references/component-engineering.md): shared controls, states, and showcase.
- [Anti-slop](references/anti-slop.md): creation review and visual audit.
- [Theming](references/theming.md), [motion](references/motion.md), and [accessibility](references/accessibility.md): when implementing those concerns.
- [Performance](references/performance.md) and [security](references/security.md): when affected by scope or architecture.
- [Browser validation](references/browser-validation.md) and [quality gates](references/quality-gates.md): required before completion.
