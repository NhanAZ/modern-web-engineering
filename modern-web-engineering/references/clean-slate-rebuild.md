# Clean-Slate Frontend Rebuild

Required for **REBUILD**. The invariant is: preserve the product; replace the presentation. Keep functional analysis and visual exploration separate to reduce legacy design anchoring.

## 1. Functional analysis

Inspect routes, UI code, API handlers, schemas, tests, authentication, authorization, forms, and user flows only to understand behavior. Create `FUNCTIONAL-SPEC.md` from [the template](../assets/FUNCTIONAL-SPEC.template.md). Include product goals, users, screens, routes, APIs, data models, business rules, state transitions, mandatory brand or experience requirements, functional parity criteria, and existing business tests.

Do not put old layout descriptions, CSS, screenshots, color/type values, or visual judgments in the functional spec. Record unknowns rather than inventing behavior.

## 2. Independent design

Use a genuinely fresh context or independent design agent when the host supports one. Give it only the completed functional spec, audience and brand requirements, new references, and real technical constraints. Do not give it old UI source, screenshots, layout notes, CSS, themes, or the old `DESIGN.md`.

Explore alternative structures when product requirements leave meaningful design choices unresolved. For large or ambiguous products, compare a small number of materially different concepts across hierarchy, navigation, responsive behavior, usability, and product identity. A palette or font change alone is not a structural alternative. Do not spend time generating options when requirements already determine the right structure, and do not force novelty at the expense of familiar, useful patterns.

If isolated context is unavailable, record that limit in the work log or final report. Separate the analysis and design files and work in distinct stages; minimize old visual material in the design phase. Do not claim independent-context isolation that did not happen.

## 3. New design system

Create a new `DESIGN.md` and token set from the selected concept, product requirements, and brand inputs. The old `DESIGN.md` is not a visual constraint. Include semantic colors for light and dark themes, typography, spacing, shape, elevation, grid, breakpoints, component variants, icons, interaction states, motion, and accessibility. Use [design-system.md](design-system.md).

## 4. Parallel implementation

Build the new presentation on a branch, worktree, or preview surface. Connect existing business behavior without changing API contracts, persisted data, authentication, or authorization unless separately requested and justified. Preserve route compatibility and essential SEO/deep links. Keep the old frontend available until the replacement is verified. Never discard or overwrite uncommitted user work.

## 5. Validation and replacement decision

Check functional parity against the spec and existing tests, then run the browser and technical gates. Only after the new design is complete, compare it with the old UI to identify accidental layout reuse. Reject a result that amounts to recoloring, changing type or radius, or making small incremental adjustments. Keep the old frontend until required gates pass; if replacement is requested and a gate is blocked, report the block rather than claiming parity.
