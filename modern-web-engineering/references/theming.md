# Theming

Support System, Light, and Dark modes using semantic CSS variables. Light and dark each need intentional surfaces, borders, elevation, focus, and state colors; dark mode is not a mechanical inversion.

- Follow the project’s existing theme strategy and shadcn/ui conventions. Avoid adding a second theme library for one switcher.
- Read the system preference when the user selects System. Persist explicit user choice with the existing preference mechanism.
- Prevent an initial theme flash using the supported framework pattern and test a hard refresh with each preference.
- Apply the theme at a shared root so routes and portal-rendered menus, dialogs, tooltips, and popovers stay synchronized.
- Check contrast, focus, hover, active, selected, disabled, destructive, success, warning, and information states in both modes.
- Do not rely on pure black/white or color alone to communicate state.

Test navigation between pages and the theme menu itself in the browser. Include keyboard interaction and preference persistence in the quality report.
