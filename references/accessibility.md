# Accessibility and Responsive Quality

Target WCAG 2.2 AA while preserving a clear visual identity. Validate the actual interface. A checklist or automated scan cannot establish conformance by itself.

- Use semantic landmarks, headings, buttons, links, and form controls. Provide programmatic labels, instructions, and errors.
- Ensure all actions work by keyboard. Show a visible `:focus-visible` state and maintain sensible focus order.
- Give dialogs, menus, tabs, comboboxes, and custom controls correct names, roles, states, and focus behavior. Prefer the accessible project primitive.
- Meet text/non-text contrast needs. Pair color with text or shape for state.
- Support zoom, larger text, long labels, translated content, and validation messages without clipping or horizontal overflow.
- Provide usable touch targets and prevent mobile controls from overlapping or depending on hover.
- Respect reduced motion. Avoid unexpected flashing or forced movement.
- Check mobile, tablet, and desktop widths, including narrow and wide text cases.
- Use the risk-based responsive screenshot review in [browser-validation.md](browser-validation.md) to inspect text expansion and layout changes; screenshots supplement, but do not replace, keyboard and assistive-technology checks.
- Use automated checks as one input. Manually inspect keyboard flow, announcements, contrast, and rendered layout.

Record the routes, viewports, themes, and interaction paths inspected. Mark untested assistive technologies as unverified.
