# Improvement Report

**Date:** 2026-12-10

**Original scope:** The initial quality-hardening pass changed the skill package only. It did not edit or deploy the Daymark demo under `examples/`.

## Evidence review

Community posts are first-person reports and opinions, not controlled evaluations. The repository issue label and status are observable. They do not mean maintainers reproduced the alleged behavior. The public Codex enhancement request [#20878](https://github.com/openai/codex/issues/20878) was closed and asked for stronger frontend design guidance. The open [#42778 report](https://github.com/openai/codex/issues/42778) describes visual-reference drift and incorrect visual PASS claims. The report is user-authored and was not independently reproduced in this work.

| Community source | Reported observation | Evidence class and use |
| --- | --- | --- |
| [r/codex 1rems0t](https://www.reddit.com/r/codex/comments/1rems0t/) | Nested cards and basic spacing frustrations. | Anecdotal. It informed the card-boundary and shared-spacing cases. |
| [r/codex 1rx5wy7](https://www.reddit.com/r/codex/comments/1rx5wy7/) | Similar look and feel across projects. | Anecdotal. It informed the palette and layout convergence cases. |
| [r/codex 1w6oeg9](https://www.reddit.com/r/codex/comments/1w6oeg9/) | Beige and forest-green UI appearing repeatedly. | Anecdotal. It informed the unbranded-palette and computed-token checks. |
| [r/codex 1v272nf](https://www.reddit.com/r/codex/comments/1v272nf/) | Repeated cards, space, and gradient patterns. | Anecdotal. It informed the contextual anti-slop taxonomy. |
| [r/codex 1x68png](https://www.reddit.com/r/codex/comments/1x68png/) | A reported mock/reference implementation that did not match the supplied design guide. | Anecdotal. It informed visual-invariant tracking and screenshot acceptance. |
| [r/codex 1xpjdg9](https://www.reddit.com/r/codex/comments/1xpjdg9/) | Generic dashboard results in complex internal apps despite using guides, skills, and mockups. | Anecdotal. It informed product-task-first direction and reference checks. |
| [r/codex 1s6qype](https://www.reddit.com/r/codex/comments/1s6qype/) | Poster reports many prompt revisions to improve a CRM UI and a material token cost. | Anecdotal. It informed risk-based context use. This is not a measured skill comparison. |
| [Hacker News discussion](https://news.ycombinator.com/item?id=50783703) | Discussion around the linked `LLM UI Smells` gist, including disagreement about treating an anti-slop aesthetic as another template. | Community discussion. It informed the rule that smell lists are signals, not bans. The gist author described it as agent-facing working notes. |
| [LLM UI Smells gist](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb) | Catalogues patterns such as unmotivated motion, generic color, nested cards, decorative status, and generic copy. | Individual author's heuristic catalogue. It was paraphrased into contextual review categories, not copied as mandatory aesthetic rules. |

Official material was treated separately. The [Codex prompting guide](https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide) and [frontend design article](https://developers.openai.com/blog/designing-delightful-frontends-with-gpt-5-4) support clear constraints, product context, reference use, and an explicit design system. The article also contains broad landing-page prescriptions, such as cardless or full-bleed heroes and multiple motions. These were not made universal because they do not fit every dashboard or product. The [official shadcn Skill](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn) and [component docs](https://ui.shadcn.com/docs/components) govern project context and component APIs. [shadcn/create](https://ui.shadcn.com/create) and the [CLI docs](https://ui.shadcn.com/docs/cli) cover presets and project workflows. [Theming](https://ui.shadcn.com/docs/theming) supports semantic tokens. [Typeset](https://ui.shadcn.com/docs/typeset) covers long-form content. The [Agent Skills specification](https://agentskills.io/specification) defines the skill format.

## Diagnosis and changes

| Problem cluster | Working diagnosis (hypothesis unless directly observable) | Enforcement and mapping |
| --- | --- | --- |
| Repeated palettes and layouts | Common learned patterns plus weak product constraints may drive convergence. The reports do not prove a single model cause. | Brand-first decision order, Neutral only when unbranded, and computed token/surface checks. See `design-direction.md` and `anti-slop.md`. Cases: `avoid-unrequested-green-palette`, `avoid-generic-beige-editorial`, `choose-layout-from-product-content`, and `verify-rendered-theme-tokens`. |
| Generic cards, decoration, typography, copy | Reusing container and marketing patterns can replace hierarchy with chrome. This is a review heuristic, not a universal ban. | Six-part taxonomy with root fixes and observable acceptance criteria. See `anti-slop.md`. Cases: `reject-card-inception`, `remove-decorative-copy-and-status`, and `reject-fake-functionality`. |
| Reference drift and weak acceptance | Requirements can be diluted between a user reference, plan, implementation, and review. An element ID cannot prove layout fidelity. | Optional stable `VISUAL-REQUIREMENTS.md` invariants, plan-revision check, matching screenshots, and human review. See `visual-references.md` and `VISUAL-REQUIREMENTS.template.md`. Cases: `preserve-visual-invariants` and `separate-visual-and-functional-pass`. |
| Component and theme defects | Configuration or source presence alone does not prove actual computed dimensions, colors, overlay behavior, or interaction states. | Compare computed styles with `DESIGN.md`. Adapt Playwright assertions for overflow, text fit, touch targets, themes, overlays, console/network, and screenshot baselines. See `component-engineering.md`, `theming.md`, and `ui-regression.spec.ts.template`. Existing and new component cases provide coverage. |
| False PASS / evidence mixing | The user report in #42778 describes technical/accessibility checks standing in for visual acceptance. This remains an unverified report. The evidence-category failure is testable. | Independent gate statuses and explicit evidence boundaries. Visual PASS requires an inspected screenshot. Functional PASS requires exercised behavior. See `quality-gates.md`, `browser-validation.md`, and `QUALITY-REPORT.template.md`. Cases: `reject-unverified-completion` and `separate-visual-and-functional-pass`. |
| Costly broad review | Repeated prompting and loading unrelated skill/repository context can waste tokens. The reported cost is one person's experience, not a benchmark. | Load references conditionally, inspect shared causes first, use risk-based viewports/states, and compare design options only when high-impact choices remain unresolved. See `SKILL.md` and `clean-slate-rebuild.md`. Case: `risk-based-limited-context-workflow`. |
| Regression coverage gaps | A case list without enforced required IDs can silently lose important scenarios. | The validator requires the named evaluation suite and core Playwright probes. See `scripts/validate_skill.py`. The suite now includes palette, composition, copy, theme, reference, gate, localization, state, functionality, external-skill, context-budget, and browser-contract cases. |

## Repository changes

- Reworked `SKILL.md` into a short execution flow that preserves approved requirements and separates evidence classes.
- Added `references/visual-references.md` and `assets/VISUAL-REQUIREMENTS.template.md` for reference classification, stable user-authored invariants, and screenshot acceptance.
- Rewrote `references/anti-slop.md` as a contextual taxonomy covering layout, typography, color/surface, decoration, copy, and functionality.
- Tightened `references/design-direction.md`, `design-system.md`, `shadcn-ecosystem.md`, `component-engineering.md`, `theming.md`, `browser-validation.md`, and `quality-gates.md`.
- Made `assets/DESIGN.template.md` require concrete tokens, typography, spacing, control geometry, icon metrics, themes, and acceptance evidence.
- Added the adaptable Playwright template `assets/ui-regression.spec.ts.template` and linked it from the component/browser workflow.
- Updated `assets/AGENTS.template.md`, `assets/QUALITY-REPORT.template.md`, `agents/openai.yaml`, `README.md`, and `tests/evaluation-protocol.md`.
- Expanded `tests/evaluation-cases.json` with scenarios for palette convergence, generic composition, card nesting, copy/decor, computed themes, invariant drift, independent gates, responsive/long copy, Vietnamese expansion, states, fake functionality, external-skill boundaries, context limits, and deterministic browser contracts.
- Updated `scripts/validate_skill.py` to require report/templates, all evaluation IDs, evaluation structure, and core Playwright probe coverage.

## Consolidated or removed rules

- Replaced blanket "three concepts" exploration with a small comparison only when significant design choices remain unresolved.
- Kept anti-slop patterns as contextual warnings. Removed any implication that Neutral, cardless, beige, green, image-led, or another trend is always correct.
- Scoped Neutral/Nova to projects with no supplied brand direction. Retained approved identity and existing project conventions.
- Separated visual, functional, interaction, accessibility, responsive, theme, browser/runtime, technical, and performance evidence.
- Kept the official shadcn Skill optional to install but authoritative for shadcn-specific APIs. No external skill source or code was bundled.

## Validation results

- `python scripts/validate_skill.py`: **PASS**. It checked 31 required files, 45 required evaluation cases, and a 53-line `SKILL.md` against the 500-line limit.
- Evaluation JSON parsing: **PASS**.
- Python syntax check for `scripts/validate_skill.py`: **PASS** via Python AST parsing.
- `git diff --check`: **PASS**. Git emitted line-ending conversion notices (LF to CRLF). It reported no whitespace errors.
- Playwright template: **NOT RUN** directly against an application. It requires project-specific routes, selectors, theme behavior, and fixtures. A separate Daymark regression suite now tests the concrete overlay defect; its results are recorded in `examples/demo/DEMO-REPORT.md`.
- With/without-skill behavior, visual-quality, and token-cost comparison: **NOT RUN**. The 45 cases are evaluation specifications, not proof of efficacy.

## Follow-up system-wide regression enforcement

A later Daymark check reproduced a Select overlap on production. The shared Radix wrapper defaulted to item-aligned positioning, while an earlier geometry assertion treated that overlap as expected, covered one selector, and did not enumerate later pagination pages. The implementation had no route-wide runtime inventory or production revision check, so the earlier report of a fix did not establish coverage.

The skill now requires the full defect-propagation sequence, counting source call sites and repeated runtime instances across pagination pages, material filters, tabs/views, and responsive states, fixing the shared component, verifying each affected instance, and checking the deployed revision. The structural validator requires this guidance, separate system-wide regression and deployment gates, and the evaluation cases `propagate-shared-ui-fix-to-all-instances`, `keep-select-popup-outside-trigger`, and `verify-live-deployment-revision`.

These checks make the acceptance process observable. The skill validator checks that the workflow and cases remain present; it cannot guarantee that an agent follows them or that a UI is correct. The Daymark-specific root cause and browser evidence are recorded in the demo report.

## Context improvements and limits

The entrypoint routes to task-specific references. The anti-slop taxonomy and visual-reference workflow load only when relevant. The workflow no longer forces multiple concepts for already-constrained work. The Playwright template asserts measurable conditions while leaving visual judgment to inspected screenshots. External skills are not auto-loaded. No token savings have been measured.

The community evidence is not a representative sample, and no report here establishes overall AI-slop prevalence or a causal model deficiency. The changes make failures observable and testable. They do not guarantee that these failures will be eliminated. The template itself has not been applied directly to Daymark or another application.

## Follow-up micro-level geometry enforcement

| Observed failure | Root cause in execution | Enforcement added | Evaluation |
| --- | --- | --- | --- |
| An outer component appeared centered while its radio dot, checkbox mark, switch thumb, avatar fallback, or text baseline was displaced. | Existing guidance allowed outer-box checks and screenshot-only judgment. It did not require a rendered-interior target or computed-style evidence. | The geometry gate now requires host and interior measurements, relevant primitive attributes, inherited/computed styles, state/theme coverage, ≤1 CSS px center targets where applicable, and direct screenshot review. The reusable Playwright template fails if no production interior targets are registered and supports state/style assertions. | `measure-inner-indicator-geometry` |
| A visual fix did not propagate to sibling controls using the same component or broad CSS selector. | The defect inventory stopped at a reported screen or one representative. | Require all-instance inventory, shared-source correction, instance/state matrix tests, and regression proof after the fix. | `propagate-shared-ui-fix-to-all-instances`, `measure-inner-indicator-geometry` |
| A measured position looked mathematically correct but remained optically wrong or was sampled mid-transition. | Geometry and visual evidence were not independently required, and state measurements could be captured before styles settled. | Require transition-settled state measurements plus focused screenshots opened and inspected; keep measured and optical acceptance separate. | `measure-inner-indicator-geometry`, `review-component-level-screenshots` |

The update was applied to Daymark during a focused audit, without changing its configured primitive family. `shadcn info --json` reports Radix with `radix-nova`; the skill's Base UI/Nova preset remains the starting configuration for new, unbranded projects. Daymark's actual component state attributes, source selectors, CSS inheritance, and browser boxes determined the fix.

Skill validation after this change: **PASS**, 31 required files, 46 evaluation cases, and 53 `SKILL.md` lines. `measure-inner-indicator-geometry` is a regression specification; no with/without-skill efficacy or token-cost benchmark was run. Daymark's concrete test results and any deployment status are recorded in `examples/demo/DEMO-REPORT.md`.

## Follow-up spatial containment enforcement

| Observed failure | Execution gap | Enforcement added | Evaluation |
| --- | --- | --- | --- |
| Content in a bordered dashboard panel was nearly flush with the top edge while the bottom and horizontal insets were larger. | Geometry guidance required padding review but did not require measured first/last content clearance per container edge, sibling inset consistency, or a failing content-containment target in the reusable test template. | The mandatory Micro-level Visual QA procedure now measures rendered first/last content on all four sides, checks token and computed/inherited box-model values, compares siblings, and asserts clipping/overflow behavior. The template requires non-empty per-route content inset targets with explicit minima and documented asymmetry/scroll exceptions. The design and quality report templates record these contracts. | `measure-content-inset-and-containment` |

The root cause in the affected application was a chart surface explicitly composed with zero block-start padding while its block-end and inline padding were non-zero. The surrounding section heading was a sibling outside the bordered surface, so it did not provide an internal inset. This exposed a missing acceptance measurement rather than a need to replace the chart or panel.

The validator now requires the spatial QA language, quality gate, evaluation case, and per-edge Playwright target mechanism. This checks that the enforcement artifacts remain present; it does not prove agent behavior or eliminate all spacing defects. The Daymark reproduction, browser evidence, test results, and deployment status are recorded in the demo's `DEMO-REPORT.md`.

Validation after this update: the skill validator passed with 31 required files, 47 evaluation cases, and a 53-line `SKILL.md`. The evaluation JSON parsed successfully, the Playwright template passed TypeScript syntax parsing, and `git diff --check` reported no whitespace errors. No standalone behavioral evaluation of the new case or with/without-skill comparison was run.

## Follow-up overlay boundary and spatial integrity enforcement

| Observed failure | Execution gap | Enforcement added | Evaluation |
| --- | --- | --- | --- |
| Daymark's account menu shifted flush to the viewport's left edge when Radix resolved a right-aligned popup collision. | The existing geometry assertion only required the popup to remain inside the viewport (0px allowed). Shared DropdownMenu wrappers enabled collision avoidance but inherited Radix's zero-pixel collision padding. | Unified component centers, content insets, anchor separation, viewport clearance, and clipping under one mandatory Spatial Integrity gate. The documented default is 12 CSS px with an 8px hard floor for a justified narrow-viewport constraint. Primitive-native collision handling remains enabled; tests assert visible viewport edges, resolved side, anchor gap, and reviewed painted effects. | `enforce-overlay-viewport-clearance` |

The live pre-fix reproduction measured a 256px-wide account popup at `x=0` against a 1440px viewport, with a 0px left clearance. Radix's current DropdownMenu, Popover, and Tooltip APIs document `collisionPadding=0`; Select documents 10px. Collision avoidance itself defaults to enabled, so it can move the popup while still allowing it to touch an edge. See the official [Dropdown Menu API](https://www.radix-ui.com/primitives/docs/components/dropdown-menu), [Popover API](https://www.radix-ui.com/primitives/docs/components/popover), [Select API](https://www.radix-ui.com/primitives/docs/components/select), and [Tooltip API](https://www.radix-ui.com/primitives/docs/components/tooltip). This diagnosis is specific to the inspected Daymark source and measured production state.

The validator now requires the consolidated Spatial Integrity section, shared overlay collision terms, template-level per-edge viewport assertions, and the regression case. These structural checks do not prove agents will always follow the workflow. The Daymark regression, test counts, screenshot review, deployment SHA, and any unverified zoom/safe-area combinations must be recorded in `examples/demo/DEMO-REPORT.md` after execution.

## Scroll architecture and overflow enforcement

| Observed failure | Root cause / execution gap | Enforcement added | Evaluation |
| --- | --- | --- | --- |
| Projects exposed the browser-default scrollbar, while nested controls could retain inconsistent styling. | The prior scroll contract specified tokens and a root policy but did not require applying them to every declared native scroll owner. Runtime checks focused on the document, table, and command list, leaving other owner families to inherit engine defaults. | Require token coverage per owner, with classic scrollbar, Select, DropdownMenu, Dialog, Sheet, and textarea evidence. The reusable Playwright template now inspects matching authored rules, rejects authored `scrollbar-width: none`, and verifies native color or the WebKit pseudo-element fallback. | `manage-scroll-architecture-overflow` |
| Resizing the task Description let the Dialog surface own overflow and hide some footer actions. | The required pattern did not make bounded shells, `min-height: 0`, independent body scrolling, persistent actions, and textarea growth limits an explicit measurable composition contract. | The existing Spatial Integrity gate now ties scroll ownership to actual scroll movement, child reachability, shell position, footer bounds, text-control caps, modal locking, restoration, and supported input methods. It preserves native scrolling and reserves `ScrollArea` for a demonstrated need. | `manage-scroll-architecture-overflow` |
| A browser could report `scrollbar-width: none` even for explicit `thin` and `auto` probes, making a raw computed-value assertion misdiagnose the application. | Acceptance did not distinguish a matching author rule from engine-level rendering suppression. | When both probe declarations are suppressed, native scrollbar appearance is NOT VERIFIED; layout and scroll mechanics remain tested, and any authored `none` rule still fails. | `manage-scroll-architecture-overflow` |

The updated template and evaluation case map scroll ownership to measured extents, overflow axis, last-child reachability, bounded shell `scrollTop`, persistent footer bounds, theme tokens, and reviewed owner screenshots. The skill's entrypoint remains unchanged; its 53-line progressive-disclosure workflow still routes detailed work to the existing Spatial Integrity reference.

Validation for this update: `python scripts/validate_skill.py` **PASS** (31 required files, 49 evaluation cases, 53-line `SKILL.md`); evaluation JSON parsing, Python syntax, Playwright template syntax, and `git diff --check` **PASS**. Daymark's targeted Chromium/WebKit/Firefox browser counts, full local suite, deployment revision, production evidence, and remaining engine limitations are recorded in its `DEMO-REPORT.md`. The regression case and structural checks are test specifications; no blinded with/without-skill efficacy or token-cost benchmark has been run.

## Interactive surface spacing and state integrity

| Observed failure | Root cause / execution gap | Enforcement added | Evaluation |
| --- | --- | --- | --- |
| Daymark Command palette rows all rendered as adjacent rounded gray surfaces, and pointer hover looked like keyboard navigation. | `cmdk` renders `data-selected="false"` on inactive items. The wrapper used presence selectors (`data-selected:bg-*`) that also matched false values, while the shared component had no separate pointer-hover treatment. Existing Spatial Integrity language asked for state review but did not require exact boolean matching, painted-row counts, or tests separating transient active state from a chosen value. | Require primitive-specific state inspection, exact boolean attribute selectors, separate pointer/keyboard/persistent-selection semantics, transparent idle rows where appropriate, and measured spacing only between simultaneously painted surfaces. Keep intentional contiguous lists and segmented controls valid. Add focused state assertions and reviewed component baselines. | `prevent-interactive-surface-merging` |

The failure was reproduced against the deployed Daymark site in English Light desktop, English Dark mobile, and Vietnamese Light mobile. The shared Command fix uses exact `data-selected="true"` selectors, accent treatment for pointer hover, muted treatment for keyboard-active items, and the same exact-value selector for SVGs and shortcuts. No gap was added to the contiguous command list: after the correction, inactive rows are transparent and at most one row is painted. The assignee Combobox's persistent checkmark remains independent from cmdk's transient active item.

The regression includes browser assertions for inactive paint, active-item count, row overlap, computed semantic colors, hover versus keyboard treatment, activation/navigation, and the Combobox's chosen value. Nine component-level screenshots cover default, pointer, and keyboard states in English Light desktop, English Dark mobile, and Vietnamese Light mobile; all nine were opened and reviewed. Existing overlay tests now check idle and keyboard-highlighted item styling across all active Select and DropdownMenu instances in their five contexts. Source audit found two production CommandItem call sites, an unused NavigationMenu wrapper and Sidebar helper, no ContextMenu or ButtonGroup implementation/use, and intentional contiguous Tabs/sidebar-navigation patterns.

Skill validation after the update: **PASS**, 31 required files, 50 evaluation cases, and 53 `SKILL.md` lines. JSON parsing and `git diff --check` passed. The entrypoint was not expanded; detailed enforcement lives in the existing Component Engineering / Spatial Integrity reference and one focused evaluation case. No controlled with/without-skill effectiveness test or token-cost benchmark was run, so this update does not claim that all generated UI defects are eliminated. Daymark build, Playwright, production deployment, and evidence details are recorded in `examples/demo/DEMO-REPORT.md`.

Applied this skill revision (`5f25131`) to Daymark's scroll and overflow regression. The app-level scroll fix is in `e87f656` and `91b25fe`; regression assertions and the production QA record are in `071180a` and `e35be6e`. GitHub Pages deployment run `48446010289` passed the complete static build and browser workflow. The final deployed app revision passed 20/20 focused Chromium production tests across scroll ownership, Dialog/Sheet containment, localized content, and overlay placement. Firefox's automated native scrollbar rendering and manual WebKit textarea-grip dragging remain unverified as described in `examples/demo/DEMO-REPORT.md`. The skill workspace has no configured remote, so these skill repository commits are local only.

## Cross-component overlay inset consistency

| Observed failure | Root cause / execution gap | Enforcement added | Evaluation |
| --- | --- | --- | --- |
| The Language DropdownMenu selected row had a clear inset, while the All statuses Select highlight touched the popup's top, left, and right edges. | Shared DropdownMenu content applied `p-1`. Select's `p-1` lived on `SelectGroup`, but Daymark composes options directly under `SelectContent`; no production Select used `SelectGroup`. The Select popup therefore had no logical inset. A stable scrollbar gutter explained extra trailing clearance and had to be distinguished from actual content padding. | Move the single 4px inset to shared `SelectContent` and remove it from `SelectGroup`, so direct and grouped composition cannot double-pad. Extend Spatial Integrity and its existing gate with equivalent list-overlay edge, row density, radius, gutter, and state comparison. Add failing cross-component geometry assertions and reviewed snapshots, with an explicit unused-family N/A rule. | `prevent-cross-overlay-inset-drift` |

The failing browser reproduction against the prior production build measured the selected Select row at 0px top and left clearance, versus 4px for the Language menu; the right side measured 10px versus 14px because both popups reserve a stable 10px native scrollbar gutter. After the shared fix, the Select matches the Language reference: 4px logical inset on all edges, with the gutter remaining separate. The actual Select and DropdownMenu semantics are preserved. `Command` and `Combobox` retain their existing child-owned inset composition; Calendar popovers remain intentionally full-bleed; ContextMenu has no runtime caller in Daymark.

Local validation after the app fix: focused cross-overlay test **4/4 PASS**; active Select/DropdownMenu route regression **5/5 PASS** across five contexts (180 Selects and 259 DropdownMenu triggers); interactive Command/Combobox regression **7/7 PASS**; complete Chromium suite **54/54 PASS**. Workflow `48457779576` for app commit `8bd344e24eefcfbfd9b262cfcb8b23fdf7a7de6a` initially failed screenshot comparisons while all geometry and state assertions passed. Adding the existing 2% raster tolerance in app commit `a08387908bb49b349bec6c20a25a2ba5534e640f` reduced but did not eliminate cross-platform diffs: Select snapshots still differed by 573–753 pixels (about 3%). The screenshot-only CSS fixture in `cc0a58f5e943947233f7daef573480c6f6682425` removes text and SVG ink from overlay surface baselines to avoid font/icon raster noise; DOM content, selected state, exact geometry, computed padding/radius, and the production interface remain present and checked. All eight replacement Light/Dark and English/Vietnamese baselines were directly reviewed. Focused tests passed **11/11** locally. Final GitHub Actions workflow [48460486006](https://github.com/NhanAZ/modern-web-engineering-demo/actions/runs/48460486006) passed locale validation, lint/type-check, static export, all **54/54** Chromium tests, and Pages deployment for app commit `cc0a58f5e943947233f7daef573480c6f6682425`. Production returned HTTP 200; live Playwright checks passed **16/16** across four cross-overlay contexts, five all-instance route contexts, and seven Command/Combobox state tests. They opened 180 Selects, 259 DropdownMenu triggers, and 10 Popover/Combobox overlays; all four overlay locale/theme contexts passed inset and computed-style checks. Direct English Light and Vietnamese Dark production popup screenshots were captured and reviewed. Firefox and WebKit were not tested for this change. The new evaluation case and structural skill validator test enforcement artifacts, not universal visual quality or skill efficacy.

## Skill simplification and autonomous orchestration

**Scope:** This update changes only the skill package. The existing Daymark demo under `examples/` was not modified or staged.

| Problem | Root cause | Enforcement or evaluation |
| --- | --- | --- |
| Users needed to know mode/profile keywords or a template to invoke the skill. | Activation and task-intent behavior were not explicit, although implicit invocation was enabled. | `SKILL.md` and agent metadata now support explicit and implicit use, infer clear choices, and ask one question when only a skill/repository link is supplied. Cases: `explicit-invocation-clear-task`, `implicit-web-task-recognition`, `repository-link-without-task`, `negative-control-unrelated-cli`, `infer-mode-and-profile`. |
| Every human-facing edit loaded a large writing guide, and one component reference contained the entire quality contract. | Reference routing named files without task conditions and the component contract had no selective module boundary. | Writing guidance is conditional. The component index routes to foundation, anatomy/state, spatial, and theme/validation modules. Cases: `conditional-reference-loading`, `context-budget-preserves-gates`. |
| Complex and resumable work had no standard status/continuation contract; gate status labels mixed missing work with unavailable tools. | Roadmaps, durable resume state, regression reopening, and status semantics were not unified. | Use native planning for complex work; make `TODO.md` conditional on cross-session resume. Define TODO, IN_PROGRESS, PASS, FAIL, BLOCKED, and N/A, with evidence and regression reopening. Case: `complex-roadmap-and-resume`, `small-change-no-roadmap-artifact`, `honest-browser-blocker`, `reopen-regressed-pass`. |
| Validator rules assumed a monolithic component file, and no repository CI ran it. | Enforcement tested selected prose locations rather than the modular contract and activation behavior. | Validator now checks reference discoverability, orchestration/status rules, component modules, case structure, and the pinned validation workflow. GitHub Actions runs the validator with read-only permissions. |

### Files changed

- Orchestration and install guidance: `SKILL.md`, `README.md`, `agents/openai.yaml`.
- Consolidated acceptance: `references/quality-gates.md`, `references/browser-validation.md`, `references/component-engineering.md`, and new `component-foundation.md`, `component-anatomy.md`, `spatial-integrity.md`, and `component-validation.md` modules.
- Conditional project guidance: `assets/AGENTS.template.md`, `assets/QUALITY-REPORT.template.md`, `assets/ui-regression.spec.ts.template`, and `references/anti-slop.md`.
- Enforcement and evaluation: `scripts/validate_skill.py`, `tests/evaluation-cases.json`, new `tests/orchestration-cases.json`, `tests/evaluation-protocol.md`, and `.github/workflows/validate-skill.yml`.

### Removed or consolidated

- Removed unconditional writing-style loading and repeated workflow explanations from the entrypoint.
- Split the component contract into task-specific references without removing its shared foundation, spatial, component state, theme, or regression requirements.
- Consolidated 14 evidence rows into 10 risk-scoped gates and replaced the older missing/unavailable labels with six defined states.
- Made planning artifacts conditional: simple changes do not create roadmaps; complex work uses native planning; durable task state is reserved for cross-session continuation.
- Kept project stack, shadcn foundation, motion, security, and visual standards in references instead of repeating them in `SKILL.md`.

### Measurements and actual validation

- `SKILL.md` changed from 6,292 bytes / 54 lines to 5,153 bytes / 37 lines (−18.1% bytes, −31.5% lines).
- The full reference set changed from 87,865 to 88,315 bytes (+0.5%) because the component contract is now modular. A focused geometry task's routed set is 17,539 bytes versus the previous 25,842-byte typical UI set (−32.2%). Loading every module for a cross-cutting shared-component change is 25,127 bytes (−2.8%). These are byte proxies, not token counts.
- Preserved 56 product/quality evaluation cases and added 11 orchestration cases. Behavioral A/B, agent trace token counts, task success, and human visual quality were **not measured**; no effectiveness or token-saving claim is made.
- `python scripts/validate_skill.py`: **PASS**, 37 required files, 56 product/quality cases, 11 orchestration cases, `SKILL.md` 37/500 lines.
- Official `skill-creator` `quick_validate.py`: **PASS**. Evaluation/preset/orchestration JSON parsing, workflow YAML parsing, validator AST parsing, and `git diff --check`: **PASS**.
- Browser, application build, Daymark tests, and deployment were **N/A** to this skill-only task. The skill itself does not gain behavioral proof from package validation.

### Remaining limits

- No controlled before/after agent evaluation was run; actual token and task-success deltas remain unverified.
- GitHub Actions [run 48613555700](https://github.com/NhanAZ/modern-web-engineering/actions/runs/48613555700) passed for commit `965bea0afb9cf57f5b96b06c08d07c5110b422aa`. An earlier successful run surfaced a Node 20 deprecation warning from checkout v4; the pinned action was updated to official checkout v6.0.1 (Node 24), and the follow-up run passed without that deprecation warning.
- Total reference bytes increased slightly to preserve the complete quality contract while allowing focused loading. The measured reduction applies to the specific geometry workflow only.

## Evidence-first stabilization (2026-12-11)

This update reconciles the earlier audit with the current repositories. The evaluation inventory is **57 product/quality cases + 12 orchestration cases (69 total)**; earlier references to 67 describe the previous inventory. Cases are specifications unless an agent run is recorded.

### Agent evaluation status

- Attempted `implicit-web-task-recognition` with Codex CLI `0.174.0-alpha.17`, model `gpt-6-luna`, low reasoning, and a static Vietnamese tea-site task. The Windows app runner failed before the agent could read or write the treatment workspace (`registered Core process has no package identity`). Skill activation, reference reads, implementation, and scoring are therefore **BLOCKED**. No independent static site was produced.
- A baseline workspace was prepared but not run. There is no controlled with/without-skill comparison, no successful evaluation subset, and no task-success or visual-quality delta. Do not interpret Daymark bug fixes as a controlled skill-efficacy result.
- The failed invocation reported 133,242 input tokens, 71,168 cached input tokens, and 480 output tokens. Those figures include host/system context and failed setup; they cannot be attributed to the skill, compared with a baseline, or used as a token-efficiency result. Reference loading and unnecessary reads remain **NOT VERIFIED**.

### Validator and package evidence

- The latest code change fixes a false-green mutation test: it previously edited one of two duplicate workflow statements while the unmodified copy kept the validator green. Both copies are now mutated together. A semantic rewording passes, while reversing the required sequence fails. This is a test-enforcement correction based on a reproduced validator gap; skill policy text was not expanded.
- `python scripts/validate_skill.py`: **PASS** (37 required files, 57 + 12 evaluation cases, `SKILL.md` 37/500 lines).
- `python -m unittest discover -s tests -p 'test_validate_skill.py' -v`: **PASS**, 6/6 structural and mutation tests.
- Official `skill-creator` `quick_validate.py`: **PASS** (“Skill is valid!”) on the package revision before the final test-only mutation case; the skill package content itself is unchanged by that test adjustment.
- GitHub Actions [run 48686721675](https://github.com/NhanAZ/modern-web-engineering/actions/runs/48686721675) passed for skill commit `1ca9a66b13bb22256af3476bfa343400bdeb2757`. The subsequent test-only commit [`17b5be3`](https://github.com/NhanAZ/modern-web-engineering/commit/17b5be3734bd8f7baa80a577d6300c4bf8daace2) passed GitHub Actions [run 48689339078](https://github.com/NhanAZ/modern-web-engineering/actions/runs/48689339078).

### Daymark evidence

- Daymark fix commit [`5e38b56`](https://github.com/NhanAZ/modern-web-engineering-demo/commit/5e38b561d198e96551271997d19614f977fc0496) removes the shared compact-account alignment override; regression coverage is in [`716cdde`](https://github.com/NhanAZ/modern-web-engineering-demo/commit/716cdde7a988627c936db101dfcd91da5d96c803). Source inspection at pre-fix SHA `06d676040c7d1f11e94d2acb52a7020ce40943ef` showed previous alignment coverage scoped to the sidebar rail; it did not measure the compact topbar button against its avatar, so cross-variant leakage escaped. The new check measures that parent/child pair across locales, themes, and interaction states.
- Full live production Playwright on application revision `7911e57c3b9f6f8d5ab0027a260da4a365d9e000` finished **117 passed, 6 skipped, 0 failed** in 5.3 minutes. On final report revision `aff2126903a19172b5a914afc7f2f329ddb33279`, the static-export suite again finished **117 passed, 6 skipped, 0 failed**, and live smoke passed **2/2**. Four representative public routes returned HTTP 200. The six showcase cases passed separately in development (**6/6**).
- An isolated Playwright CSS mutation restored the old `justify-content:flex-start` override in one browser page. The regression geometry assertion failed at a **2 CSS px** center delta (limit: 1 px), demonstrating that the test detects the original defect without modifying production or repository source.
- CI Lighthouse used Lighthouse **13.8.0 / Chrome 158**, 3 runs for each of 8 representative routes on desktop and mobile. Run `48685786410` had 99 mobile Performance medians on Projects, Tasks, Settings, and English (UK) Settings; run `48689842887` scored 100 across all categories/routes. The latest run `48692016960` for final report revision `aff2126903a19172b5a914afc7f2f329ddb33279` scored 99 mobile Performance on Tasks, Settings, and English (UK) Settings, and 100 on the other five routes. Desktop and all Accessibility, Best Practices, SEO, and Agentic Browsing scores were 100. Thus observed mobile Performance varied from 99 to 100 across repeated three-run medians; every route stayed above the 95 floor. These are lab scores, not field data.
- Post-deployment PageSpeed Insights was **BLOCKED** in all three workflows: `PAGESPEED_INSIGHTS_API_KEY` is not configured, and no API requests were sent. Real-user CrUX field data is consequently unavailable. These Lighthouse values are lab data, not field Core Web Vitals.
- The final follow-up deployment serves `aff2126903a19172b5a914afc7f2f329ddb33279` ([run 48692016960](https://github.com/NhanAZ/modern-web-engineering-demo/actions/runs/48692016960)). Build, export, component lab, scroll-lock, E2E, and Lighthouse gates passed. Direct live Playwright smoke passed **2/2** sidebar/account tests; the landing, Tasks, Vietnamese Projects, and English (UK) Settings URLs each returned HTTP 200. The Pagespeed job remains blocked by the missing API key.
- Detailed routes, artifacts, commit links, screenshots, and limits are recorded in the [Daymark demo report](https://github.com/NhanAZ/modern-web-engineering-demo/blob/main/DEMO-REPORT.md).

### Context-size evidence and remaining limits

- Current `SKILL.md`: **5,153 bytes / 37 lines**, compared with the recorded historical baseline of 6,292 bytes / 54 lines (−18.1% bytes, −31.5% lines).
- Current reference Markdown: **93,374 bytes**, compared with the historical 87,865 bytes (+6.3%). The set of references is larger overall; progressive disclosure is not proven to reduce actual context in an agent run.
- A routed static-site reference set is a **36,683-byte estimate**, not an observed load trace. No actual reference-load count or valid before/after token benchmark was captured.
- The Daymark defect prevention run demonstrates regression coverage and deployed UI behavior, but not causal improvement from the skill. Agent effectiveness, controlled A/B success, and token savings remain **NOT VERIFIED**. No skill instructions were changed based on an uncompleted evaluation.

## Evidence-driven upstream alignment (2026-12-11)

### Finding and research

Before this change, the entrypoint directed agents to current specialist documentation and the quality contract required evidence for product completion. It did not define how to challenge a potentially stale skill rule, distinguish a project defect from a reusable guidance gap, or preserve authorization boundaries while proposing a correction.

Current official documentation confirms that relevant capabilities change over time: the shadcn [Skill](https://ui.shadcn.com/docs/skills) describes project-aware configuration discovery and component discovery through docs, search, and MCP; its [CLI reference](https://ui.shadcn.com/docs/cli) currently documents `apply`, `migrate`, `search`, `view`, and other commands. The [shadcn changelog](https://ui.shadcn.com/docs/changelog) lists October 2026 Trace, Code Block, and AI Elements releases, as well as September `cn` package changes. The current [Next.js static export guide](https://nextjs.org/docs/app/guides/static-exports) describes build-time output and runtime feature limitations. These sources were checked on 2026-12-11; the Next.js guide does not pin its content to the version installed in a particular project, so agents must still verify project-version compatibility.

The upstream additions are research examples, not adoption requirements. They support dynamic, task-relevant research and the need to assess compatibility and product fit instead of treating either the skill or a new release as automatically correct.

### Change and expected benefit

- Added a concise route from the entrypoint to the existing quality-gate workflow when reproducible evidence challenges guidance.
- Integrated a feedback loop into `references/quality-gates.md`: verify versions and behavior, classify local versus reusable causes, inspect enforcement gaps, respect authorization, make the smallest justified change, and record evidence, risks, results, and limitations in the existing report/handoff.
- Added evaluations for selective discovery of new official capabilities, correction of stale guidance only within verified scope, and separation of local regressions from skill gaps.
- Strengthened the validator with ordered semantic checks instead of requiring one exact paragraph. Mutation tests verify that removing the feedback loop or any required evaluation fails, while a semantically reworded loop still passes.
- Skill implementation commit: [`b65ccef`](https://github.com/NhanAZ/modern-web-engineering/commit/b65ccef527abf9471141cf9da1faf77034ce32a6).

The expected benefit is a reversible, evidence-backed correction path that avoids both unquestioned inherited rules and unreviewed adoption of newer upstream features. Compatibility risk and scope creep are constrained by version checks, local-versus-general classification, minimal edits, user authorization, and affected evaluations.

### Validation and limits

- `python scripts/validate_skill.py`: **PASS**; 37 required files, 62 product/quality evaluations, 12 orchestration evaluations, and `SKILL.md` 37/500 lines.
- `python -m unittest discover -s tests -p test_validate_skill.py`: **PASS**, 10 tests. This includes missing-loop and missing-evaluation mutations and an accepted semantic rewording mutation.
- Official web research was completed for shadcn and Next.js sources above. No Daymark application files were changed, and no application build, browser run, or deployment was in scope.
- The new evaluations are specifications enforced for presence/schema; they were not run against an agent harness. No controlled before/after task-success, token-consumption, or visual-quality measurement was made. Effectiveness and context savings remain **NOT VERIFIED**.

## Latest bounded stabilization evidence (2026-12-11)

This addendum supersedes the earlier statement above that no behavioral comparison had completed. The results are one bounded comparison, not proof of general skill effectiveness. The current inventory is **62 product/quality cases + 12 orchestration cases (74 total)**; only the selected cases below were executed.

### Agent harness and independent static-site comparison

- Harness: Codex CLI `0.174.0-alpha.17`, model `gpt-6.2-sol`, low reasoning, `codex exec --ephemeral --approve-for-me`. The treatment used skill repository SHA `0b11733d5f677b15cbae6d125dcef9957e1162b0`, installed at `.agents/skills/modern-web-engineering`; the control had no Modern Web Engineering Skill. Both received the same two-phase task prompts, `create-next-app@16.5.1 --ts --tailwind --eslint --app --src-dir` scaffold, lockfile, browser/tool access, and CLI defaults. Each phase ran in a fresh ephemeral invocation; phase two explicitly resumed by reading the saved TODO. Order was not randomized, review was not blinded, and no explicit token cap was set. Treat the results as directional.
- Both arms created the same six-page static Sapa tea site with English/Vietnamese routes and a local inquiry interaction, added no runtime dependencies, and passed lint, TypeScript, and production build. Neither completed the required route-compatible static delivery: both exports produced `.html` files while internal links used extensionless paths, and a target-like directory-index server did not resolve those links. A custom preview rewrite used during agent browsing masked this defect. The static-site evaluation therefore **FAILS for both arms** on route delivery even though feature implementation completed.
- Process difference: the skill arm captured more visual/browser evidence during phase one and ran browser/Lighthouse work in phase two; the control deferred browser validation until phase two. Both ultimately used a custom route rewrite and missed the export-host mismatch. A single unblinded visual review preferred the skill arm's image-led hierarchy; no blinded rubric score was collected. Neither produced the required `DESIGN.md` rationale for the green/beige palette, so design-system evidence is **FAIL** in the treatment and aesthetic superiority is **NOT VERIFIED**.
- Reference-selection result: traces show that the treatment read the 5,366-byte entrypoint in each phase, previewed the first 35 lines of 11 internal references during phase one (`design-direction`, `design-system`, `anti-slop`, `component-engineering`, `browser-validation`, `quality-gates`, `theming`, `accessibility`, `performance`, `writing-style`, and `preferred-stack`), then read `browser-validation.md` and `quality-gates.md` on resume. This supports that reference routing occurred; it does not establish a context saving. The no-MWE control loaded host web/accessibility skills, so this was not a no-guidance control and host instruction context was not fully matched. No unnecessary MWE reference load was demonstrated. The reproduced static-host mismatch supports the focused rule in `references/browser-validation.md` and its route checker, not a new generic design rule.
- Selected outcome summary: both arms passed lint, TypeScript, and build; implemented the requested pages, locales, and local form; created and resumed a TODO; and reported that deployment was not done. Both **failed** direct static-route delivery. The skill arm did more early browser review, but its custom preview concealed the deployment mismatch; the control used browser checks later. Overall quality-gate compliance for this static scenario is **FAIL** in both arms.
- Codex trace usage (measured totals across both phases):

  | Arm | Input tokens | Cached input | Uncached input* | Output tokens |
  | --- | ---: | ---: | ---: | ---: |
  | Skill | 4,475,812 | 4,384,896 | 90,916 | 18,589 |
  | No-skill control | 1,796,404 | 1,715,456 | 80,948 | 13,500 |

  `*` Uncached input is input minus cached input. The skill arm used 12.3% more uncached input and 37.7% more output; total input was 2.49×. This is not a skill-only cost comparison: the treatment performed more image/browser/Lighthouse work, each result includes host and tool context, and there was one run per arm. Token savings are **NOT VERIFIED**; no causal efficiency claim is made. The run artifacts and screenshots are retained outside the repository under `%TEMP%\modern-web-skill-eval-20261211-01`.

### Resulting enforcement change

- Added `scripts/check_static_routes.py` to map required public URLs to directory-index files without assuming host rewrites. Its unit suite covers project base paths, nested locale routes, aliases, explicit `.html` paths, traversal rejection, and a mutation that replaces `route/index.html` with `route.html` and must fail.
- The Sapa export probe now fails **5/6** representative paths in both baseline and skill workspaces under directory-index semantics. The checker does not claim to model every provider; browser verification on the actual target remains required.
- Added a static-export target-host condition, strengthened the existing static-site evaluation criteria, and wired the route checker into CI. No new evaluation case or design rule was added.
- The first run of the new test suite caught an incorrect nested `.html` alias diagnostic in the checker itself; the path calculation was corrected and the suite then passed. This is direct evidence that the regression test exercises the intended mapping.
- Atomic implementation commits: [`b3eefb7b8147a90bb945b5008778a067feb1744b`](https://github.com/NhanAZ/modern-web-engineering/commit/b3eefb7b8147a90bb945b5008778a067feb1744b) adds the preflight and tests; [`a1c47578230c15a152f308c3d8bb5d32a568b1ab`](https://github.com/NhanAZ/modern-web-engineering/commit/a1c47578230c15a152f308c3d8bb5d32a568b1ab) adds the target-host rule and evaluation updates.

### Latest Daymark production evidence

- GitHub Pages deployment run [48717308672](https://github.com/NhanAZ/modern-web-engineering-demo/actions/runs/48717308672) used workflow head SHA `2ff35830f1ce863709a8733fb93df1564ea00157` and succeeded for build and deploy. App runtime files were unchanged from application SHA `4440575af5d58afc69b4c3e28123ede82b4638e1`; the new commit updates only the sidebar regression test. The live URL is [Daymark on GitHub Pages](https://nhanaz.github.io/modern-web-engineering-demo/).
- Full Playwright against the deployed URL and workflow revision finished **121 passed, 6 skipped, 0 failed** in 5.3 minutes (Chromium). The earlier sole failure was a test race: Escape dismissal had not been awaited, and the test queried `:active` after the menu's pointer handler could open the menu and move focus. The test now waits for `aria-expanded=false` and records `:active` during capture-phase `pointerdown`, before the menu handler. The focused test passed **5/5** repeats on production; the complete live suite is now green.
- The six skipped cases are development showcase tests and were run separately in development (**6/6 passed**). The showcase server logged a missing localized avatar-fixture route diagnostic; retain this as a fixture limitation. Production screenshot review on representative landing, localized Projects, and Settings screens was completed in the prior evidence pass. CSS mutations restoring `justify-content:flex-start` still change center error from 0 px to 2 px; forcing `overflow-y:hidden` still prevents document scrolling while an ordinary menu is open. Neither mutation was committed to app source.
- Lighthouse run 487173 used Lighthouse **13.8.0 / Chrome 158**, three runs for eight routes on desktop and mobile. Desktop medians were 100 for Performance, Accessibility, Best Practices, SEO, and applicable Agentic Browsing audits on every route. Mobile Performance for `/`, `/dashboard/`, `/projects/`, `/tasks/`, `/settings/`, `/sign-in/`, `/vi/projects/`, and `/en-gb/settings/` was **100, 99, 98, 99, 99, 100, 99, 99**; all other reported category scores were 100. Across route medians, desktop FCP/LCP ranged **0.28–0.33 s**, CLS was **0**, and TBT was **0 ms**; mobile FCP/LCP ranged **1.06–1.21 s**, CLS was **0**, and TBT ranged **40–140 ms**. Lighthouse lab INP and real-user field data were unavailable. Agent accessibility-tree passed 3/3 applicable runs; remaining listed audits were N/A. The workflow overall failed only because the separate PSI job had no `PAGESPEED_INSIGHTS_API_KEY`; no PSI request was sent and CrUX remains unavailable.
- The report-only Daymark commit `0e43004a5d0db06af2f2956badd73d8475fd3142` was subsequently built and deployed by [run 48720289903](https://github.com/NhanAZ/modern-web-engineering-demo/actions/runs/48720289903). Build and deploy succeeded; PSI was again blocked for the missing key. Post-deploy Playwright smoke against that exact revision passed **4/4**: desktop account/sidebar states, mobile navigation, canonical nested-route favicon, and direct route/refresh behavior. The full 121-pass production suite above ran against the immediately preceding test-only revision `2ff3583`; no app runtime source changed in either report/test-only follow-up commit.

### Current validation and remaining limits

- `python scripts/validate_skill.py`: **PASS**, 39 required files, 62 product/quality cases, 12 orchestration cases, `SKILL.md` 37/500 lines.
- Static route preflight unit tests: **PASS**, 7/7. Validator structural/mutation tests: **PASS**, 11/11, including removal mutations for the new checker and its tests. `git diff --check`: **PASS**.
- Current package size is `SKILL.md` **5,366 bytes / 37 lines** and reference Markdown **97,740 bytes**. Byte counts are context proxies, not token or quality measures. The Daymark evidence is also recorded in the [demo repository report](https://github.com/NhanAZ/modern-web-engineering-demo/blob/main/DEMO-REPORT.md).
- The treatment site was not retroactively rebuilt; its static-delivery failure remains in the evaluation artifact, and the new route preflight criteria have not been independently re-run through a successful agent harness. The second harness attempt was **BLOCKED** before skill activation because the Windows runner reported `registered Core process has no package identity`; the reported token counts include host/setup context and are not comparable. The earlier one-run skill/no-skill comparison is directional only, with non-matched host-skill context and no explicit token cap. PSI/CrUX, Firefox/WebKit, blinded visual scoring, repeated controlled A/B trials, and a matched-budget token benchmark remain **NOT VERIFIED**.

## Browser-first PageSpeed Insights policy (2026-12-11)

- Replaced API-key-dependent post-deployment PSI instructions with browser-first verification at [pagespeed.web.dev](https://pagespeed.web.dev/). The PageSpeed Insights API is optional and justified only when deployment frequency, monitoring needs, project scale, and maintenance cost support automation. Missing credentials, quota, or API availability do not block browser verification. This follows the official [PSI overview](https://developers.google.com/speed/docs/insights/v5/about) and [API guidance](https://developers.google.com/speed/docs/insights/v5/get-started); PSI lab, CrUX field data, Lighthouse CI, and browser traces remain distinct evidence types.
- Skill commit [`2513521`](https://github.com/NhanAZ/modern-web-engineering/commit/2513521) updates the performance and quality-gate references, adds evaluation coverage for browser-first use, justified API automation, and partial blockers, and adds structural mutation tests against API-key-only and default-automation policies. `python scripts/validate_skill.py` passed with 39 required files, 63 product/quality cases, 12 orchestration cases, and `SKILL.md` at 37 lines. Validator tests passed **13/13**.
- Daymark commit [`16219e6`](https://github.com/NhanAZ/modern-web-engineering-demo/commit/16219e68899cea82b65e90a555b7c8c92a5551e7) removed the mandatory post-deployment API gate while retaining pre-deployment Lighthouse CI. GitHub Actions [run 48737275584](https://github.com/NhanAZ/modern-web-engineering-demo/actions/runs/48737275584) passed build, static export, browser tests, Lighthouse checks, and Pages deployment without a PSI API key.
- Actual PSI UI reports were reviewed in Chrome for the deployed Daymark revision: [Mobile](https://pagespeed.web.dev/analysis/https-nhanaz-github-io-modern-web-engineering-demo/1vyntr5yp7drm6w6cnvh8u?form_factor=mobile) and [Desktop](https://pagespeed.web.dev/analysis/https-nhanaz-github-io-modern-web-engineering-demo/1vyntr5yp7drm6w6cnvh8u?form_factor=desktop). Both reported Lighthouse 13.7.0 / Headless Chromium 158.0.8127.107, category scores **100/100/100/100**, and Agentic Browsing **2/2**. CrUX separately reported a passing Core Web Vitals assessment, field LCP 1.6 s Mobile / 0.8 s Desktop, CLS 0, and INP **Not applicable**. This is a verified browser-first PSI workflow on a small static site without an API key.
- The earlier API-key blocker statements above accurately describe historical runs; this addendum supersedes them for the current deployment. Other unexecuted agent-harness comparisons, matched token-efficiency measurements, Firefox/WebKit, and broader causal skill-effectiveness claims remain **NOT VERIFIED**.
