# Quality Gates

Report each applicable gate as **PASS**, **FAIL**, **BLOCKED**, **NOT VERIFIED**, or **NOT APPLICABLE**. Missing evidence is not a pass.

| Gate | Minimum evidence for PASS |
| --- | --- |
| Architecture | Select one execution mode and one independent STATIC/HYBRID/FULL-STACK profile. Confirm the profile fits required behavior, the chosen framework/runtime/provider supports the actual features, and routes, assets, base paths, environment variables, and security boundaries match the deployment target. Preserve compatible existing architecture; add no unjustified dependency or migration. |
| Design contract | Concrete `DESIGN.md` values are implemented; approved visual-reference requirements remain intact or have recorded, approved deviations. |
| Component Quality Contract | [Upstream and foundation integrity, production-component lab, anatomy/state, spatial and painted bounds, themes/locales, and regression evidence](component-engineering.md#component-quality-contract) verified for affected instances. Directly review relevant browser screenshots. |
| Functionality | Critical routes and actions are exercised; no enabled fake controls. In REBUILD, verify parity with `FUNCTIONAL-SPEC.md`. |
| Interaction | Relevant pointer/keyboard flows, open/close, validation, selection, disabled/loading/error states, and persistent actions work. Verify transient Sonner dismissal and opt-in persistent close behavior when applicable. |
| Theme | System/Light/Dark, persistence, semantic tokens, portals, and representative states work in the actual browser, including a visible toast during theme changes when Sonner is used. |
| Responsive | Required mobile/tablet/desktop widths and relevant long or translated copy checked in a browser without unintended overflow, clipping, overlap, or unusable targets. |
| Accessibility | Names/roles, keyboard and focus order, contrast, reduced motion, zoom/text scaling, and automated checks reviewed. Automated scans alone do not prove conformance. |
| Visual | Required rendered screenshots opened and reviewed under intended route/state/viewport conditions. A capture alone is not a review. |
| Visual regression | Reviewed Playwright baselines/diffs for critical routes and shared components under controlled viewport, theme, fonts, and fixture data. Never accept a baseline just to clear a test. |
| Functional parity | For REBUILD, existing routes, APIs, data, authorization, key flows, and relevant tests retain required behavior. |
| Technical | Applicable build, lint, type-check, and tests run; report exact commands and outcomes. |
| Browser/runtime | App is reachable; review console errors, page exceptions, and failed network requests, accounting for documented fixture failures. |
| Production deployment | When requested, confirm the deployment source commit and successful run, then exercise changed production routes/interactions, direct-route refresh, assets/base paths, and required runtime/API configuration. |
| Performance | Measure only when scope and environment permit; record route, method, viewport, and lab/field status. |

## Evidence boundaries

- Build, lint, type-check, source review, and DOM presence establish neither visual integrity nor exercised functionality.
- Accessibility checks do not prove visual fidelity; screenshots do not prove keyboard or product behavior.
- A named component in source does not prove its production instance is rendered, styled, or composed correctly.
- Do not infer global coverage from one screenshot or one representative instance. Inventory the affected call sites and states.
- A successful deploy job does not prove the expected revision is live. Match its source commit and inspect the live result.
- Do not remove a required component to avoid repairing its geometry or state. Fix its owning layer and retain the relevant test.
- Before PASS, record the route/component, state, environment, command/artifact, result, and evidence class. Mark missing checks honestly.

Do not claim production-ready while a required gate is FAIL, BLOCKED, or NOT VERIFIED. Mark an inapplicable gate with the reason.
