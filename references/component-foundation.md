# Component Quality Contract Details

## Component Foundation

- Inspect `components.json`, lockfile/dependency graph, Tailwind version, global CSS imports/layers, semantic tokens, local styles, and the actual primitive/component imports. Run `shadcn info --json` where the CLI is available. Installed packages or config labels alone do not prove runtime use.
- Consult the current [official shadcn skill](https://ui.shadcn.com/docs/skills), CLI `docs`, component docs, and registry source for the configured base. Use `add --dry-run` and `add --diff` to compare same-base components. When the project has no clean parity source, generate an isolated reference with the official CLI and matching config. Never bulk-overwrite local source.
- Check the official Tailwind integration and shared CSS. For Tailwind v4, verify `shadcn/tailwind.css` is imported or that the project has tested equivalent mappings. Confirm utilities resolve to the primitive's actual state attributes, including orientation and checked states; inspect generated CSS, layers, computed styles, and rendered states.
- Compare upstream and installed DOM anatomy, attributes, computed styles, geometry, and interactions. Upstream parity means preserving supported behavior and anatomy, not replacing approved brand tokens or meaningful product customizations. Restore omitted or incorrect upstream behavior at the shared source; retain documented custom behavior.
- The configured base must match `components.json`, installed primitives, and source. `base: "radix"` remains Radix; `base: "base"` remains Base UI. Do not change base/style metadata alone, mix primitive APIs, or migrate an existing project just to match a new-project default. Record a migration only when requested and supported by compatibility tests.
- Preserve upstream variants and composition by default. Customize only for a documented product, accessibility, or design-system need. Prefer built-in variants and semantic tokens over local overrides. Review source diffs before accepting CLI output.

## Production Component Lab and Composition

- For a new system or shared-foundation change, use a dev-only `/dev/ui` route or isolated Playwright fixture built from the actual production components. Cover the affected component families, supported sizes/variants, default and meaningful state transitions, and real compositions such as header/body/footer, icon/text lists, nested controls, and overlays. Do not create illustrative component copies.
- Exercise the lab with browser tests in development/CI when the route is excluded from production export. Include pointer and keyboard interaction, computed state styles, part geometry, and screenshots. Verify the lab route and fixtures are absent from production output when they are development-only.
- Follow upstream composition semantics: Select for data values, DropdownMenu for actions, Checkbox for independent selection, RadioGroup for one persistent choice, Switch for immediate on/off settings, and native controls only for an explicit usability or accessibility reason. Preserve required components while fixing them.
