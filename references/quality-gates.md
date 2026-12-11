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
| Component and spatial integrity | Shared UI or layout changes | Relevant [Component Quality Contract](component-engineering.md) modules checked at the owning layer; affected instances/states inventoried; computed geometry and painted bounds tested where measurable; component screenshots reviewed. For substantive shadcn UI scope, reconcile the in-scope inventory and material upstream reuse decisions with the implementation; source/base compatibility must support each adopted or custom pattern. |
| Functionality and interaction | Behavior changes; UI changes with controls | Required routes and user flows exercised; relevant pointer/keyboard states and forms work; no enabled fake controls. REBUILD also demonstrates parity with `FUNCTIONAL-SPEC.md`. |
| Browser visual and responsive | UI changes | Running app inspected at representative routes, states, themes, locales, and viewport sizes. Visual PASS requires opened, readable screenshots and recorded review; capture alone is not review. |
| Accessibility and theme | UI changes; accessibility/theme work | Relevant names/roles, keyboard/focus, contrast, reduced motion, zoom, System/Light/Dark, portal surfaces, and responsive targets inspected in a browser. Automated scans alone do not prove conformance. |
| Technical and regression | Code/configuration changes | Applicable build, lint, type-check, and relevant tests run with exact commands/results. Regression tests cover measurable fixed contracts and fail on the pre-fix condition. |
| Security and data integrity | Inputs, identity, persistence, APIs, authorization, or secrets change | Server-side permission and validation boundaries checked; no exposed secrets, unauthorized migration, or real user data in tests. |
| Performance | New website, performance work, requested performance target, or material runtime/bundle risk | Production-build Lighthouse CI covers representative routes, locales, page types, and mobile/desktop with 3–5 runs and median results; record tool/environment/version and category scores. Target 100/100/100/100, enforce default Performance floor 95, and enforce measured route/resource budgets. Run supported Agentic Browsing checks and report each applicable result. After deployment, verify the same route/device matrix with PSI; distinguish lab from field CWV and mark unavailable service/data BLOCKED or NOT VERIFIED. |
| Deployment | Deployment requested or performed | Confirm deployed source revision and successful run; exercise changed live routes/interactions, direct-route refresh, assets/base paths, and runtime/API configuration. Run post-deploy PSI when a performance gate applies; record scores, field-data availability, and any API/quota blocker. |

Evidence boundaries:

- Build, lint, type-check, source review, and DOM presence do not prove visual integrity or exercised functionality.
- Accessibility scans do not prove visual fidelity; screenshots do not prove keyboard or product behavior.
- A package/config entry does not prove the production component is used or correctly rendered.
- Do not infer global coverage from one instance. Inventory affected call sites and states.
- A successful deployment job does not prove the expected revision is live; match its source commit and inspect production.
- Lighthouse/PSI lab scores do not prove field Core Web Vitals; post-deploy API failure or missing CrUX data is not a pass.
- Keep evidence specific: route/component, state, environment, command or artifact, result, and evidence class.

## Guidance discrepancy feedback

Treat this skill as revisable. When current official guidance, installed source, or reproduced behavior conflicts with a skill instruction, verify versions and evidence before deciding which is wrong; distinguish a project-specific defect from a reusable lesson and check whether the existing rule failed in enforcement instead of content. Do not treat “newer” or “official” alone as proof that a change is better.

Within authorized skill-maintenance scope, correct or remove the smallest affected instruction and update only its linked validator, template, or evaluation. Outside that scope, report an actionable proposal without changing the skill. For a meaningful change, record the prior guidance, source/version, reproducible evidence, rationale, expected benefit, compatibility/regression risks, validation and limitations, and relevant commit in the existing report or handoff. Run skill validation and affected evaluations; preserve user requirements, security boundaries, quality standards, and Git history.
