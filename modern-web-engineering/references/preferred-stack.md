# Preferred Stack

Choose technology to fit product behavior. Before implementation, check the official documentation, supported stable/LTS versions, upgrade notes, and provider compatibility for the versions actually selected. Record the check date and unresolved gaps. Do not pin versions in this skill. Stable releases and platform support change.

## Defaults for a new project

| Concern | Preferred choice | Selection rule |
| --- | --- | --- |
| Web framework | Next.js | Use a supported stable/LTS release. Prefer App Router where it fits the product and team. |
| Language | TypeScript | Use strict checking for application code when feasible. |
| Rendering | Static generation/export first | Choose static output when routes/data can be built ahead of time. Use a runtime for dynamic rendering, authenticated server behavior, or APIs. |
| UI components | shadcn/ui | The primary component system. Install or generate only components used by the product. Inspect the resulting source. |
| Styling | Tailwind CSS v4 | Use the official shadcn Tailwind v4 integration and semantic CSS variables for new projects. Keep a compatible existing Tailwind version unless migration is required. |
| Component primitives | Base UI through shadcn/ui | Use Base UI as the new-project default. Preserve the configured Base UI, Radix UI, or React Aria base in an existing project. Do not mix primitive APIs. |
| Typography | Geist | Use the official shadcn font setup. Verify actual language glyph coverage, weights, wrapping, and layout before release. |
| Long-form typography | shadcn/typeset | Use for rendered Markdown, documentation, articles, or other long-form content when its owned CSS file and presets fit the project. |
| Component animation | tw-animate-css | Use for component enter/exit recipes when compatible with the current shadcn setup. Do not add `tailwindcss-animate` as a duplicate. |
| Advanced animation | Motion | Use for gestures, layout transitions, or coordinated state changes. Prefer native CSS and the component animation system for simpler effects. |
| Icons | Lucide | Use icons with a clear affordance or meaning. Keep icon size and alignment systematic. |
| Internationalization | next-intl | Add when the product requires multiple locales or localized routing. Do not impose i18n on a single-language product. |
| Dynamic backend | Convex | Prefer when its reactive document/data model fits the product's queries, mutations, and deployment needs. |
| Relational backend | PostgreSQL, preferably Neon | Prefer for relational constraints, joins, transactions, or SQL ecosystem requirements. Integrate with the selected Next.js runtime. |
| Authentication | Better Auth | Add only when account/session behavior is required. Preserve existing authentication if it works. |
| Authentication UI | Better Auth UI from shadcn registry | Use only with compatible Better Auth and shadcn versions. Verify generated source and upgrade notes. |
| Transactional email | Resend | Use only for product email requirements. Keep API keys server-side. |
| Static hosting | Cloudflare Workers Static Assets | Suitable for generated static output and static assets. Verify routing, headers, and asset behavior. |
| Dynamic hosting | Cloudflare Workers | Select a currently supported Next.js adapter/runtime for required server features. Verify compatibility before adopting or migrating. |
| DNS and domain | Cloudflare | Use when requested or already part of the deployment. Preserve existing DNS and infrastructure decisions. |
| Bot protection | Cloudflare Turnstile | Optional. Always validate each token server-side with Siteverify. The widget alone is not protection. |
| Browser validation | Playwright | Reuse the project's existing browser tooling if equivalent. Add no overlapping automation framework without a clear reason. |
| Design source | `DESIGN.md` | Project design tokens and interface rules live in one maintained source. |
| Agent conventions | `AGENTS.md` | Project instructions should be concise and match actual architecture. |

## Decision process

1. For an existing repository, inspect the manifest, lockfile, framework, runtime, build scripts, tests, and deployment config. Keep a compatible working stack. Do not migrate backend or architecture just to match preferences.
2. For new projects, check official docs for stable support and cross-version compatibility before installing. Prefer the mature, maintained path over a newly released feature without a need.
3. Static-first is not static-only. List required dynamic features (sessions, server actions, APIs, personalization, writes, jobs) and choose a runtime only where needed.
4. Choose Convex **or** PostgreSQL according to the data model, not both by default. Use a relational store for relational integrity and transactions. Use Convex when its reactive model materially simplifies the required application.
5. Reuse existing equivalents. Do not add duplicate UI kits, icon sets, animation engines, ORM/data clients, auth systems, or test frameworks.
6. Before adding a package, verify maintenance, license, security advisories, peer dependencies, supported framework versions, and whether the actual need can be met by existing tools.
7. Do not publish secrets through `NEXT_PUBLIC_*` or other client bundles. Never change authorization or persistence to make visual tests pass.

## Official documentation to re-check

- [Agent Skills specification](https://agentskills.io/specification)
- [Next.js support policy](https://nextjs.org/support-policy), [static exports](https://nextjs.org/docs/app/guides/static-exports), and [deployment](https://nextjs.org/docs/app/getting-started/deploying)
- [shadcn ecosystem reference](shadcn-ecosystem.md), [Next.js installation](https://ui.shadcn.com/docs/installation/next), [components](https://ui.shadcn.com/docs/components), [theming](https://ui.shadcn.com/docs/theming), and [registry](https://ui.shadcn.com/docs/registry)
- [Tailwind CSS v4](https://ui.shadcn.com/docs/tailwind-v4) and [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [shadcn typeset](https://ui.shadcn.com/docs/typeset), [Geist](https://vercel.com/font), [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css), and [next-intl](https://next-intl.dev)
- [Motion documentation](https://motion.dev/docs)
- [Lucide documentation](https://lucide.dev/guide/packages/lucide-react)
- [Convex documentation](https://docs.convex.dev/)
- [Neon documentation](https://neon.com/docs)
- [Better Auth documentation](https://www.better-auth.com/docs), [Better Auth UI](https://better-auth-ui.com/docs)
- [Resend documentation](https://resend.com/docs)
- [Cloudflare Workers static assets](https://developers.cloudflare.com/workers/static-assets/), [Next.js deployment paths](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/), and [Turnstile server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
- [Playwright documentation](https://playwright.dev/docs/intro)

Cloudflare's documented recommended Next.js path can change and may differ between a new app and an existing OpenNext project. Follow the current official framework guide, test the features the product uses, and avoid migrating a working deployment without a concrete requirement.
