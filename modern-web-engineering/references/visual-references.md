# Visual References and Requirement Fidelity

Use when the user supplies a screenshot, mockup, visual spec, design file, preset, or named reference. Preserve the intent through planning and implementation; do not treat the reference as a substitute for a functioning interface.

## Classify and capture

1. Decide and record whether each reference is **inspiration** (qualities to learn) or an **acceptance target** (specific visual requirements to implement). Ask only if this distinction materially changes the work; otherwise state the reasonable interpretation.
2. For an acceptance target, create `VISUAL-REQUIREMENTS.md` from [the template](../assets/VISUAL-REQUIREMENTS.template.md). Assign stable IDs to user-authored invariants. Capture route, viewport, theme, required content, first-level hierarchy, density, palette/typography constraints, and required interactions. Keep agent suggestions in a separate column.
3. Keep approved requirements unchanged through design notes and plan revisions. Before coding and before validation, check each invariant against its original source. If a conflict or feasibility issue requires a change, surface it instead of silently weakening the target.

## Implement and compare

- Use references as guidance about composition, hierarchy, spacing, density, typography, color, and behavior. Implement actual components and product data/fixtures; do not insert screenshots as fake UI unless explicitly requested.
- Map each invariant to a route, component, interaction, or token. A DOM node with a matching label/ID proves presence only; it does not prove hierarchy, visible area, order, or visual fidelity.
- Capture the target and implementation at matching viewport, theme, content, font readiness, and scroll position. Inspect the rendered screenshot and, when available, the image diff side by side.
- Review each explicit visual invariant. A visual PASS requires an inspectable rendered artifact and human visual review. Missing/unreadable captures, source checks, DOM checks, or unrelated accessibility/functional results cannot satisfy it.
- Record intentional deviations and why. Do not call a structural or palette deviation “equivalent” without checking the user's acceptance criteria.

For inspiration references, record the specific qualities to learn and the product-specific adaptation. Do not invent pixel-perfect acceptance requirements the user did not set.
