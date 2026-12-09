# Optional External Skills

Read [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) before installing or invoking a referenced skill. It records reviewed scope, license observations, compatibility, and execution caveats. Recheck upstream before use because source, licenses, dependencies, hooks, and host support can change.

Use external skills as optional specialists, not as a replacement for the master workflow. Load one relevant specialist per phase. Never load several competing design-system skills together. Do not execute an installer, hook, CLI, or script until its source, affected paths, network behavior, and expected side effects have been reviewed. Do not copy their text or source into this repository.

Recommended routing:

- Art direction: Taste Skill or Anthropic Frontend Design, selectively and before implementation.
- Product-app consistency: Interface Design only for interactive product UI, not marketing pages; isolate from legacy visuals during REBUILD.
- Researching patterns or one-component variants: UI/UX Pro Max or Variate only when the project's need justifies their extra tooling.
- Motion: one focused Emil animation skill after the core interface is established.
- Finish/audit: Impeccable or Hallmark, one at a time, after implementation. Inspect and manually judge each result.
- Vercel guidelines: fetch and review the current rule source only when a scoped UI audit benefits from it; use this package's guidance offline.

No optional skill may override the user's brief, project constraints, functional requirements, security, accessibility, or verified evidence. If unavailable, continue with this package’s built-in principles.
