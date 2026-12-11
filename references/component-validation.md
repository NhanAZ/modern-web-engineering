# Component Quality Contract Details

## Theme, Locale, and Notification Integrity

- Verify System/Light/Dark tokens, contrast, focus/hover/selected states, portals, and preference changes in the running browser. A toast already visible during a theme switch must update too. Do not infer rendered theme from config.
- Treat the canonical SVG brand mark as the single source for in-product marks and favicon metadata. Keep size/theme variants derived from that asset; share the base-path-aware, cache-versioned URL, remove stale competing icons, and verify the rendered mark against the favicon at 16px and 32px on nested routes in both themes.
- Use the existing Sonner instance and its official API. Transient auto-dismiss toasts default to `closeButton: false`; persistent notifications may opt in only when direct dismissal is useful. Preserve swipe dismissal, announcements, semantic states, Undo/Retry, and keyboard access. Audit per-toast overrides, stacking, duplicates, long content, viewport placement, close-button geometry when opted in, and surface contrast. Do not replace the toast engine or hide its controls with CSS.
- For supported locales, inspect English and Vietnamese text expansion, diacritics, wrapping, truncation, accessible labels, and locale-aware formats at responsive widths.

## Regression and Visual Evidence

- For a defect use **Identify → Trace Root Cause → Find All Affected Instances → Fix Shared Foundation → Verify All Instances → Prevent Regression**. Inventory every active production call site and repeated runtime instance across pagination pages, routes, variants, states, locales, themes, viewports, and responsive layouts. One representative does not establish system-wide coverage.
- Add a deterministic Playwright regression for each measurable contract. It must fail on the pre-fix behavior, assert actual primitive attributes/computed styles/bounding boxes, and cover affected instances. For recurring defects, reintroduce the original cause in an isolated run and confirm the regression fails. Run it after the fix. Use stable reviewed component-level screenshot baselines where appropriate; never update baselines only to make tests pass.
- Directly open and review focused component-level screenshots for components and painted states in relevant themes and responsive contexts. Screenshot capture, build/lint/type-check, DOM inspection, and functional tests do not prove visual integrity. Record each evidence class separately; leave unattempted checks TODO and unavailable checks BLOCKED.
- When deployment is requested, verify the deployment source commit/run and exercise the changed live interactions. Do not infer production parity from a local build.
