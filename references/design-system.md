# Design System

Maintain `DESIGN.md` as the project's concrete visual contract. Use [the template](../assets/DESIGN.template.md). Start from the active official shadcn preset and project configuration. Record every intentional deviation with its reason. Do not leave decisions at "modern," "premium," or "clean."

## Contract before pages

Before detailed page implementation, record actual values or explicit component-derived references for:

- Semantic colors for Light and Dark, plus any branded/accent and status roles.
- Font families, weights, type sizes, line heights, and tracking for named roles.
- Spacing scale and key page/layout gaps.
- Control heights and horizontal padding for actual component sizes.
- Icon sizes, stroke conventions, and icon-to-label gaps.
- Radius, border, elevation, and overlay tokens.
- Responsive breakpoints, density rules, and overflow behavior.
- Scroll owners by route and axis, intentional nested controls, theme-aware scrollbar tokens and width, stable-gutter scope, bounded textarea growth, and modal body/header/footer composition.
- Focus, hover, active, selected, disabled, error, loading, empty, and success states.
- Motion duration/easing and reduced-motion behavior.

For shadcn, document the base, style, preset code/source, `components.json`, token file, installed components used, and any local modifications. The preset is a baseline, not the brand. Use the official theme tokens (`background`, `foreground`, `card`, `popover`, `primary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`) and add semantic product roles only where needed.

## Implementation rules

- Read the configured values from the CSS/token source and component implementations. Do not assume a style name alone proves actual dimensions or appearance.
- Reuse a token for repeated values. Avoid random per-page color, spacing, radius, icon, height, or shadow overrides when a shared decision exists.
- Define both Light and Dark tokens. Choose colors from approved brand/product inputs. Neutral is the default only when those inputs are absent.
- Record deliberate exceptions (for example, a platform-native control or data visualization color) and check them in both themes.
- Use one shared component source. Fix repeated padding, icon sizing, focus, or overlay defects there and recheck its usages.
- Verify CSS variables and computed colors, font metrics, control dimensions, popup surfaces, and clipping in the actual browser. Source declarations alone are not proof of rendered appearance.

## Change control

When tokens or a shared component change, identify affected routes and states. Re-run applicable functional tests and reviewed screenshot comparisons in both themes and relevant viewports. Keep the design contract synchronized with intentional code changes.
