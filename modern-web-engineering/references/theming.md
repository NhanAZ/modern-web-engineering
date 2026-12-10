# Theming

Use the project's shadcn semantic CSS variables as the shared theme API. Support System, Light, and Dark modes unless a documented product constraint rules one out. Light and dark each need intentional surfaces, borders, elevation, focus, and state colors. Dark mode is not a mechanical inversion. Do not assume the default preset, a class name, or `components.json` proves either theme is visually correct.

- Follow the official shadcn theming docs and the project's existing provider strategy. Avoid adding a second theme library for one switcher.
- Read the system preference when the user selects System. Persist explicit user choice with the existing preference mechanism.
- For Sonner, pass the resolved application theme (not an omitted prop that falls back to Light); verify that already-visible toasts track Light/Dark/System changes, including OS changes while System is selected.
- Prevent an initial theme flash using the supported framework pattern and test a hard refresh with each preference.
- Use semantic roles such as `background`, `foreground`, `card`, `popover`, `primary`, `muted`, `accent`, `destructive`, `border`, `input`, and `ring`. Extend them for product-specific status roles only when needed. Apply the theme at a shared root so routes and portal-rendered menus, dialogs, tooltips, and popovers stay synchronized.
- Avoid page-level hard-coded colors or manual `dark:` pairs when the semantic token already covers the role.
- Check contrast, focus, hover, active, selected, disabled, destructive, success, warning, and information states in both modes.
- Read computed `--background`, `--foreground`, `--card`, `--popover`, `--border`, and status variables in each mode. Compare representative surfaces to `DESIGN.md`. Inspect actual page, sidebar, menu, dialog, tooltip, toast, and portal-rendered colors in screenshots. For an unbranded project, use Neutral. Do not force or forbid a brand palette.
- Do not rely on pure black/white or color alone to communicate state.

Test navigation between pages and the theme menu itself in the browser. Include keyboard interaction and preference persistence in the quality report.
