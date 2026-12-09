# Browser Validation

Browser validation is mandatory for interface work. Source inspection, compilation, lint, type checking, and screenshots without visual inspection are insufficient.

## Protocol

1. Start the application using the repository’s documented development or preview command. Confirm it is reachable.
2. Inspect browser console output and failed network requests; distinguish expected development noise from product failures.
3. Visit the main routes and high-risk components: shared navigation, forms, menus, overlays, theme control, and route-specific complex states.
4. Check desktop, tablet, and mobile widths, plus Light and Dark themes. Include long text and content variation where layout may break.
5. Use pointer, hover, keyboard, focus, selection, open/close, Escape, submission, validation, and relevant touch interactions.
6. Exercise loading, empty, error, success, disabled, and selected states that the product actually supports.
7. Capture screenshots with controlled viewport, theme, font load, and fixture data. Open and inspect them visually; identify hierarchy, alignment, overflow, clipping, theme, and density defects.
8. Fix a shared component or token at its source when the defect appears across routes; recheck affected views and flows.
9. Run relevant functional flows and technical checks. Keep screenshot baselines reviewed; never update them solely to satisfy a failing diff.

Inspect each unique interaction pattern and risky variant, not only the homepage. Report what was exercised, any console/network issues, and what could not be tested. When browser tooling is unavailable, mark browser and visual gates **BLOCKED** or **NOT VERIFIED**; never imply they passed.
