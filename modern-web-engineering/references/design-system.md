# Design System

Maintain `DESIGN.md` as the project’s source of visual truth. Use [the reusable template](../assets/DESIGN.template.md). Keep token values in shared CSS variables or the design-system source and reference semantic roles from components.

## Required decisions

- Design philosophy, product identity, and content hierarchy.
- Font families, available weights, Vietnamese glyph support when needed, type scale, line heights, and measure.
- Spacing scale and page/container grid.
- Semantic color roles with light and dark values: page, surface, elevated surface, text, muted text, border, focus, primary, destructive, success, warning, and informational states.
- Border-radius scale, elevation/shadows, and overlay layers.
- Layout widths, grid behavior, and responsive breakpoints based on content needs.
- Component dimensions, variants, and icon sizes/alignment.
- Default, hover, focus-visible, active, selected, open, disabled, loading, empty, error, and success states as applicable.
- Motion durations/easing and reduced-motion behavior.
- Keyboard, contrast, screen-reader, and touch-target requirements.

## Token rules

- Use semantic names such as `--background`, `--surface`, `--foreground`, `--muted-foreground`, `--border`, `--ring`, and `--destructive`; avoid names whose meaning is only a palette position.
- Define both themes using CSS custom properties. Ensure portaled components inherit or receive the active theme.
- Use the existing token for a repeated value; add a token only when it represents a deliberate reusable role.
- Avoid per-page arbitrary color, gap, radius, and shadow values when a shared token applies.
- Update shared components at their source. Do not fork components to hide inconsistencies.
- Do not use pure black/white mechanically; choose for contrast, context, and brand.
- Document intentional exceptions with a reason.

## Governance

Before page work, define the token foundation and shared primitives. When changing shared tokens or components, check all affected routes and both themes. Do not let generated component defaults become the design system without review.
