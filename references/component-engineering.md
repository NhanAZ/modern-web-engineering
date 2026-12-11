# Component Quality Contract

Use this contract for shared UI work. Apply the defect sequence once per root cause: **Identify → Trace Root Cause → Find All Affected Instances → Fix Shared Foundation → Verify All Instances → Prevent Regression**. Inventory production call sites and runtime instances across routes, pagination, variants, states, themes, locales, and responsive layouts; one example does not prove system-wide coverage.

Load only the relevant contract modules:

- [Foundation integrity and composition](component-foundation.md): project configuration, upstream parity, shared CSS, primitives, production component lab, or component composition.
- [Anatomy and state integrity](component-anatomy.md): visible component parts, state styling, control sizing, icon slots, or cross-component consistency.
- [Spatial integrity](spatial-integrity.md): alignment, insets, overlays, scroll ownership, overflow, clipping, painted bounds, or layout rhythm.
- [Theme, locale, and validation](component-validation.md): theme/localization, brand/toast integrity, regression tests, screenshots, or production verification.

Record a failing, passing, blocked, or inapplicable result using [quality-gates.md](quality-gates.md). A source diff or representative instance is not system-wide evidence. For page-level visual review, use the screenshot capture/inspection loop in [browser-validation.md](browser-validation.md); this component contract does not duplicate it.

For broad audits or recurring cross-route inconsistency, use [Design System Consistency Audit](design-system-consistency.md) to normalize rendered evidence and shortlist contextual outliers. Investigate candidates against intent and upstream patterns; never label an anomaly a defect from frequency alone.
