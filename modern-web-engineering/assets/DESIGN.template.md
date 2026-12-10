# Design System

> Replace every prompt with concrete project values before detailed page implementation. Do not leave terms such as "modern," "premium," or "clean" as the only specification.

## Product and design intent

- Product/audience: [Who uses it and in what context?]
- Primary tasks and content hierarchy: [What must users find/do first?]
- Product character: [Specific traits tied to audience/domain]
- Brand inputs: [Approved colors, assets, font, logo, and constraints. Cite the source.]
- Density: [Expected information per view and why]
- Responsive priorities: [Key device contexts]
- Distinctive choices: [One or two product-specific decisions. Do not force novelty.]

## Shadcn foundation

- Component base and version: [Base UI / Radix UI / React Aria / existing system]
- Official style: [One style and why it fits]
- Preset code/source: [Official create URL. Record the decode check.]
- `components.json` and CSS token source: [Paths]
- Installed production components actually used: [Source paths]
- Preserved local modifications: [Paths/summary]
- Palette source: [Brand/product requirement or Neutral fallback because no brand was supplied]
- Typeset use: [Content roles, or not needed]

## Semantic color tokens

| Token | Light value | Dark value | Intended surface/state | Source or reason |
| --- | --- | --- | --- | --- |
| `--background` / `--foreground` | [Actual CSS value] | [Actual CSS value] | [App canvas and text] | [Preset/brand/decision] |
| `--card` / `--card-foreground` | [Actual CSS value] | [Actual CSS value] | [Grouped surface] | [Reason] |
| `--popover` / `--popover-foreground` | [Actual CSS value] | [Actual CSS value] | [Menus/overlays] | [Reason] |
| `--primary` / `--primary-foreground` | [Actual CSS value] | [Actual CSS value] | [Primary action] | [Reason] |
| `--secondary` / `--secondary-foreground` | [Actual CSS value] | [Actual CSS value] | [Secondary action/surface] | [Reason] |
| `--muted` / `--muted-foreground` | [Actual CSS value] | [Actual CSS value] | [Supporting information] | [Reason] |
| `--accent` / `--accent-foreground` | [Actual CSS value] | [Actual CSS value] | [Selected/hover] | [Reason] |
| `--destructive` | [Actual CSS value] | [Actual CSS value] | [Destructive/error] | [Reason] |
| `--border` / `--input` / `--ring` | [Actual CSS value] | [Actual CSS value] | [Boundaries/focus] | [Reason] |
| [Optional semantic status roles] | [Actual CSS value] | [Actual CSS value] | [Success/warning/info] | [Why required] |

## Typography and spacing

| Role | Family | Size | Weight | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- | --- |
| Display/H1 | [Font] | [rem/px] | [number] | [value] | [value] | [Purpose] |
| Heading | [Font] | [rem/px] | [number] | [value] | [value] | [Purpose] |
| Body | [Font] | [rem/px] | [number] | [value] | [value] | [Purpose] |
| Label/control | [Font] | [rem/px] | [number] | [value] | [value] | [Purpose] |
| Caption/data | [Font] | [rem/px] | [number] | [value] | [value] | [Purpose] |

- Language glyph coverage and loaded weights: [Verify Vietnamese if needed]
- Text measure and truncation policy: [Exact widths and rules. Prevent accidental clipping.]
- Spacing tokens: [List actual values, e.g. `--space-2: 0.5rem`]
- Content surface insets: [Semantic token, responsive values, minimum clearances, and variants for edge-to-edge list/table composition]
- Page/container widths: [Actual values]
- Grid and density: [Columns, gaps, stacking behavior]
- Breakpoints: [Actual values and content-driven behavior]
- Scroll ownership: [Document and panel owners by axis; intentional nested controls; bounded Dialog/Sheet body and persistent header/footer composition]
- Scrollbar policy: [Light/Dark thumb and track tokens, owner coverage, native size/input, forced-colors behavior, and where stable gutters apply]
- Textarea growth: [Resizable behavior, maximum block size, and internal overflow behavior]

## Component geometry

| Component family | Height/size | Padding | Icon size and gap | Radius | Focus/interaction notes |
| --- | --- | --- | --- | --- | --- |
| Button | [Actual variants] | [Inline/block] | [Size/gap] | [Token] | [Focus/pressed/disabled/loading] |
| Input/select | [Actual values] | [Inline/block] | [Leading/trailing] | [Token] | [Focus/error/disabled] |
| Navigation | [Row/sidebar/mobile] | [Insets] | [Size/gap] | [Token] | [Active/focus/collapse] |
| Overlay | [Width/min/max] | [Content inset] | [Close/indicator] | [Token] | [Theme/focus/clipping] |
| Table/list/data | [Row height/density] | [Cell inset] | [Alignment] | [Token] | [Selected/empty/loading] |

- Icon library, stroke weight, optical alignment exceptions: [Record specifics]
- Geometry contract: target no more than 1 CSS pixel center delta for geometrically centered icon/container/text/row pairs. Document intentional optical offsets, expected axes, selectors, and measured exceptions.
- Content containment contract: [First/last item and inner-edge clearances for bordered surfaces; documented asymmetry, truncation, and scroll-axis exceptions]
- Floating overlay contract: [Actual primitive and shared collision policy; default 12px viewport clearance, documented 8-11px narrow-viewport exception, anchor gap, boundary, and edge-attached/full-screen exceptions with reasons]
- Spatial integrity evidence: [Playwright selectors, per-edge viewport/anchor/content bounds, runtime-instance inventory, computed positioning styles, scroll-owner/content reachability and clipping checks, theme/locale/viewport matrix, reviewed component screenshots]
- Symmetry and text metrics: [Inline/block padding pairs, icon/text gap, control line-height, SVG baseline handling, repeated-row alignment]
- Elevation/border rules: [Actual token values and where depth is appropriate]
- Intentional platform-native controls: [Which controls, why, and browser evidence]

## State, motion, and themes

- Required control states: default, hover, focus-visible, active, selected, open/closed, disabled, loading, empty, error, success (scope per component).
- System/Light/Dark selector and persistence: [Implementation]
- Theme token source and computed-style expectations: [CSS variables and actual values]
- Overlay/theme inheritance: [Portals and verification]
- Motion: [Named durations and easing. Record whether CSS, tw-animate-css, or Motion owns each animation.]
- Reduced-motion behavior: [Equivalent or immediate state]

## Acceptance

- Visual invariants: [Link to `VISUAL-REQUIREMENTS.md`, or "none supplied"]
- Required routes and viewports: [List]
- Long-text and localization fixtures: [List]
- Screenshot baseline IDs/paths: [Reviewed artifacts]
- Known exceptions: [Reason and affected components]
- Shared component showcase: [Route and production guard]
