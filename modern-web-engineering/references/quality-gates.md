# Quality Gates

Keep these evidence classes independent. Use **PASS**, **FAIL**, **BLOCKED**, **NOT VERIFIED**, or **NOT APPLICABLE** for each required category. Missing evidence is not a pass.

| Gate | Minimum evidence for PASS |
| --- | --- |
| Architecture | Stack and APIs are compatible. No unjustified overlap, migration, contract, or security change was introduced. |
| Design contract | Concrete `DESIGN.md` values are populated and implemented. Approved `VISUAL-REQUIREMENTS.md` invariants remain intact or have documented, approved deviations. |
| Components | Component choice fits the user intent. Inspect actual shared production components and risky states. Within each functional group, use documented shadcn size variants and compare rendered control height, hit area, padding, and icon/text alignment across the component types present; avoid local dimensions used to conceal a variant mismatch. Computed geometry, theme, focus, portal, and clipping match the design contract. For peer sections and repeated comparison visuals, verify the documented shared axes, natural-height behavior, and responsive stacking without filler or forced whitespace. Reviewed component-level screenshots exist for high-risk controls. |
| Micro-level visual QA / Spatial Integrity | Mandatory after component, token, layout, typography, content-container, or overflow changes. In addition to geometry, assert every expected visual part is rendered and painted in its applicable state; check computed tokens and essential non-text contrast, plus value-to-position behavior for continuous controls. Playwright measures centered interiors (≤1 CSS px where applicable), peer-control geometry, first/last content insets, anchored-popup clearance against the owning trigger and overlapping sibling controls, scroll ownership and reachability, persistent header/footer bounds, clipping, and overflow across affected instances. Compare computed box-model, scrollbar, and positioning styles with `DESIGN.md`; test themes, responsive states, scroll locking/restoration, and wheel/keyboard/touch inputs as supported. For interactive surfaces, assert exact boolean state attributes, distinguish hover from keyboard highlight and persistent selection, and measure touching/overlapping painted bounds while preserving intentional segmented layouts. For equivalent list overlays, measure cross-component item inset, padding, density, radius, separator token, and scrollbar-gutter effects against the documented reference and test every active family instance. Regression tests fail on violated bounds, merged unintended surfaces, or hidden content. Directly review state-specific component screenshots, including tracks, ranges, indicators, shadows, borders, focus rings, and clipping. Preserve required components and document intentional asymmetry, nested control scrolling, or edge-attached/full-screen exceptions. For a changed dashboard or multi-column composition, record the affected peer-section pairs and repeated visualization columns, assert their `getBoundingClientRect()` axes and widths against `DESIGN.md`, and inspect the same composition at desktop and stacked breakpoints in each required locale/theme. Natural content height is valid; equal-height panels are not an acceptance criterion unless the design contract explicitly requires them. |
| Functionality | Exercise critical routes and actions and observe their outcomes. Do not leave enabled fake controls. Check REBUILD parity against `FUNCTIONAL-SPEC.md`. |
| Interaction | Pointer and keyboard flows, open/close, validation, selection, disabled/loading/error states tested where supported. |
| Theme | System/Light/Dark selection, persistence, refresh, semantic tokens, overlays, and representative states work in the actual browser. |
| Responsive | Check required viewports in a browser, including long or translated copy where relevant. No unintended overflow, clipping, overlap, or unusable targets remain. |
| Accessibility | Semantic names/roles, keyboard/focus order, contrast, reduced motion, zoom/text scaling and automated checks reviewed. Automated scans alone do not prove conformance. |
| Visual | Rendered screenshot opened and human-reviewed at the required route/state/viewport. When a reference exists, every acceptance invariant is compared against it. |
| Visual regression | Reviewed Playwright baseline/diff for critical routes and shared components under controlled viewport, theme, fonts, and fixture data. Never auto-accept a baseline to mask change. |
| System-wide regression | Inventory source call sites and rendered repeated instances across pagination pages, material filters, tabs/views, routes, locales, themes, and viewports. Fix at its owning shared layer. A regression test fails on the pre-fix behavior and passes after the fix for every affected instance class. |
| Technical | Run applicable build, lint, type check, and existing tests. Record the command and output. |
| Browser/runtime | Confirm the app is reachable. Review console errors, page exceptions, and failed network requests. |
| Production deployment | When deployment is requested, confirm the deployed commit and successful deployment run, then exercise changed interactions on the live URL. |
| Performance | Measure when scope and environment allow. Record the route, method, viewport, and lab/field status. |

## Evidence boundaries

- Build, lint, type-check, source, and DOM evidence may support Technical or Architecture. It does not satisfy Visual, Interaction, or Functional.
- Accessibility results do not prove screenshot fidelity. A screenshot does not prove keyboard or business behavior.
- A screenshot capture is only an artifact. It is not a visual review. A reviewed screenshot must match its intended reference/baseline conditions.
- A named UI component in source does not prove the production component renders or is styled correctly. Inspect the actual component and computed styles.
- A reported screenshot does not bound the defect. Search all call sites and dynamic instances before choosing the fix scope, and verify every affected instance after changing the shared source.
- A successful deployment job does not prove it deployed the expected revision. Match the run's source commit to the intended commit and check the live page after deployment.
- A measured popup that fits the viewport is not proof of visual craft. Inspect component screenshots directly and review the trigger, popup, icon/text spacing, and row alignment together.
- Do not remove a UI component to make its alignment defect disappear. Preserve the icon/frame/badge called for by the product, correct shared geometry, then retain both measurement and screenshot evidence.
- Before setting PASS, attach the route/component, state, environment, command/artifact, result, and evidence class. For deviations, record scope and consequence.

Do not claim production-ready while required gates are FAIL, BLOCKED, or NOT VERIFIED. If a task does not need a category, mark NOT APPLICABLE with a reason. Keep final reporting concise but specific.
