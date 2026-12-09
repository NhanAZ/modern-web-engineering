# Quality Gates

Keep these evidence classes independent. Use **PASS**, **FAIL**, **BLOCKED**, **NOT VERIFIED**, or **NOT APPLICABLE** for each required category. Missing evidence is not a pass.

| Gate | Minimum evidence for PASS |
| --- | --- |
| Architecture | Compatible stack and APIs; no unjustified overlap, migration, contract, or security change. |
| Design contract | Concrete `DESIGN.md` values are populated and implemented. Approved `VISUAL-REQUIREMENTS.md` invariants remain intact or have documented, approved deviations. |
| Components | Semantic component choice fits the user intent; actual shared production components and risky states inspected; computed geometry (including trigger/popup relationship and documented icon inset), theme, alignment, focus, portal, and clipping match the design contract. Reviewed component-level screenshots exist for the high-risk controls. |
| Alignment & geometry | On geometry-aligned components, Playwright measurements show container/SVG/text/row center deltas at or below 1 CSS pixel where feasible; computed padding, icon/text gap, line-height/baseline behavior, and repeated-row alignment match `DESIGN.md`. Document and visually review justified optical exceptions. Preserve required components while fixing their shared layout. |
| Functionality | Critical routes and actions exercised with observable outcomes; no fake enabled controls. REBUILD parity is checked against `FUNCTIONAL-SPEC.md`. |
| Interaction | Pointer and keyboard flows, open/close, validation, selection, disabled/loading/error states tested where supported. |
| Theme | System/Light/Dark selection, persistence, refresh, semantic tokens, overlays, and representative states work in the actual browser. |
| Responsive | Actual browser checks at required viewports, with long/translated copy where relevant; no unintended overflow, clipping, overlap, or unusable targets. |
| Accessibility | Semantic names/roles, keyboard/focus order, contrast, reduced motion, zoom/text scaling and automated checks reviewed. Automated scans alone do not prove conformance. |
| Visual | Rendered screenshot opened and human-reviewed at the required route/state/viewport. When a reference exists, every acceptance invariant is compared against it. |
| Visual regression | Reviewed Playwright baseline/diff for critical routes and shared components under controlled viewport, theme, fonts, and fixture data. Never auto-accept a baseline to mask change. |
| Technical | Applicable build, lint, type check, and existing tests run; command and output recorded. |
| Browser/runtime | App reachable; console, page exceptions, and failed network requests reviewed. |
| Performance | Measured when scope/environment permit; route, method, viewport, and lab/field status recorded. |

## Evidence boundaries

- Build/lint/type-check/source/DOM evidence may support Technical or Architecture; it does not satisfy Visual, Interaction, or Functional.
- Accessibility results do not prove screenshot fidelity. A screenshot does not prove keyboard or business behavior.
- A screenshot capture is only an artifact; it is not visual review. A reviewed screenshot must match its intended reference/baseline conditions.
- A named UI component in source does not prove the production component renders or is styled correctly. Inspect the actual component and computed styles.
- A measured popup that fits the viewport is not proof of visual craft. Inspect component screenshots directly and review the trigger, popup, icon/text spacing, and row alignment together.
- Do not remove a UI component to make its alignment defect disappear. Preserve the icon/frame/badge called for by the product, correct shared geometry, then retain both measurement and screenshot evidence.
- Before setting PASS, attach the route/component, state, environment, command/artifact, result, and evidence class. For deviations, record scope and consequence.

Do not claim production-ready while required gates are FAIL, BLOCKED, or NOT VERIFIED. If a task does not need a category, mark NOT APPLICABLE with a reason. Keep final reporting concise but specific.
