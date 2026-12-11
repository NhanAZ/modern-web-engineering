# shadcn/ui Ecosystem

Use shadcn/ui as the implementation system for new React interfaces. Its CLI adds editable source to the application. The installed components and `components.json` define project context, not a generic runtime package API.

## Technical authority

For component APIs, composition, styling, theming, and presets, use this order:

1. Inspect the project's `components.json`, installed component source, aliases, package manager, and local modifications.
2. If the official [shadcn skill](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn) is available, read it and only the relevant linked rule files for the task.
3. Verify current APIs in the official [component docs](https://ui.shadcn.com/docs/components), [CLI docs](https://ui.shadcn.com/docs/cli), and relevant official docs linked below. Use the official MCP when it is already configured and useful.
4. Use this skill for product intent, architecture decisions, design review, and validation. When its general advice differs from a current shadcn API, follow the official API and keep the product-quality goals.

The optional shadcn skill is not a hard dependency. Do not install it or an MCP server automatically. If it is absent, use the project's package runner with `shadcn info --json` and `shadcn docs <component>` when the CLI is available. Otherwise, consult the official documentation directly.

## Before adding or changing components

1. Read `components.json` and run `shadcn info --json` from the correct package/workspace when available. Identify `base`, Tailwind version, framework, aliases, CSS token file, icon library, and installed component paths.
2. Inspect the actual component implementation and usages. Do not infer the available API from a dependency name or from another project.
3. Query `shadcn docs <component>` and open its official API/example references. Use `shadcn search` to discover official registry items and `shadcn view` to inspect source before adding it. Select the package runner from the existing `packageManager` field or lockfile.
4. Prefer existing installed components and built-in variants. Add only needed components. Do not bulk-install the catalog by habit. Review generated files, imports, dependencies, composition, and local changes before proceeding.
5. Preserve the configured component base. `base` means Base UI, `radix` means Radix UI, and `aria` means React Aria. Their triggers and props differ. Use the configured Base UI `render` pattern or Radix `asChild` pattern as documented. Never guess or mix them. Treat a style name such as `radix-nova` as evidence to verify against CLI output and installed imports, not a reason to change the base.

When no CLI or MCP is available, the current component documentation remains authoritative. Never invent a component API or copy examples without checking their base and project aliases.

## Scoped upstream discovery and reuse

For substantive UI work, inventory only the in-scope routes, layouts/sections, shared component families, controls/forms, data displays/charts, important states, and project utilities. Inspect the running project and installed source before looking for replacements. In **AUDIT**, discover and compare without changing the application.

Search relevant official component docs, examples, registry items, blocks, and chart patterns; inspect source with the official Skill/CLI when available. Do not crawl the catalog. For each decision that materially affects implementation, keep a compact record of the current pattern, official candidate and source URL/registry item, base/API and dependency compatibility, decision, and reason. Use **REUSE**, **ADOPT**, **COMPOSE**, **UPDATE**, **KEEP CUSTOM**, or **BUILD CUSTOM**. A custom pattern is valid when official pieces do not meet the product behavior or composition need; do not replace working product UI merely because a block exists.

Scope discovery by mode: **CREATE** covers the requested product routes and sections; **REFINE** covers changed surfaces and shared dependencies; **REDESIGN** covers the affected presentation; **REBUILD** derives reusable behavior from the functional specification while creating a fresh presentation; **AUDIT** remains read-only and limited to the requested scope.

Before accepting substantive UI work, reconcile the in-scope inventory with implementation: mark planned pieces implemented, intentionally omitted, or unresolved; check whether a relevant upstream candidate was missed and whether custom code or dependencies remain justified. Verify candidates against the configured base and project compatibility. Use `shadcn add <item> --dry-run` and `--diff` for comparison only; review every diff and preserve local behavior. Do not apply changes during AUDIT.

## Official default preset

For a **new** project without supplied brand requirements or an existing design system, start with Base UI, Nova, Neutral base color, Neutral theme, Geist, Lucide, default radius, and subtle menu accent. The official builder generated the current preset in `assets/shadcn-default-preset.json`. The official CLI decoded the code and confirmed its values on 2026-12-10 with shadcn CLI 4.24.1. Base and template are explicit CLI options and are not encoded in the preset code. The Neutral preset does not override an approved product palette or user-provided brand.

For a new Next.js app, use the configured project package runner and the recorded code. The preset already owns its style, colors, font, icon, radius, and menu selections; pass the template and Base UI library separately. Do not layer duplicate preset-managed flags or configuration on top. If a real product requirement changes those choices, generate and decode a new preset through the official builder and CLI:

```bash
npx shadcn@latest init --name my-app --template next --base base --preset b2fA
```

Substitute `pnpm dlx`, `bunx --bun`, or another supported runner according to the project. Before applying a saved or user-supplied code, decode it with `shadcn preset decode <code> --json`. Use `shadcn preset url <code>` or `preset open` to inspect or share it. Never hand-encode a preset or construct a preset URL from assumptions. Refresh the saved artifact through the official builder and CLI if its options or code version have changed.

In an existing project, preserve its base, compatible style, and component source. Do not run `init`, `apply`, or an overwrite operation until the current config and affected files are understood. Review diffs and preserve local component changes.

For Tailwind v4, compare the global stylesheet with the current official integration. A standard shadcn setup imports `shadcn/tailwind.css` after `tailwindcss`; that file supplies shared state and orientation variants. Confirm the import or a tested equivalent exists, then inspect compiled selectors against the actual primitive attributes. Do not assume an arbitrary `data-*` Tailwind selector maps Radix `data-state` or `data-orientation`.

## Official visual styles

shadcn currently lists these eight visual styles. A style changes component recipes and composition as well as surface tokens. Do not assume that changing only a root radius or color can reproduce a style. These profiles summarize the official style CSS and are selection cues, not fixed aesthetic rules. Check the current [style sources](https://github.com/shadcn-ui/ui/tree/main/apps/v4/registry/styles) and preview the components when selecting one.

| Style | Typical geometry, type, and density | Good starting fit |
| --- | --- | --- |
| **Nova** | Compact and restrained spacing. Rounded controls with relatively light surfaces. | Modern product UI with a balanced, efficient density. Default for new projects. |
| **Vega** | Familiar, balanced control sizing and moderate rounding. Elevation remains restrained. | Conventional product and admin interfaces where neutral geometry should recede. |
| **Maia** | More generous padding and larger rounded surfaces. Soft elevation is more visible. | Spacious interfaces that benefit from a softer, more open rhythm. |
| **Lyra** | Sharp or square edges, compact type, and a technical, boxy treatment. | Technical tools where precise, hard-edged geometry supports the product. |
| **Mira** | Smaller type and tighter control sizing for higher information density. | Dense data interfaces where compactness remains readable. |
| **Luma** | Softer, rounder surfaces with more visible elevation and breathing room. | Interfaces that need a warmer, more tactile surface treatment. |
| **Rhea** | Rounded surfaces with tighter spacing and a more compact composition than Luma. | Dense product screens that still need a soft visual character. |
| **Sera** | Square geometry and typographic emphasis, including tracked uppercase labels. | Editorial or strongly typographic interfaces with deliberate contrast. |

Pick one style for the project and record why in `DESIGN.md`. A user request or established product identity may justify another official style. Do not combine style recipes ad hoc or make every product look like the shadcn preview. A style choice is not a color strategy: derive semantic color tokens from approved brand/product context, and use Neutral only as the unbranded fallback.

## Styling and composition checks

- Prefer the component's built-in variant and size, then semantic CSS tokens, then a documented shared component change. Use `className` mainly for layout. Do not override component colors and typography page by page.
- Use semantic tokens such as `bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`, `border-input`, and `ring-ring`. Avoid manual light/dark color pairs when the shared tokens already express the role.
- Use the project's `cn()` helper for conditional classes. Prefer `gap-*`, `size-*` for equal dimensions, and `truncate`. Avoid `space-x-*`, `space-y-*`, and manually duplicated component CSS when the current official conventions support the equivalent.
- Use official grouping and composition (for example, `FieldGroup`/`Field`, item groups, full Card composition, and `TabsList`). Give Dialog, Sheet, and Drawer an accessible title. Use the toast implementation appropriate to the project base.
- Let overlay primitives manage their stacking. Inspect trigger insets, icon spacing, alignment, focus, keyboard behavior, portals, theme inheritance, dismissal, and clipping in the browser.
- Compare actual `:root` and `.dark` CSS variables and computed component surfaces with `DESIGN.md`. `components.json` records setup but does not prove the rendered palette or theme is correct.
- Check [Tailwind v4 integration](https://ui.shadcn.com/docs/tailwind-v4) before new Tailwind setup. Keep a compatible existing Tailwind version rather than forcing a migration.

## Official source map

- [shadcn website](https://ui.shadcn.com) and [components](https://ui.shadcn.com/docs/components)
- [Create/preset builder](https://ui.shadcn.com/create) and [Next.js installation](https://ui.shadcn.com/docs/installation/next)
- [Official shadcn skill](https://ui.shadcn.com/docs/skills) and [skill source](https://github.com/shadcn-ui/ui/tree/main/skills/shadcn)
- [Typography](https://ui.shadcn.com/docs/typeset), [theming](https://ui.shadcn.com/docs/theming), [dark mode](https://ui.shadcn.com/docs/dark-mode), and [Tailwind v4](https://ui.shadcn.com/docs/tailwind-v4)
- [CLI](https://ui.shadcn.com/docs/cli), [MCP](https://ui.shadcn.com/docs/mcp), [registry](https://ui.shadcn.com/docs/registry), [blocks](https://ui.shadcn.com/blocks), and [changelog](https://ui.shadcn.com/docs/changelog)

Recheck the live source when framework setup, component APIs, preset options, or style availability matters. Do not copy the upstream skill into this repository. It is maintained separately and has its own source and license terms.
