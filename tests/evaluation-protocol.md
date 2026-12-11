# Evaluation Protocol

The cases in `evaluation-cases.json` define expected product/quality behavior; `orchestration-cases.json` covers activation, reference routing, planning, resumption, and honest completion. Cases define expected behavior; they do not show that an agent passed. Community complaints are anecdotal inputs for test design, not confirmed product defects or prevalence. Reproduce a reported failure independently before calling it verified.

The activation contract follows the [Agent Skills specification](https://agentskills.io/specification) and [OpenAI's skill-building guidance](https://developers.openai.com/plugins/build/skills). The evaluation method follows [OpenAI's skill evaluation guidance](https://developers.openai.com/blog/eval-skills), including negative controls, outcomes, process, style, and efficiency evidence.

For a meaningful comparison with and without the skill, use the same agent model/version, tool permissions, initial repository snapshot, prompt, and environment. Use isolated workspaces; randomize order where possible and blind artifact review. Score pass criteria and failure conditions. Compare task success, defect coverage, unsupported claims, gate compliance, token/time cost, and human-rated visual quality. Preserve traces, logs, and screenshots. Keep evidence classes separate. A pass in one class does not satisfy another.

## Baseline and efficiency measurement

Pre-refactor repository snapshot: `a1c0c52da52ebc9a86df22d14ce289803a500ae0` (2026-12-10). Recorded before this simplification:

- `SKILL.md`: 6,292 bytes, 54 lines.
- All reference files: 87,865 bytes.
- Typical UI validation read set (`SKILL.md`, `component-engineering.md`, `browser-validation.md`, `quality-gates.md`): 25,842 bytes.
- Product/quality evaluation cases: 56.
- No behavioral A/B run was available at baseline. `tiktoken` was unavailable, so byte counts are context-size proxies, not token measurements.

Post-refactor package measurements:

- `SKILL.md`: 5,153 bytes, 37 lines (−18.1% bytes and −31.5% lines from baseline).
- All references: 88,315 bytes (+0.5% from baseline). Splitting the large component contract into task-specific files slightly increased total reference bytes; this is not a total-document-size reduction.
- Focused geometry route (`SKILL.md` + component index + spatial module + browser validation + quality gates): 17,539 bytes (−32.2% from the old typical UI read set).
- Full shared-component route (entrypoint + index + all four component modules + browser validation + quality gates): 25,127 bytes (−2.8% from baseline); the full route preserves the complete contract while focused tasks load less.
- Initial post-refactor inventory: 56 product/quality cases plus 11 orchestration cases (67 total). The current inventory is recorded below.

These are byte/line context proxies, not tokens. Tokenization was unavailable for that baseline. Do not infer quality retention or skill effectiveness from document-size changes alone.

Run each case on every target agent/version because skill discovery and execution features vary by host. Test explicit invocation, implicit discovery, incomplete repository-link requests, and negative controls. Keep screenshots/artifacts and record model, version, tools, prompt, environment, statuses, elapsed time, and trace token counts when available. Do not send proprietary data or expose production credentials. Never run external installers or skill scripts during an evaluation unless reviewed and authorized for that environment.

For shadcn cases, use isolated Base UI and Radix fixtures and provide the actual `components.json` and installed component source. For upstream parity, generate a clean reference with the official CLI using the same base, style, and compatible stack; compare component anatomy, rendered primitive attributes, computed styles, geometry, and interactions. Verify preset cases with official shadcn/create and `shadcn preset decode`; never accept a hand-generated code string. Record browser evidence for component and visual cases.

For architecture-profile cases, score execution mode and runtime profile independently. Provide the deployment target and actual feature requirements; verify static output/route behavior, managed API boundaries, or server runtime/security requirements as applicable. A profile label without compatibility evidence is not a pass.

For visual-reference cases, save immutable user-authored invariants and compare matching routes, viewports, themes, and content. Require a human reviewer to inspect the rendered image. DOM presence and image-diff scores alone are insufficient. For aesthetic cases, use a rubric tied to the scenario. Do not treat Neutral, cardless pages, or another trend as automatically correct.

## Current inventory and run status

As of 2026-12-12, the repository contains **67 product/quality cases and 12 orchestration cases (79 total)**. Earlier counts of 66, 67, 69, 77, and 78 describe prior inventories. Cases remain specifications until run through an agent harness. A bounded Codex CLI comparison ran a selected orchestration subset plus an independent static-site scenario; the observed results and limits are recorded in `../IMPROVEMENT-REPORT.md`. The suite is not a full evaluation of all 79 cases.

The first CLI attempt was blocked before workspace access. A later harness run reproduced an extensionless-route/output mismatch in both exports under directory-index semantics; actual compatibility with the target host remains unverified. Treatment traces show relevant references were loaded, while the no-skill control loaded other host skills, limiting causal comparison. Treat route delivery as failed in that scenario. Use `assets/ui-regression.spec.ts.template` only after adapting it to a target application's actual routes, components, theme control, token contract, and fixtures. The template is not a standalone benchmark.

The current stable candidate for the next controlled evaluation is skill SHA `93cf5b60f3472c4a0912236df7530287ae30b660`; the focused Daymark regression target is deployed SHA `b3c39d780025b407fcee3c1085cd174142be071d`. Focused structural, mutation, and product-browser results are documented in `../IMPROVEMENT-REPORT.md` and archived under `../evidence/daymark-focused-qa-2026-12-12/`. They are not an agent behavioral evaluation and do not establish a with-skill quality effect. One repeat direct-production Playwright language matrix timed out at 120 seconds; retain that as a live-host automation limitation rather than converting built-export CI results into production evidence.
