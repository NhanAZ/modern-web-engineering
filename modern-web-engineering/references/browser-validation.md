# Browser Validation

Browser validation is required for interface work. Source review, build output, accessibility scans, DOM checks, or a screenshot file that nobody inspected cannot establish visual quality.

## Test by risk

1. Start the documented app/preview and confirm the expected routes load. Capture console errors, failed requests, and runtime exceptions; distinguish documented environment noise from product defects.
2. Cover every required user flow and main route. Add long, translated, empty, loading, error, and success content only where the product supports those states.
3. Test each distinct interaction pattern and high-risk component: forms, Select/Combobox, action menus, dialog/sheet, popover/tooltip, theme selector, navigation, and responsive controls. Use pointer, keyboard, focus, Escape, submit, validation, and touch as applicable.
4. Exercise System, Light, and Dark through the real theme control. Check token values, root classes/provider, portal surfaces, focus/selected/error states, preference persistence, and hard refresh. Do not infer correct colors from `components.json`; compare computed styles and pixels to `DESIGN.md`.
5. Check representative mobile, tablet, and desktop widths. Common widths such as 390, 768, and 1440 CSS pixels are starting points; use the user's target sizes when supplied. Look for root overflow, clipped text/icons, broken wrapping, overlap, tiny targets, and unintended layout shift.
6. Run deterministic browser assertions where possible: route health, required accessible names, horizontal overflow, project-defined touch-size rules, marked non-truncating text fit, semantic theme tokens, overlay bounds/surfaces, component geometry, and console/request failures. For geometry-aligned icon/container/text/row centers, target a maximum 1 CSS pixel delta unless a documented optical exception applies. Adapt [`ui-regression.spec.ts.template`](../assets/ui-regression.spec.ts.template) to actual routes, theme control, production selectors, and `DESIGN.md` values.
7. Capture both representative route screenshots and component-level screenshots of the actual production controls. For overlays include the trigger-to-popup relationship; capture open/focused/selected or validation states as applicable. Keep viewport, theme, locale, loaded fonts, fixture data, and interaction state controlled. Open and inspect each required image and any diff; evaluate hierarchy, density, color, spacing, alignment, clipping, and requested visual invariants.
8. Fix recurring defects at the token or shared component source. Re-run affected routes, themes, interactions, and screenshot comparisons.

## Visual reference acceptance

If the user supplied an acceptance reference, follow [visual-references.md](visual-references.md). Compare the required content and hierarchy, not just whether nodes exist. A visual PASS requires the target-sized rendered screenshot and a recorded human review of every invariant. If capture is missing, unreadable, taken at the wrong conditions, or not reviewed, mark visual status NOT VERIFIED/BLOCKED. Do not claim parity from DOM presence, source search, accessibility, API data, or a running URL.

## Screenshot regression

Use the project's Playwright screenshot assertions for critical shared components and representative routes, including both themes and relevant responsive states. Establish a baseline from a reviewed implementation. Review any changed baseline against the intended change; never auto-accept diffs merely to turn a test green. Where snapshot testing cannot run, state the exact missing dependency or environment and mark regression NOT VERIFIED.

For Select, DropdownMenu, Dialog, Popover, Tooltip, and other overlays in use, record the production trigger and surface, assert viewport bounds, verify semantic surface tokens and keyboard dismissal, and capture the open component. For side-offset overlays, measure the resolved side and intentional anchor gap; for shadcn Select using item-aligned positioning, compare the selected item's center to the trigger instead of incorrectly rejecting its designed overlap. For controls with icons or aligned rows, assert documented edge inset and alignment tolerances from `DESIGN.md`; do not hardcode generic thresholds as aesthetic truth. Inspect the resulting component screenshots manually, including translated labels when text expansion affects geometry.

Inspect every unique risky overlay and control at least once in each theme. Report routes, viewports, states, commands, console/network results, screenshot paths, and unverified checks. Keep intentional failures allow-listed narrowly with a reason; do not disable the entire assertion class.
