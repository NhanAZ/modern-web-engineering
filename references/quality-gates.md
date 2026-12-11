# Evidence-Based Acceptance

Use these six states for every applicable deliverable or gate:

| State | Meaning |
| --- | --- |
| **TODO** | Not started; no check has been attempted. |
| **IN_PROGRESS** | Being implemented, checked, or reopened after regression. |
| **PASS** | The required evidence below was collected and reviewed. |
| **FAIL** | A check ran and found a defect or unmet criterion. |
| **BLOCKED** | A required tool, environment, permission, or service is unavailable; state why. |
| **N/A** | The gate does not apply; state why. |

Reopen PASS as IN_PROGRESS or FAIL when relevant code, configuration, dependencies, or evidence changes. Missing checks remain TODO; unavailable checks are BLOCKED. Never convert either to PASS. A task is complete only when every applicable gate is PASS or has a justified N/A. Report unresolved FAIL/BLOCKED items instead of calling the result complete.

| Gate | Applies when | Evidence required for PASS |
| --- | --- | --- |
| Scope and architecture | Every implementation task | Correct execution mode and independent runtime profile; repository, contracts, stack, routes, assets, base paths, environment variables, and security boundaries inspected; compatible architecture and user work preserved. |
| Design contract | UI creation or visual changes | Concrete `DESIGN.md` decisions implemented; approved reference requirements preserved; exceptions recorded. |
| Component and spatial integrity | Shared UI or layout changes | Relevant [Component Quality Contract](component-engineering.md) modules checked at the owning layer; affected instances/states inventoried; computed geometry and painted bounds tested where measurable; component screenshots reviewed. For broad audits, summarize reviewed contextual consistency candidates and dispositions using [Design System Consistency Audit](design-system-consistency.md). For substantive shadcn UI scope, reconcile the in-scope inventory and material upstream reuse decisions with the implementation; source/base compatibility must support each adopted or custom pattern. |
| Functionality and interaction | Behavior changes; UI changes with controls | Required routes and user flows exercised; relevant pointer/keyboard states and forms work; no enabled fake controls. REBUILD also demonstrates parity with `FUNCTIONAL-SPEC.md`. |
| Browser visual and responsive | UI changes | Follow the risk-based capture and inspection loop in [browser-validation.md](browser-validation.md): full-page coverage for primary route/page types and representative mobile/tablet/laptop/desktop widths, adjacent checks at layout-changing breakpoints, and focused captures where full-page scaling hides detail. Record reviewed findings/dispositions and inspect post-fix recaptures. Do not require a Cartesian matrix. |
| Accessibility and theme | UI changes; accessibility/theme work | Relevant names/roles, keyboard/focus, contrast, reduced motion, zoom, System/Light/Dark, portal surfaces, and responsive targets inspected in a browser. Automated scans alone do not prove conformance. |
| Agent readiness | Public/discoverable sites or agent-operated browser journeys | Verify the rendered/raw response, document language and identity metadata, semantic structure, accessible names/states, stable navigation, and meaningful error/recovery feedback in scope. Exercise at least one representative task through browser roles/names and inspect the resulting state. After deployment, use [Is Agentic](https://is-agentic.com/) in a browser when its submitted URL maps to the deployed site; record URL, timestamp, applicable checks, and scope. Target 100 only for applicable checks, treat its score as a snapshot rather than certification, and mark mismatched shared-host/path scans NOT VERIFIED. Do not add emerging protocols or machine interfaces solely to raise scores. See [browser-validation.md](browser-validation.md#agent-oriented-validation). |
| Technical and regression | Code/configuration changes | Applicable build, lint, type-check, and relevant tests run with exact commands/results. Regression tests cover measurable fixed contracts and fail on the pre-fix condition. |
| Security and data integrity | Inputs, identity, persistence, APIs, authorization, or secrets change | Server-side permission and validation boundaries checked; no exposed secrets, unauthorized migration, or real user data in tests. |
| Performance | New website, performance work, requested performance target, or material runtime/bundle risk | Production-build Lighthouse CI covers representative routes, locales, page types, and Mobile/Desktop with 3–5 runs and median results; record environment/version and scores. Target 100/100/100/100, enforce the default Performance floor 95 and measured budgets, and report supported Agentic Browsing checks. After deployment, use the PSI web UI first; API automation is optional and justified by monitoring needs. When interaction lag is reported or overlays, motion, scrolling, or drag behavior materially changes, add same-condition runtime traces that separate state response from visual settling and inspect frame, long-task, scripting, paint, and compositing evidence. Keep Lighthouse/PSI load results, CrUX field data, and runtime traces distinct. Missing CrUX data is unavailable; if PSI is required but no supported access method works, mark only that PSI check BLOCKED and preserve independent gate results. See [runtime profiling](performance.md#runtime-interaction-profiling). |
| Deployment | Deployment requested or performed | Confirm the live source revision and successful run; exercise changed routes/interactions, direct-route refresh, assets/base paths, and runtime/API configuration. When performance verification applies, follow the browser-first post-deployment PSI procedure in [performance](performance.md). |

Evidence boundaries:

- Build, lint, type-check, source review, and DOM presence do not prove visual integrity or exercised functionality.
- Accessibility scans do not prove visual fidelity; screenshots do not prove keyboard or product behavior.
- A package/config entry does not prove the production component is used or correctly rendered.
- Do not infer global coverage from one instance. Inventory affected call sites and states.
- A successful deployment job does not prove the expected revision is live; match its source commit and inspect production.
- Lighthouse/PSI lab scores do not prove field Core Web Vitals. Missing CrUX data is unavailable, not a failed implementation. An API failure does not block browser-based PSI verification; if all appropriate PSI methods fail, report that check as BLOCKED without erasing independent passes.
- Is Agentic and Lighthouse Agentic Browsing signals do not replace an exercised task journey, accessibility review, security review, or exact deployment verification. Keep each result tied to its URL, version/time, and evidence.
- Keep evidence specific: route/component, state, environment, command or artifact, result, and evidence class.

## Guidance discrepancy feedback

Treat this skill as revisable. When current official guidance, installed source, or reproduced behavior conflicts with a skill instruction, verify versions and evidence before deciding which is wrong; distinguish a project-specific defect from a reusable lesson and check whether the existing rule failed in enforcement instead of content. Do not treat “newer” or “official” alone as proof that a change is better.

Within authorized skill-maintenance scope, correct or remove the smallest affected instruction and update only its linked validator, template, or evaluation. Outside that scope, report an actionable proposal without changing the skill. For a meaningful change, record the prior guidance, source/version, reproducible evidence, rationale, expected benefit, compatibility/regression risks, validation and limitations, and relevant commit in the existing report or handoff. Run skill validation and affected evaluations; preserve user requirements, security boundaries, quality standards, and Git history.
