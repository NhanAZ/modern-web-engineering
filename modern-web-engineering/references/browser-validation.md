# Browser Validation

Browser validation is required for interface work. Source review, build output, accessibility scans, DOM checks, or a screenshot file that nobody inspected cannot establish visual quality.

## Test by risk

1. Start the documented app/preview and confirm the expected routes load. Capture console errors, failed requests, and runtime exceptions. Distinguish documented environment noise from product defects.
2. Cover every required user flow and main route. Add long, translated, empty, loading, error, and success content only where the product supports those states.
3. Test each distinct interaction pattern and high-risk component: forms, Select/Combobox, action menus, dialog/sheet, popover/tooltip, theme selector, navigation, and responsive controls. Use pointer, keyboard, focus, Escape, submit, validation, and touch as applicable.
4. Exercise System, Light, and Dark through the real theme control. Check token values, root classes/provider, portal surfaces, focus/selected/error states, preference persistence, and hard refresh. Do not infer correct colors from `components.json`. Compare computed styles and pixels to `DESIGN.md`.
5. Check representative mobile, tablet, and desktop widths. Common widths such as 390, 768, and 1440 CSS pixels are starting points. Use the user's target sizes when supplied. Look for root overflow, clipped text/icons, broken wrapping, overlap, tiny targets, and unintended layout shift.
6. Run deterministic browser assertions where possible: route health, required accessible names, horizontal overflow, project-defined touch-size rules, marked non-truncating text fit, semantic theme tokens, overlay bounds/surfaces, component geometry, and console/request failures. For geometry-aligned icon/container/text/row centers, target a maximum 1 CSS pixel delta unless a documented optical exception applies. Adapt [`ui-regression.spec.ts.template`](../assets/ui-regression.spec.ts.template) to actual routes, theme control, production selectors, and `DESIGN.md` values.
7. When overflow changes, verify the declared scroll owner with bounding boxes and computed `overflow`, test end-to-end content reachability and persistent actions, and exercise wheel/keyboard/touch/native track input when the target engine exposes them. Check nested scroll chaining, modal lock, and restoration; record unsupported input or zoom checks as NOT VERIFIED.
7. Capture representative route screenshots and component-level screenshots of actual production controls. For overlays, include the trigger-to-popup relationship. Capture open, focused, selected, or validation states as applicable. Keep viewport, theme, locale, loaded fonts, fixture data, and interaction state controlled. Open and inspect each required image and diff. Evaluate hierarchy, density, color, spacing, alignment, clipping, and requested visual invariants.
8. Fix recurring defects at the token or shared component source. Re-run every affected instance across routes, themes, locales, interaction states, and responsive variants. Do not infer sibling coverage from one representative.

For drag-and-drop or other stateful visual feedback inside a scroll owner, exercise the real pointer interaction rather than setting state directly. Assert source/target state, cancellation, drop cleanup, and the keyboard alternative. Compare painted extents from computed outline/ring offsets, shadows, filters, and transforms with the actual clipping scrollport; element bounds alone do not reveal effect clipping. Exercise first, middle, and last targets at scroll boundaries, capture focused state screenshots, and review them in every materially different theme and responsive layout.

## Visual reference acceptance

If the user supplied an acceptance reference, follow [visual-references.md](visual-references.md). Compare the required content and hierarchy, not just whether nodes exist. A visual PASS requires the target-sized rendered screenshot and a recorded human review of every invariant. If capture is missing, unreadable, taken at the wrong conditions, or not reviewed, mark visual status NOT VERIFIED/BLOCKED. Do not claim parity from DOM presence, source search, accessibility, API data, or a running URL.

## Screenshot regression

Use the project's Playwright screenshot assertions for critical shared components and representative routes, including both themes and relevant responsive states. Establish a baseline from a reviewed implementation. Review any changed baseline against the intended change. Never auto-accept diffs merely to turn a test green. Where snapshot testing cannot run, state the exact missing dependency or environment and mark regression NOT VERIFIED.

For Select, DropdownMenu, Dialog, Popover, Tooltip, and other overlays in use, record every production call site and repeated runtime instance. Assert viewport bounds, semantic surface tokens, keyboard dismissal, and open-component screenshots. For side-offset overlays, measure the collision-resolved side and anchor gap against the shared design contract. shadcn Select's item-aligned positioning intentionally overlaps the selected item and trigger; use it only for an explicit, documented product requirement. Otherwise assert a detached popup. For controls with icons or aligned rows, assert documented edge inset and alignment tolerances from `DESIGN.md`. Do not hardcode generic thresholds as aesthetic truth. Inspect component screenshots manually, including translated labels when text expansion affects geometry.

Inspect every unique risky overlay and control at least once in each theme. Report routes, viewports, states, commands, console/network results, screenshot paths, and unverified checks. Keep intentional failures allow-listed narrowly with a reason. Do not disable the entire assertion class.

When deployment is part of the task, verify the deployed source revision from the CI/deployment record and check the affected content or interaction on the production URL. Report the deployed commit and run link. If the production revision cannot be confirmed, mark deployment validation **NOT VERIFIED**.
