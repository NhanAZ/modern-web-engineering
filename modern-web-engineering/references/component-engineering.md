# Component Engineering

Use shadcn/ui as the primary component system for a new React/Next.js UI. It provides editable source. Inspect and adapt those production components rather than creating parallel copies. In an existing project, retain its compatible established system and shadcn base unless there is a concrete reason to change them.

Before adding or changing a shadcn component, follow [shadcn-ecosystem.md](shadcn-ecosystem.md): inspect `components.json` and installed source, read the official shadcn skill if available, and query the official component docs or CLI. Do not guess APIs from a different base, registry item, or style. Preserve Base UI, Radix UI, or React Aria compatibility as configured.

For each UI requirement, trace the actual production component that renders it. A package, registry listing, showcase mock, or matching DOM node is not proof the intended component or design was implemented.

## System-wide defect resolution

For every reported UI defect, use this sequence: **Identify → Trace Root Cause → Find All Affected Instances → Fix Shared Foundation → Verify All Instances → Prevent Regression.** Start with the rendered symptom, then trace its route and state to the shared component, primitive, token, and CSS rules. Search all source call sites and local overrides. Count repeated data rows across pagination pages and materially distinct filters, plus affected tabs/views, dialogs, routes, and responsive variants. Drive the UI to expose later pages and states before closing the inventory. Cover repeated states by risk when they share the same implementation; the first viewport or supplied screenshot is not the scope boundary.

Fix the shared wrapper or primitive when it owns the defect. Use local overrides only when a specific instance requires different behavior; document the reason and add a test for that exception. Regression coverage must enumerate all affected runtime instances and fail when the defect returns. A passing test for one representative component does not cover sibling instances or variants.

For deployed fixes, verify which commit the deployment workflow built, then exercise the affected interactions against the live URL. Record the source commit, deployment run, production routes, and measured results. Do not infer production state from a successful local build or an older deployment.

## Component selection

Prefer the installed, accessible component for Button, Input, Textarea, Select, Combobox, DropdownMenu, Dialog, AlertDialog, Sheet/Drawer, Popover, Tooltip, Checkbox, RadioGroup, Switch, Tabs, Table/Data Table, Date Picker, Toast, Skeleton, and Navigation. Use Select for data choices and DropdownMenu for action menus. Use official grouping and composition patterns, including `FieldGroup`/`Field`, item groups, full Card composition, and `TabsList`, when supported by the project's current shadcn docs and base. Do not build a complex interactive primitive when the current system already supplies it.

Choose by user intent, not visual similarity. Use Select or Combobox for a data value, DropdownMenu for actions, and RadioGroup or dropdown radio items for one persistent preference. Use Checkbox for independent selections, Switch for immediate on/off settings, Tabs for visible panels, Accordion for disclosure, and AlertDialog for consequential actions. A compact theme or locale chooser may use dropdown radio items. Form values still need data selectors. Use Badge only for useful state or category information. Use icons to identify actions, objects, or states. Remove repeated or decorative icons that add no information. Use cards only for real content groupings or interaction boundaries. Do not nest surfaces without a usability reason. These are intent rules, not bans on components or visual patterns.

Native controls are acceptable when accessibility, device behavior, or usability makes them the better choice. Style and inspect them in the real browser so they match the design system.

## Review the actual component

Check the source usage and rendered component. Compare computed token values, `getBoundingClientRect()`, and relevant computed styles with `DESIGN.md`. Verify padding, internal gaps, icon/text spacing, edge insets, control height, typography, radius, focus ring, hover/active/selected state, menu alignment, portal theme, overlay order, clipping, overflow, touch target, and long-content behavior. Check actual background and foreground values. A dependency in `package.json` does not prove its components are used.

For pixel-level review, record the actual production selector, state, viewport, theme, locale, relevant DESIGN token, and expected bound before asserting geometry. Measure trigger and popup rectangles, their separation on the rendered side, viewport clearance, icon-to-edge inset, icon/text gap, and row alignment. Derive limits from the project contract and observed component composition. Do not invent one universal pixel value for every control. Confirm computed popup foreground/background and focus/selection tokens in each theme. Keep geometry assertions for measurable contracts. Manually review screenshots for visual balance and craft.

## Alignment and geometry gate

Run this gate after any component, CSS, token, typography, or layout change that can move UI geometry. Inventory every affected shared instance and state before fixing. Compare `getBoundingClientRect()` centers for the host and rendered interior, not only the outer component: radio indicator and dot, checkbox mark, switch thumb, slider thumb and track/range, button SVG, badge label, avatar fallback/initials, and any product-specific indicator or glyph. Target a center delta of **at most 1 CSS pixel per applicable axis**.

Trace `data-*` state attributes to the configured primitive before styling; do not transfer Base UI selectors to a Radix project or migrate an established primitive family to hide a defect. Record relevant DOM attributes and inspect computed `position`, `display`, `transform`/`translate`, `margin`, `padding`, `gap`, `line-height`, `vertical-align`, and colors. Trace inherited styles to the exact ancestor selector. Check subpixel rectangles at the intended browser zoom and representative device-pixel ratios. Verify final interaction states after transitions settle. Measure color contrast against the rendered surface in each theme.

Add a Playwright regression that fails when the measured interior is missing, the state styling no longer matches the configured primitive, or a documented geometry bound is exceeded. Exercise all affected rendered instances, themes, and materially different variants; do not infer coverage from one representative. Use CSS geometry, not screenshot scaling, as the deterministic measurement source. Then capture focused component screenshots and directly inspect them for optical balance, text baseline, icon stroke, and clipping. Optical corrections may differ from mathematical centering when the glyph or typeface warrants it; document the component, reason, measured adjustment, and screenshot evidence rather than silently applying an offset.

Do not remove an icon, frame, badge, or other required component to make its alignment defect disappear. Fix its shared layout/composition and retain the intended information and interaction. Mark a deliberate non-centered layout with its rationale so a centering assertion does not reject a valid composition.

Prefer a styled shadcn `Select` for app data selection and `DropdownMenu` for actions. A native control is allowed when its mobile, keyboard, or accessibility behavior is better, but it must be an intentional, documented choice and visually checked in the target browser. Do not allow a raw browser default to slip in accidentally.

Keep Select popups outside their triggers by default. With shadcn's Radix base, use `position="popper"` and a shared side offset, with collision handling enabled. With Base UI, use `alignItemWithTrigger={false}` on the Select positioner and configure `side`, `align`, `sideOffset`, and collision behavior for the project. Official shadcn documents that `item-aligned` and Base UI's default `alignItemWithTrigger` intentionally place the selected item over the trigger. Use that mode only when the product explicitly requires it, document the exception, and write a test for its intended geometry. Do not let a primitive default silently define product positioning. See the official [Radix Select](https://ui.shadcn.com/docs/components/radix/select) and [Base UI Select](https://ui.shadcn.com/docs/components/base/select) guidance.

For the System / Light / Dark theme choice, prefer a DropdownMenu with a RadioGroup and an unmistakable selected indicator. Ensure keyboard selection and persisted preference work.

Every interactive component needs the relevant default, hover, focus-visible, active, selected, open/closed, disabled, loading, empty, error, and success states. Do not mark a control complete after viewing only its idle state.

Automate deterministic checks where project selectors and tokens are known. Check route overflow, required target sizes, named controls, computed theme tokens, overlay surface tokens, and approved screenshot baselines. Use [`ui-regression.spec.ts.template`](../assets/ui-regression.spec.ts.template) as a starting point. Mark intentional truncation and native controls explicitly. Do not use a generic style heuristic as an aesthetic verdict.

Capture screenshots of the actual production component in representative open, focused, selected, validation, or disabled states. Do not rely only on full-page views. Keep the trigger and popup relationship visible when reviewing an overlay. Inspect each component screenshot directly. A passing rectangle assertion or generated image file does not establish visual PASS. Capture materially different theme or locale variants and keep reviewed baselines tied to stable fixtures.

## Development showcase

Create `/dev/ui` or an equivalent development-only preview for CREATE, REBUILD, and substantial shared-system changes. Render actual production components, not mock copies. Cover selected shadcn style and tokens, typography, color roles, controls, menus, dialogs, popovers, tables, navigation, interaction states, empty/loading/error states, and both themes. Verify the route is unavailable in production builds or contains no sensitive test data. Fix systemic defects in the shared component before patching individual pages.
