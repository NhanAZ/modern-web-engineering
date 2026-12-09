# Quality Gates

Do not report completion until required gates have evidence. Use **PASS**, **FAIL**, **BLOCKED**, or **NOT VERIFIED** for each category. A blocked environment is a limitation, not a pass.

| Gate | Minimum evidence |
| --- | --- |
| Architecture | Supported compatible technology; no unnecessary overlap; no out-of-scope migration. |
| Design | Product-specific identity, coherent hierarchy, responsive behavior, no unsupported visual defaults. In REBUILD, structural independence from the old UI. |
| Components | Actual production controls inspected; padding/alignment, icons, state treatment, focus, portal layering, theme, and clipping checked. |
| Theme | System, Light, and Dark preferences work, persist, avoid flash, and cover overlays and states. |
| Functionality | Important routes, flows, forms, permissions, and business rules still work; no fake controls. REBUILD includes parity against `FUNCTIONAL-SPEC.md`. |
| Browser | Running app, console/network review, key interactions, desktop/tablet/mobile, both themes, and visually inspected screenshots. |
| Accessibility | Semantic/keyboard/focus/label/contrast/reduced-motion and responsive checks for scoped surfaces. |
| Technical | Run applicable build, lint, type-check, and existing relevant tests. Report command and result accurately. |
| Performance | Measure when environment and scope permit; label results as lab or field and avoid unsupported claims. |

For each gate record status, evidence, and the remaining limitation. Do not add tests unrelated to the product; use existing checks first and add targeted coverage when the user’s requirements or a confirmed regression warrant it. Never fabricate passing output or claim WCAG/CWV compliance from a single automated scan or local run.
