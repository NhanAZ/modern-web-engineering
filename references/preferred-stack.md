# Preferred Stack

Choose technology to fit product behavior. New projects default to the least-runtime profile that satisfies requirements. Before implementation, check official documentation, supported stable/LTS versions, upgrade notes, and provider compatibility for the versions actually selected. Record the check date and unresolved gaps. Do not pin versions in this skill. Stable releases and platform support change.

## Architecture profiles

Choose exactly one profile independently of CREATE, REFINE, REDESIGN, REBUILD, or AUDIT. The profile describes where application behavior runs; it does not prescribe a visual or product scope. Record the profile and its runtime/data boundaries in the quality report or existing project architecture notes.

| Profile | Use when | Runtime boundary |
| --- | --- | --- |
| **STATIC** (default for new projects) | Pages and data can be produced at build time, and no required behavior needs a server or managed runtime. | Pre-render HTML, CSS, JavaScript, and assets. Do not add a server, database, or authentication by default. Client-side interactions and build-time data remain valid. |
| **HYBRID** | The frontend can be static or mostly pre-rendered but required behavior uses external APIs, managed services, or a backend-as-a-service. | Keep UI delivery static where compatible; verify API availability, CORS, client-safe configuration, provider auth, and where secrets or privileged writes are enforced. Use a server endpoint only when the provider cannot safely perform that work. |
| **FULL-STACK** | Requirements need server-only logic, protected secrets, server authorization, dynamic rendering, application APIs/actions, persistent transactional writes, or server jobs. | Select a supported dynamic runtime and only the data/auth/email services required by the product. Keep secrets and authorization on trusted server boundaries. |

Choose the least runtime that meets the actual product requirements. A requested server feature can make a route or service dynamic without requiring every page to abandon static rendering. Do not migrate a working application to STATIC just because it is the default for new projects.

## Defaults for a new project

| Concern | Preferred choice | Selection rule |
| --- | --- | --- |
| Web framework | Next.js | Use a supported stable/LTS release. Prefer App Router where it fits the product and team. |
| Language | TypeScript | Use strict checking for application code when feasible. |
| Rendering | Static generation/export first | Select STATIC when all required behavior fits build-time output; select HYBRID for required external/managed services; select FULL-STACK for server-only behavior. Use static output for compatible routes even in a dynamic application. |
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
| Static hosting | GitHub Pages or Cloudflare Workers Static Assets | Suitable for generated static output. Verify route refresh/fallback, base paths, assets, headers, and image behavior. Do not use a static host for server runtime requirements. |
| Dynamic hosting | Vercel for conventional Next.js; Cloudflare Workers when its supported path fits | Check the current official compatibility and maturity status before choosing. Cloudflare currently recommends vinext for Next.js on Workers, but labels vinext beta; assess that risk and run its compatibility check before adoption. |
| Source control and CI/CD | GitHub and GitHub Actions | Preserve current repository/workflows. Verify permissions, secrets, build artifact, deployment source revision, and avoid overwriting unrelated Pages deployments. |
| DNS and domain | Cloudflare | Use when requested or already part of the deployment. Preserve existing DNS and infrastructure decisions. |
| Bot protection | Cloudflare Turnstile | Optional. Always validate each token server-side with Siteverify. The widget alone is not protection. |
| Browser validation | Playwright | Reuse the project's existing browser tooling if equivalent. Add no overlapping automation framework without a clear reason. |
| Design source | `DESIGN.md` | Project design tokens and interface rules live in one maintained source. |
| Agent conventions | `AGENTS.md` | Project instructions should be concise and match actual architecture. |

## Decision process

1. For an existing repository, inspect the manifest, lockfile, framework, runtime, build scripts, tests, and deployment config. Keep a compatible working stack and identify its actual profile. Do not migrate backend or architecture just to match preferences.
2. For new projects, check official docs for stable support and cross-version compatibility before installing. Prefer the mature, maintained path over a newly released feature without a need.
3. List required dynamic features (sessions, server actions, APIs, personalization, writes, jobs) and choose STATIC, HYBRID, or FULL-STACK accordingly. Static-first is not static-only.
4. Verify the exact deployment target. For Next.js static export, confirm supported features, direct route refresh/fallback, `basePath`/trailing-slash behavior, asset URLs, image optimization, environment variables, and the absence of runtime-only APIs. For HYBRID, also verify provider CORS, auth boundaries, public versus secret configuration, and failure states. For FULL-STACK, verify runtime/adapter support, secrets, server authorization, and deploy-time configuration.
5. Choose Convex **or** PostgreSQL according to the data model, not both by default. Use a relational store for relational integrity and transactions. Use Convex when its reactive model materially simplifies the required application.
6. Reuse existing equivalents. Do not add duplicate UI kits, icon sets, animation engines, ORM/data clients, auth systems, or test frameworks.
7. Before adding a package, verify maintenance, license, security advisories, peer dependencies, supported framework versions, and whether the actual need can be met by existing tools.
8. Do not publish secrets through `NEXT_PUBLIC_*` or other client bundles. Never change authorization or persistence to make visual tests pass.

## Official documentation to re-check

- [Agent Skills specification](https://agentskills.io/specification)
- [Next.js support policy](https://nextjs.org/support-policy), [static exports](https://nextjs.org/docs/app/guides/static-exports), and [deployment](https://nextjs.org/docs/app/getting-started/deploying)
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [GitHub Actions deployment](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [Vercel for Next.js](https://vercel.com/docs/frameworks/nextjs), and [Cloudflare Next.js on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/)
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

Cloudflare's documented recommended Next.js path can change and may differ between a new app and an existing project. As checked on 2026-12-10, Cloudflare recommends vinext as the default Workers path and labels vinext beta. Run its compatibility check, review its feature dashboard and beta risk, and avoid migrating a working deployment without a concrete requirement. Recheck the [official guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) when choosing a runtime.
