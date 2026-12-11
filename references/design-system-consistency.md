# Design System Consistency Audit

Use for broad UI audits, repeated cross-route inconsistencies, or shared-system changes. Skip statistical collection for a small isolated edit; follow [Browser Validation](browser-validation.md) and the relevant [Component Quality Contract](component-engineering.md) modules instead.

## Collect and compare

1. Define a risk-based sample of page types, routes, representative breakpoint widths (including material boundaries), locales, themes, and states. Do not create a full Cartesian matrix when the same component behavior is already covered. Inspect actual source call sites and the configured shadcn base alongside the rendered UI.
2. Use the reusable Playwright collector from the skill repository when the target project already exposes `@playwright/test`:

   ```sh
   node "/path/to/modern-web-engineering/scripts/design-system-audit.mjs" --base-url http://127.0.0.1:4173/ --routes /,/projects/,/settings/ --viewports 390x844,768x1024,1440x900 --themes light,dark --motion normal,reduced --output test-results/design-system-audit.json
   ```

   Run it from the target project so it resolves that project's browser dependency. It records visible semantic/component roles, variants, sizes, token classes, computed styles, child geometry, state attributes, and sampled hover, focus, keyboard-highlight, and open-overlay states. Wait for fonts and active CSS transitions/animations to settle before sampling; verify that the requested theme reaches the document root. `--themes` sets the common root theme class/attribute for a style sweep; use project UI flows to verify actual preference switching and persistence. The Markdown report is concise; use JSON only to inspect a specific candidate. Extend route-specific interaction coverage with the project's existing Playwright tests for selection, forms, drag/drop, loading, empty, or error states that cannot be safely inferred from generic controls.
3. Compare only equivalent peers. Group by region, semantic role, component family, variant, size, composition/purpose, locale, theme, viewport class, motion preference, and interaction state; retain page families and routes as candidate context. Cross-route comparison is useful only when those other fields match. Inspect frequencies and robust numeric deviations (median/MAD); compare colors only within the same semantic and theme context. Small groups are reported without statistical inference.

The analyzer reports **candidates**, never defects or automatic quality-gate failures. Its thresholds are triage aids; sample size, DOM inference, dynamic content, browser/font differences, and semantic differences can create false positives or hide defects. A common value can also be wrong.

## Verify and close

For each material candidate, trace its source and shared owner; compare against current official same-base shadcn source/docs, project tokens, approved design decisions, accessibility needs, and equivalent rendered compositions. Inspect screenshots at readable scale and measure computed styles/geometry in the actual state. Confirm route, viewport, locale, theme, content, and intentional variant before deciding.

For meaningful visible text, inspect inherited `user-select` restrictions and test pointer selection, double-click, and copy where relevant. Keep selection suppression on controls or drag surfaces only when it prevents a demonstrated interaction problem; do not infer intent from an upstream default alone.

Record each reviewed cluster as **verified defect**, **intentional variation** (with reason), **false positive** (with reason), or **unresolved**. Fix confirmed root causes at the shared foundation or owning composition, preserve intentional differences, add/extend a deterministic regression when measurable, and repeat the same inventory for affected consumers. Reopen a result if its evidence or relevant implementation changes. The report supplements—not replaces—[Browser Validation](browser-validation.md) and the existing acceptance table in [quality gates](quality-gates.md).
