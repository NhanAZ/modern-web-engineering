# Component Engineering

Use shadcn/ui as the primary component system for a new React/Next.js UI. It provides editable source; inspect and adapt those production components rather than creating parallel copies. In an existing project, retain a compatible established system unless there is a concrete reason to change it.

## Component selection

Prefer the installed, accessible component for Button, Input, Textarea, Select, Combobox, DropdownMenu, Dialog, AlertDialog, Sheet/Drawer, Popover, Tooltip, Checkbox, RadioGroup, Switch, Tabs, Table/Data Table, Date Picker, Toast, Skeleton, and Navigation. Use shadcn Select for data choices and DropdownMenu for action menus. Do not build a complex interactive primitive when the current system already supplies it.

Native controls are acceptable when accessibility, device behavior, or usability makes them the better choice. Style and inspect them in the real browser so they match the design system.

## Review the actual component

Check the rendered component and its source usage. Verify padding, internal gaps, icon/text spacing, edge insets, height, line-height, radius, focus ring, hover/active/selected state, menu alignment, portal theme, overlay order, z-index, clipping, overflow, touch target, and long-content behavior. A dependency in `package.json` does not prove its components are used.

For the System / Light / Dark theme choice, prefer a DropdownMenu with a RadioGroup and an unmistakable selected indicator. Ensure keyboard selection and persisted preference work.

Every interactive component needs the relevant default, hover, focus-visible, active, selected, open/closed, disabled, loading, empty, error, and success states. Do not mark a control complete after viewing only its idle state.

## Development showcase

Create `/dev/ui` or an equivalent development-only preview when it materially helps validate the shared system. Render actual production components, not mock copies. Cover tokens, typography, color roles, buttons, inputs, selects, menus, dialogs, popovers, tables, navigation, interaction states, empty/loading/error states, and both themes. Verify the route is unavailable in production builds or contains no sensitive test data. Fix systemic defects in the shared component before patching individual pages.
