# Project Agent Instructions

## Product and architecture

- Product purpose: [Short description]
- Framework/runtime: [Current supported stack and deployment model]
- Route and data boundaries: [Where pages, API contracts, and persistence live]
- Authentication/authorization: [Existing implementation and server enforcement]

## Project conventions

- Read `DESIGN.md` before making visual changes.
- Treat approved user requirements and visual invariants as acceptance criteria. Do not weaken them in a plan rewrite or replace them with a convenient interpretation.
- For shadcn work, inspect `components.json`, installed component source, and `shadcn info --json`; read the official component docs for the configured base before changing APIs.
- Preserve the current shadcn base and style. Use the Base UI `render` or Radix `asChild` pattern documented for the project; do not mix examples from another base.
- Preserve existing API contracts, data integrity, authorization, and uncommitted user work.
- Use the current component system and tokens. Do not add overlapping libraries without a concrete need.
- Do not choose a generic palette or page pattern by default. Use the verified Neutral preset only if no product/brand direction exists; verify actual computed tokens and rendered surfaces.
- Put user-facing copy in the requested product language. Keep code and project documentation in English unless the repository has an established convention.
- Validate behavior and visuals separately in a browser. Visual PASS requires inspected rendered screenshots; report BLOCKED or NOT VERIFIED accurately.

## Useful commands

- Development: `[command]`
- Build: `[command]`
- Lint: `[command]`
- Type-check: `[command]`
- Relevant tests: `[command]`

## Known constraints

- [Deployment, compatibility, data handling, or workflow constraints]
