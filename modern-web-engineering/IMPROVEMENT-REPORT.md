# Improvement Report

**Date:** 2026-12-10

**Scope:** Harden the skill package only. The Daymark demo under `examples/` was not edited or deployed.

## Evidence review

Community posts are first-person reports and opinions, not controlled evaluations. The repository issue label/status is observable; it does not mean maintainers reproduced the alleged behavior. The public Codex enhancement request [#20878](https://github.com/openai/codex/issues/20878) was closed and asked for stronger frontend design guidance. The open [#42778 report](https://github.com/openai/codex/issues/42778) describes visual-reference drift and incorrect visual PASS claims, but remains user-authored and was not independently reproduced in this work.

| Community source | Reported observation | Evidence class and use |
| --- | --- | --- |
| [r/codex 1rems0t](https://www.reddit.com/r/codex/comments/1rems0t/) | Nested cards and basic spacing frustrations. | Anecdotal; informed card-boundary and shared-spacing cases. |
| [r/codex 1rx5wy7](https://www.reddit.com/r/codex/comments/1rx5wy7/) | Similar look and feel across projects. | Anecdotal; informed palette/layout convergence cases. |
| [r/codex 1w6oeg9](https://www.reddit.com/r/codex/comments/1w6oeg9/) | Beige and forest-green UI appearing repeatedly. | Anecdotal; informed unbranded-palette and computed-token checks. |
| [r/codex 1v272nf](https://www.reddit.com/r/codex/comments/1v272nf/) | Repeated cards, space, and gradient patterns. | Anecdotal; informed the contextual anti-slop taxonomy. |
| [r/codex 1x68png](https://www.reddit.com/r/codex/comments/1x68png/) | A reported mock/reference implementation that did not match the supplied design guide. | Anecdotal; informed visual-invariant tracking and screenshot acceptance. |
| [r/codex 1xpjdg9](https://www.reddit.com/r/codex/comments/1xpjdg9/) | Generic dashboard results in complex internal apps despite using guides, skills, and mockups. | Anecdotal; informed product-task-first direction and reference checks. |
| [r/codex 1s6qype](https://www.reddit.com/r/codex/comments/1s6qype/) | Poster reports many prompt revisions to improve a CRM UI and a material token cost. | Anecdotal; informed risk-based context use. Not a measured skill comparison. |
| [Hacker News discussion](https://news.ycombinator.com/item?id=50783703) | Discussion around the linked “LLM UI Smells” gist, including disagreement about treating an anti-slop aesthetic as another template. | Community discussion; informed the rule that smell lists are signals, not bans. The gist author described it as agent-facing working notes. |
| [LLM UI Smells gist](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb) | Catalogues patterns such as unmotivated motion, generic color, nested cards, decorative status, and generic copy. | Individual author’s heuristic catalogue; paraphrased into contextual review categories, not copied as mandatory aesthetic rules. |

Official material was treated separately. The [Codex prompting guide](https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide) and [frontend design article](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4) support clear constraints, product context, reference use, and an explicit design system. The article also contains broad landing-page prescriptions (such as cardless/full-bleed heroes and multiple motions); these were not made universal because they do not fit every dashboard or product. The [official shadcn Skill](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn) and [component docs](https://ui.shadcn.com/docs/components) are the technical authority for project context and component APIs; [shadcn/create](https://ui.shadcn.com/create) and the [CLI docs](https://ui.shadcn.com/docs/cli) are the preset and project workflow sources; [theming](https://ui.shadcn.com/docs/theming) supports semantic tokens; [Typeset](https://ui.shadcn.com/docs/typeset) is scoped to long-form content. The [Agent Skills specification](https://agentskills.io/specification) is the format authority.

## Diagnosis and changes

| Problem cluster | Working diagnosis (hypothesis unless directly observable) | Enforcement and mapping |
| --- | --- | --- |
| Repeated palettes and layouts | Common learned patterns plus weak product constraints may drive convergence. The reports do not prove a single model cause. | Brand-first decision order, Neutral only when unbranded, computed token/surface checks. `design-direction.md`, `anti-slop.md`; cases `avoid-unrequested-green-palette`, `avoid-generic-beige-editorial`, `choose-layout-from-product-content`, `verify-rendered-theme-tokens`. |
| Generic cards, decoration, typography, copy | Reusing container and marketing patterns can replace hierarchy with chrome. This is a review heuristic, not a universal ban. | Six-part taxonomy with root fixes and observable acceptance criteria. `anti-slop.md`; cases `reject-card-inception`, `remove-decorative-copy-and-status`, `reject-fake-functionality`. |
| Reference drift and weak acceptance | Requirements can be diluted between a user reference, plan, implementation, and review; an element ID cannot prove layout fidelity. | Optional stable `VISUAL-REQUIREMENTS.md` invariants, plan-revision check, matching screenshots and human review. `visual-references.md`, `VISUAL-REQUIREMENTS.template.md`; cases `preserve-visual-invariants`, `separate-visual-and-functional-pass`. |
| Component and theme defects | Configuration or source presence alone does not prove actual computed dimensions, colors, overlay behavior, or interaction states. | Compare computed styles with `DESIGN.md`; adapt Playwright assertions for overflow, text fit, touch targets, themes, overlays, console/network, and screenshot baselines. `component-engineering.md`, `theming.md`, `ui-regression.spec.ts.template`; existing and new component cases. |
| False PASS / evidence mixing | The user report in #42778 describes technical/accessibility checks standing in for visual acceptance. This remains an unverified report, but the evidence-category failure is testable. | Independent gate statuses and explicit evidence boundaries; visual PASS requires an inspected screenshot; functional PASS requires exercised behavior. `quality-gates.md`, `browser-validation.md`, `QUALITY-REPORT.template.md`; cases `reject-unverified-completion`, `separate-visual-and-functional-pass`. |
| Costly broad review | Repeated prompting and loading unrelated skill/repository context can waste tokens; reported cost is individual experience, not a benchmark. | Load references conditionally, inspect shared causes first, use risk-based viewports/states, and make alternative concept exploration conditional on unresolved high-impact choices. `SKILL.md`, `clean-slate-rebuild.md`; case `risk-based-limited-context-workflow`. |
| Regression coverage gaps | A case list without enforced required IDs can silently lose important scenarios. | Validator requires the named evaluation suite and core Playwright probes. `scripts/validate_skill.py`; 15 new cases plus existing coverage. |

## Repository changes

- Reworked `SKILL.md` into a short execution flow that preserves approved requirements and separates evidence classes.
- Added `references/visual-references.md` and `assets/VISUAL-REQUIREMENTS.template.md` for reference classification, stable user-authored invariants, and screenshot acceptance.
- Rewrote `references/anti-slop.md` as a contextual taxonomy covering layout, typography, color/surface, decoration, copy, and functionality.
- Tightened `references/design-direction.md`, `design-system.md`, `shadcn-ecosystem.md`, `component-engineering.md`, `theming.md`, `browser-validation.md`, and `quality-gates.md`.
- Made `assets/DESIGN.template.md` require concrete tokens, typography, spacing, control geometry, icon metrics, themes, and acceptance evidence.
- Added the adaptable Playwright template `assets/ui-regression.spec.ts.template` and linked it from the component/browser workflow.
- Updated `assets/AGENTS.template.md`, `assets/QUALITY-REPORT.template.md`, `agents/openai.yaml`, `README.md`, and `tests/evaluation-protocol.md`.
- Expanded `tests/evaluation-cases.json` from 14 to 29 scenarios. New cases cover palette convergence, generic composition, card nesting, copy/decor, computed themes, invariant drift, independent gates, responsive/long copy, Vietnamese expansion, states, fake functionality, external-skill boundaries, context limits, and deterministic browser contracts.
- Updated `scripts/validate_skill.py` to require report/templates, all evaluation IDs, evaluation structure, and core Playwright probe coverage.

## Consolidated or removed rules

- Replaced blanket “three concepts” exploration with a small comparison only when significant design choices remain unresolved.
- Kept anti-slop patterns as contextual warnings; removed any implication that Neutral, cardless, beige, green, image-led, or another trend is always correct.
- Scoped Neutral/Nova to projects with no supplied brand direction; retained approved identity and existing project conventions.
- Separated visual, functional, interaction, accessibility, responsive, theme, browser/runtime, technical, and performance evidence.
- Kept the official shadcn Skill optional to install but authoritative for shadcn-specific APIs. No external skill source or code was bundled.

## Validation results

- `python scripts/validate_skill.py`: **PASS** — 30 required files, 29 required evaluation cases, and `SKILL.md` at 49/500 lines.
- Evaluation JSON parsing: **PASS**.
- Python syntax check for `scripts/validate_skill.py`: **PASS** via Python AST parsing.
- `git diff --check`: **PASS**. Git emitted line-ending conversion notices (LF to CRLF); no whitespace errors were reported.
- Playwright template: **NOT RUN** against an application; it requires project-specific routes, selectors, theme behavior, and fixtures. Daymark was deliberately left as the baseline.
- With/without-skill behavior, visual-quality, and token-cost comparison: **NOT RUN**. The 29 cases are evaluation specifications, not proof of efficacy.

## Context improvements and limits

The entrypoint routes to task-specific references; the anti-slop taxonomy and visual-reference workflow load only when relevant. The workflow no longer forces multiple concepts for already-constrained work, and the Playwright template asserts measurable conditions while leaving visual judgment to inspected screenshots. External skills are not auto-loaded. No token savings have been measured.

The community evidence is not a representative sample, and no report here establishes overall AI-slop prevalence or a causal model deficiency. The changes make failures observable and testable; they do not guarantee their elimination. The Playwright template has not been executed against Daymark or another application.
