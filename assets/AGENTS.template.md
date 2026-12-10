# Project Agent Instructions

## Product and architecture

- Product purpose: [Short description]
- Architecture profile: [STATIC / HYBRID / FULL-STACK and runtime boundary]
- Framework/runtime: [Current supported stack and deployment model]
- Route and data boundaries: [Where pages, API contracts, and persistence live]
- Authentication/authorization: [Existing implementation and server enforcement]

## Project conventions

- Read `DESIGN.md` before making visual changes.
- Treat approved user requirements and visual invariants as acceptance criteria. Do not weaken them in a plan rewrite or replace them with a convenient interpretation.
- For shadcn work, inspect `components.json`, installed component source, and `shadcn info --json`. Read the official component docs for the configured base before changing APIs.
- Preserve the current shadcn base and style. Use the Base UI `render` or Radix `asChild` pattern documented for the project. Do not mix examples from another base.
- Preserve existing API contracts, data integrity, authorization, and uncommitted user work.
- Use the current component system and tokens. Do not add overlapping libraries without a concrete need.
- Do not choose a generic palette or page pattern by default. Use the verified Neutral preset only if no product/brand direction exists. Verify actual computed tokens and rendered surfaces.
- Put user-facing copy in the requested product language. Keep code and project documentation in English unless the repository has an established convention.
- Before creating, editing, reviewing, translating, or generating human-facing content, read the canonical `modern-web-engineering/references/writing-style.md` from the installed skill. Preserve product facts, technical syntax, and locale contracts. Treat AI-slop patterns as editorial signals, not authorship evidence.
- Validate behavior and visuals separately in a browser. Visual PASS requires inspected rendered screenshots. Report BLOCKED or NOT VERIFIED accurately.

## Useful commands

- Development: `[command]`
- Build: `[command]`
- Lint: `[command]`
- Type-check: `[command]`
- Relevant tests: `[command]`

## Known constraints

- [Deployment, compatibility, data handling, or workflow constraints]
