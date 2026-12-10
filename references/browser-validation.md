# Browser Validation

Browser validation is required for interface work. Source review, build output, accessibility scans, DOM checks, or an unreviewed screenshot cannot establish visual quality. Use [Component Quality Contract](component-engineering.md#component-quality-contract) for shared-component, geometry, state, containment, and overlay assertions.

## Workflow

1. Start the documented app/preview and confirm expected routes load. Collect console errors, failed requests, and runtime exceptions; distinguish documented fixture noise from product defects.
2. Exercise required user flows and main routes. Include supported empty, loading, error, success, and long-content states.
3. Test distinct interaction patterns with pointer and keyboard: forms, data selectors, menus, dialogs/sheets, popovers/tooltips, navigation, theme/language controls, and responsive controls. Verify focus, Escape, selection, validation, and submission as applicable.
4. Change System, Light, and Dark through the real control. Check persistence, hard refresh, root strategy, semantic tokens, portals, focus/selected/error states, and preference changes.
5. Check representative mobile, tablet, and desktop widths. Common starting points are 390, 768, and 1440 CSS px. Check wrapping, horizontal overflow, clipping, overlap, touch targets, and layout shift, including relevant text expansion.
6. Capture route and component screenshots with controlled viewport, theme, locale, fonts, data, and state. Open and inspect required screenshots/diffs directly. Compare supplied references against their required invariants.
7. Re-run affected regressions after a shared fix. Do not infer sibling coverage from a representative instance.

## Visual references

If the user supplied an acceptance reference, follow [visual-references.md](visual-references.md). A visual PASS requires a readable, target-sized screenshot and recorded review of every invariant. If capture is missing, unreadable, taken under different conditions, or not reviewed, mark visual status NOT VERIFIED/BLOCKED.

## Regression and deployment

Use reviewed Playwright baselines for critical routes and shared components. Review every baseline change against the intended result; never accept a change only to turn a test green. Keep fixtures stable and cover both themes and relevant responsive/localized states.

For deployment, verify the built source revision from the CI/deployment record and exercise changed interactions on the live URL. Report the source commit and run link. If the live revision cannot be confirmed, mark deployment validation NOT VERIFIED.
