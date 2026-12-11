# Browser Validation

Use browser automation for UI or interaction changes. Source review, build output, DOM presence, accessibility scans, or an unreviewed screenshot cannot establish visual quality. Follow the applicable modules in the [Component Quality Contract](component-engineering.md) for component-specific geometry, state, and containment assertions.

1. Start the app with the repository's existing command. Check console errors, page exceptions, failed requests, and HTTP errors; distinguish known fixture responses.
2. Visit critical routes and exercise changed flows with pointer and keyboard. Open overlays and check focus, dismissal, selection, validation, loading, empty, error, and success states as applicable.
3. Check actual System/Light/Dark controls, persistence, overlays/portals, and representative themes. Test supported locales and long content when present.
4. Check representative mobile, tablet, and desktop sizes. Include overflow, low-height, zoom, and boundary cases relevant to the defect.
5. Capture controlled screenshots with route, state, viewport, theme, locale, fonts, and fixture data recorded. Open and review the images/diffs directly. For a supplied acceptance target, preserve and inspect each required invariant using [visual-references.md](visual-references.md).
6. Add or run deterministic Playwright regressions for measurable contracts. Keep baselines reviewed; never update them solely to clear a test. After fixes, rerun affected routes and all instances in the defect inventory.
7. For deployment, confirm the live source revision and exercise changed production routes and interactions. If the revision or rendered result cannot be checked, deployment or visual status is BLOCKED.

For a STATIC export, inspect the generated output with the target host's file-resolution behavior. Direct-load and refresh each required locale/base-path route and verify its assets; a development server or custom rewrite is not proof unless that rewrite also exists on the target host. `scripts/check_static_routes.py` can preflight directory-index output, but does not replace a browser run on a target-equivalent host. Then verify the deployed URLs when deployment is in scope.

Record technical, functional, interaction, visual, responsive, accessibility, theme, and deployment evidence separately using [quality-gates.md](quality-gates.md). A screenshot proves neither behavior nor accessibility; a passing test suite proves neither the visual design nor that production serves the tested revision.
