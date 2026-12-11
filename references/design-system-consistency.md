# Design System Consistency Audit

Use for shared-component, token, shell, repeated-state, broad acceptance, or reported cross-route work. For an isolated local change, use the relevant [Component Quality Contract](component-engineering.md) test and affected screenshots; do not run a whole-site inventory on every edit. Run this collector during implementation/acceptance when changed shared foundations have many consumers, and in CI only for broad shared-system changes or explicit project contracts. Ordinary CI uses focused regression tests.

## Collect and compare

1. Define a risk-based sample of page types, routes, representative breakpoint widths (including material boundaries), locales, themes, and states. Do not create a full Cartesian matrix when the same component behavior is already covered. Inspect actual source call sites and the configured shadcn base alongside the rendered UI.
2. Use the reusable Playwright collector from the skill repository when the target project already exposes `@playwright/test`:

   ```sh
   node "/path/to/modern-web-engineering/scripts/design-system-audit.mjs" --base-url http://127.0.0.1:4173/ --routes /,/projects/,/settings/ --viewports 390x844,768x1024,1440x900 --themes light,dark --motion normal,reduced --contracts tests/design-contracts.json --output test-results/design-system-audit.json
   ```

   Run it from the target project so it resolves that project's browser dependency. Inventory covers native `<kbd>` elements and all ARIA roles, including radio and checkbox menu items; interaction sampling includes those menu-item roles. It records computed styles, component and child geometry, Range text bounds, and for supported shadcn Kbd components a Canvas `actualBoundingBox` glyph-ink estimate. Wait for fonts, hydration, and active transitions/animations to settle; verify the requested theme was applied. A direct theme sweep does not verify persistence. Extend with project Playwright tests for states the generic collector cannot safely trigger.
3. Review three separate signals: statistical distributions, paired component styles across routes/regions, and optional numeric contracts derived from `DESIGN.md` or same-base upstream implementations. A contract entry uses `{ "id", "match", "metric", "maxAbs" | "min"/"max", "source", "reason" }`; it flags violations and unobserved samples but does not decide intent. Route/region parity candidates work with two contexts and bypass the statistical minimum, while retaining locale, theme, viewport, motion, variant, purpose, and state. Use exact matching contexts; do not compare unlike content or semantics as a single statistical cohort.

Element rectangles are DOM geometry; Range rectangles are text-layout bounds; Canvas actual ink bounds are font-metric evidence, not a screenshot. Shadows, outlines, antialiasing, clipping, and perceived balance still require readable image inspection. Compare shared implementations with official same-base source and project design contracts so a uniformly wrong majority can be found; neither upstream nor frequency alone proves correctness.

Every analyzer output is a **candidate or measurement finding**, never a defect or automatic quality-gate failure. Thresholds and contracts guide investigation; dynamic content, font/browser differences, route composition, and incomplete inventory can create false positives or misses. A common value can still be wrong, and no report replaces a screenshot or upstream/source review.

## Verify and close

For each material candidate, trace its source and shared owner; compare against current official same-base shadcn source/docs, project tokens, approved design decisions, accessibility needs, and equivalent rendered compositions. Inspect screenshots at readable scale and measure computed styles/geometry in the actual state. Confirm route, viewport, locale, theme, content, and intentional variant before deciding.

For meaningful visible text, inspect inherited `user-select` restrictions and test pointer selection, double-click, and copy where relevant. Keep selection suppression on controls or drag surfaces only when it prevents a demonstrated interaction problem; do not infer intent from an upstream default alone.

Record each reviewed cluster as **verified defect**, **intentional variation** (with reason), **false positive** (with reason), or **unresolved**. Fix confirmed root causes at the shared foundation or owning composition, preserve intentional differences, add/extend a deterministic regression when measurable, and repeat the same inventory for affected consumers. Reopen a result if its evidence or relevant implementation changes. The report supplements—not replaces—[Browser Validation](browser-validation.md) and the existing acceptance table in [quality gates](quality-gates.md).
