# Component Engineering

Use shadcn/ui as the primary component system for a new React/Next.js UI. It provides editable source; inspect and adapt those production components rather than creating parallel copies. In an existing project, retain its compatible established system and shadcn base unless there is a concrete reason to change them.

Before adding or changing a shadcn component, follow [shadcn-ecosystem.md](shadcn-ecosystem.md): inspect `components.json` and installed source, read the official shadcn skill if available, and query the official component docs or CLI. Do not guess APIs from a different base, registry item, or style. Preserve Base UI, Radix UI, or React Aria compatibility as configured.

For each UI requirement, trace the actual production component that renders it. A package, registry listing, showcase mock, or matching DOM node is not proof the intended component or design was implemented.

## Component selection

Prefer the installed, accessible component for Button, Input, Textarea, Select, Combobox, DropdownMenu, Dialog, AlertDialog, Sheet/Drawer, Popover, Tooltip, Checkbox, RadioGroup, Switch, Tabs, Table/Data Table, Date Picker, Toast, Skeleton, and Navigation. Use Select for data choices and DropdownMenu for action menus. Use official grouping and composition patterns, including `FieldGroup`/`Field`, item groups, full Card composition, and `TabsList`, when supported by the project's current shadcn docs and base. Do not build a complex interactive primitive when the current system already supplies it.

Choose by user intent, not by visual similarity: Select/Combobox changes a data value; DropdownMenu exposes actions; RadioGroup or DropdownMenu radio items chooses one persistent preference; Checkbox selects independent items; Switch changes an immediate on/off setting; Tabs changes the visible panel; Accordion discloses content; AlertDialog confirms a consequential action. A compact theme or locale chooser may use DropdownMenu radio items, but form values must remain proper data selectors. Use Badge only for concise, useful state/category information. Use an icon when it identifies an action, object, or state; remove repeated or decorative icons that add no information. Use a card only when it creates a real content grouping or interaction boundary; do not nest surfaces without a usability reason. These are intent rules, not bans on a component or visual pattern.

Native controls are acceptable when accessibility, device behavior, or usability makes them the better choice. Style and inspect them in the real browser so they match the design system.

## Review the actual component

Check the source usage and rendered component. Compare computed token values, `getBoundingClientRect()`, and relevant computed styles with `DESIGN.md`. Verify padding, internal gaps, icon/text spacing, edge insets, control height, typography, radius, focus ring, hover/active/selected state, menu alignment, portal theme, overlay order, clipping, overflow, touch target, and long-content behavior. Check actual background and foreground values; do not infer a neutral-looking interface from `components.json` alone. A dependency in `package.json` does not prove its components are used.

For pixel-level review, record the actual production selector, state, viewport, theme, locale, relevant DESIGN token, and expected bound before asserting geometry. Measure trigger and popup rectangles, their separation on the rendered side, viewport clearance, icon-to-edge inset, icon/text gap, and row alignment. Derive limits from the project contract and observed component composition; do not invent one universal pixel value for every control. Confirm computed popup foreground/background and focus/selection tokens in each theme. Keep geometry assertions for measurable contracts and manually review screenshots for visual balance and craft.

## Alignment and geometry gate

For a component whose design calls for geometric centering, compare `getBoundingClientRect()` centers for the container, SVG, text box, and row content. Target a center delta of **at most 1 CSS pixel** on each applicable axis. Check symmetric computed inline/block padding, icon frame dimensions, text line-height/baseline behavior, `display:block` for SVGs where inline baseline space causes drift, and sibling alignment across repeated rows. Use CSS geometry, not screenshot scaling, as the deterministic measurement source. Optical corrections may differ from mathematical centering only when the icon glyph or typeface warrants it; document the affected component, measured adjustment, and screenshot evidence rather than silently applying a one-off offset.

Do not remove an icon, frame, badge, or other required component to make its alignment defect disappear. Fix its shared layout/composition and retain the intended information and interaction. Mark a deliberate non-centered layout with its rationale so a centering assertion does not reject a valid composition.

Prefer a styled shadcn `Select` for app data selection and `DropdownMenu` for actions. A native control is allowed when its mobile, keyboard, or accessibility behavior is better, but it must be an intentional, documented choice and visually checked in the target browser. Do not allow a raw browser default to slip in accidentally.

For the System / Light / Dark theme choice, prefer a DropdownMenu with a RadioGroup and an unmistakable selected indicator. Ensure keyboard selection and persisted preference work.

Every interactive component needs the relevant default, hover, focus-visible, active, selected, open/closed, disabled, loading, empty, error, and success states. Do not mark a control complete after viewing only its idle state.

Automate deterministic checks where project selectors and tokens are known: route overflow, required target sizes, named controls, computed theme tokens, overlay surface tokens, and approved screenshot baselines. Use [`ui-regression.spec.ts.template`](../assets/ui-regression.spec.ts.template) as a starting point. Mark intentional truncation/native controls explicitly; do not use a generic style heuristic as an aesthetic verdict.

Capture screenshots of the actual production component in representative open, focused, selected, validation, or disabled states—not only full-page views. Keep the trigger and popup relationship visible when reviewing an overlay. Inspect each component screenshot directly; a passing rectangle assertion or generated image file does not establish visual PASS. Capture all materially different theme or locale variants and keep reviewed baselines tied to stable fixtures.

## Development showcase

Create `/dev/ui` or an equivalent development-only preview for CREATE, REBUILD, and substantial shared-system changes. Render actual production components, not mock copies. Cover selected shadcn style and tokens, typography, color roles, controls, menus, dialogs, popovers, tables, navigation, interaction states, empty/loading/error states, and both themes. Verify the route is unavailable in production builds or contains no sensitive test data. Fix systemic defects in the shared component before patching individual pages.
