# Design System

> Replace every bracketed prompt with project-specific decisions. Keep this file as the authoritative design source for implementation and future changes.

## Product and design intent

- Product and audience: [Who uses this product?]
- Primary tasks: [What should people accomplish?]
- Character: [What should the experience feel like?]
- Signature: [Which visual, structural, or interaction choice belongs to this product?]
- Non-goals: [What should this system avoid?]

## Visual identity

- Brand requirements: [Required and prohibited brand elements]
- Art direction: [Brief rationale tied to product and audience]
- Content hierarchy: [What leads, supports, and remains secondary]
- Density: [How much useful information belongs in each view]

## Typography

- Families and roles: [Display, body, data, or interface use]
- Available weights and source: [Weights; local or approved remote source]
- Language coverage: [Confirm Vietnamese support if needed]
- Scale and line height: [Named tokens, sizes, and responsive behavior]
- Reading measure: [Body and heading width guidance]

## Spacing and layout

- Spacing scale: [Token names and values]
- Page/container widths: [Readable measure and max widths]
- Grid: [Columns, gaps, alignment, and stacking behavior]
- Responsive breakpoints: [Content-driven thresholds]
- Optical adjustments: [Known alignment exceptions and reasons]

## Semantic colors

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--background` | [value] | [value] | Page background |
| `--surface` | [value] | [value] | Main content surfaces |
| `--surface-raised` | [value] | [value] | Overlays or elevated surfaces |
| `--foreground` | [value] | [value] | Primary text and icons |
| `--muted-foreground` | [value] | [value] | Secondary text |
| `--border` | [value] | [value] | Structural edges |
| `--ring` | [value] | [value] | Visible keyboard focus |
| `--primary` | [value] | [value] | Primary actions |
| `--destructive` | [value] | [value] | Destructive actions and errors |
| `--success` | [value] | [value] | Confirmed success |
| `--warning` | [value] | [value] | Caution |
| `--info` | [value] | [value] | Informational states |

Record contrast decisions and any additional product-specific semantic roles. Do not use color alone for status.

## Shape, elevation, and layering

- Radius tokens: [Component-specific values]
- Shadow/elevation tokens: [When depth is used and why]
- Overlay/z-index layers: [Shared ordering]
- Border treatment: [Thickness, contrast, and usage]

## Components

| Component | Sizes and variants | Icon alignment | States |
| --- | --- | --- | --- |
| Button | [Primary, secondary, quiet, destructive; dimensions] | [Size and inset] | [Default, hover, focus, active, disabled, loading] |
| Text field | [Height and density] | [Leading/trailing actions] | [Default, focus, disabled, error, success] |
| Select/menu | [Trigger and popup sizing] | [Chevron and selected state] | [Closed, open, hover, focus, selected, disabled] |
| Dialog/sheet | [Width and responsive behavior] | [Close affordance] | [Open, focus, loading, error] |
| Table/navigation | [Density, sticky behavior, responsive plan] | [Alignment] | [Selected, hover, focus, empty, loading] |

## Motion

- Principles: [Purpose, restraint, interruption]
- Duration/easing tokens: [Named values]
- Reduced motion: [Equivalent behavior]
- Avoid: [Product-specific motion exclusions]

## Accessibility and quality

- Contrast target: WCAG 2.2 AA.
- Keyboard/focus behavior: [Focus order and visible focus treatment]
- Screen reader semantics: [Names, roles, state announcements]
- Touch targets and responsive text: [Minimums and overflow rules]
- Theme modes: System, Light, Dark; preference behavior [describe].
- Validation surfaces: [Routes, viewports, themes, high-risk states].

## Implementation mapping

- CSS variable source: [Path]
- Shared components: [Paths]
- Theme provider/switcher: [Paths and persistence]
- Development showcase: [Route and production guard]
