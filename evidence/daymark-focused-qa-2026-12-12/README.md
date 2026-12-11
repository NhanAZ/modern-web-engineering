# Daymark Focused QA Evidence

## Revisions and target

- Modern Web Engineering skill: `93cf5b60f3472c4a0912236df7530287ae30b660`.
- Daymark deployed revision: `b3c39d780025b407fcee3c1085cd174142be071d`.
- GitHub Pages workflow: [run 48892670411](https://github.com/NhanAZ/modern-web-engineering-demo/actions/runs/48892670411), successful build and deploy.
- Production origin: <https://nhanaz.github.io/modern-web-engineering-demo/>.
- Routes compared: `/` and `/dashboard/`.

## Capture and interaction conditions

- Playwright Chromium user agent: `HeadlessChrome/159.0.8154.6` on Windows 10 x64.
- Viewport: 1536 × 900 CSS px; device scale factor 3.
- Each route was checked in Light and Dark themes with pointer-open/hover and keyboard-open states. The radio item remained selected as English.
- Keyboard sequence in Playwright: establish keyboard modality, focus Language, press Enter, inspect the selected `menuitemradio` with `:focus-visible`.
- Pointer sequence in Playwright: click Language, move over the selected row, inspect hover, focus, and computed styles.
- A second manual pass used installed Chrome `159.0.8154.58` on Windows. Pointer-open with the pointer resting on the trigger and Enter-open from the focused trigger were visually checked on the public page and dashboard in Light Mode; Dark Mode was checked on both routes. Browser chrome was not archived because it contains unrelated personal browser UI. The page-only Playwright crops are archived here.
- Language images are readable device-scale crops of the menu and neighboring surface, not full-page screenshots.

## Findings and results

- Cross-route computed style matrix: `language-cross-route-style-matrix.json`.
- The selected item is `aria-checked=true` on both routes. Matched route/theme/interaction captures have equal background, foreground, outline, border, radius, and shadow signatures.
- Light selected-row colors: background `lab(94.2 0 0)`, foreground `lab(7.22637 -0.0000149012 0)`, radius `8px`.
- Dark selected-row colors: background `lab(16.48 0 0)`, foreground `lab(91.88 0.0000298023 -0.0000119209)`, radius `8px`.
- Keyboard focus remains visible in both themes: `2px` solid semantic outline with `3px` offset. Pointer-open on the trigger shows no selected-row outline in the manual Chrome captures; keyboard-open shows the visible outline. Playwright's pointer-hover-row sequence records `hovered=true`, `focused=true`, and `focusVisible=true` together. Treat it as a combined hover/focus state, not as a pure hover-only capture.
- The focused test's deliberate mutation removes the selected row's focus-visible outline and verifies that the computed signature changes. No route-specific styling change was made because matched production states did not reproduce the reported route mismatch.
- Search shortcut uses the shadcn Radix Nova `Kbd` and `KbdGroup` composition with a Lucide Command icon. Optical metrics are in `shortcut-optical-alignment-metrics.json`: Command path ink center delta `0px`, 5px top/bottom clearance in a 20px key; K glyph ink center delta `-0.5px`, 5px/6px clearance. Deliberate `-2px` transforms measured `-2px` and `-2.5px`, outside the ±1px acceptance bound.
- The prior custom keycap baseline (`search-button-before-production.*`) measured a 33.97 × 19px combined keycap and approximately `-1px` command-glyph ink-center delta with 3.5px/5.5px top/bottom clearance. After implementation, Command and K are separate 20 × 20px keys with independently measured visible ink.

## Test status and limitations

- Skill design-system audit: 18/18 Node tests passed, including route parity, common-mode contract, menu item roles, and DOM-versus-glyph measurement mutations.
- Skill Python suite: 31/31 passed. Skill validator: 42 required files, 67 product/quality cases and 12 orchestration cases; `SKILL.md` is 38 lines.
- GitHub Actions run 48892670411: 272 browser tests passed, 6 were skipped; development component foundation lab, scroll-lock tests, static export, Lighthouse CI, and deployment jobs succeeded.
- Lighthouse CI in the same workflow used version 13.8.0 / Chrome 158, with three runs per route on Desktop and Mobile. Desktop category medians were 100/100/100/100 across all eight representative routes. Mobile Performance medians were 100 on landing, dashboard, and sign-in, and 99 on Projects, Tasks, Settings, Vietnamese Projects, and English-UK Settings; the other mobile categories were 100. Mobile LCP ranged 0.90–1.06s, CLS 0, TBT 0.03–0.14s; desktop LCP 0.25–0.29s, CLS 0, TBT 0. CrUX was unavailable; these are lab results. No new PSI web report or dedicated runtime animation trace was run for this focused pass.
- Direct production Playwright focused run: an earlier run passed 2/2. A later repeat passed the Kbd case but the aggregate language matrix timed out at 120 seconds after capturing the landing Light states. The timeout snapshot showed the dashboard theme control as the last active surface and no assertion mismatch. Cause is **NOT VERIFIED**; this means repeatable live-host automation is not a pass. The workflow's 272 tests use the production-equivalent exported build before deployment, not the live Pages origin.
- Fresh [is-agentic.com report](https://is-agentic.com/scan/nhanaz.github.io/modern-web-engineering-demo): 44/100, snapshot 2026-12-11 21:06 UTC. The scan inferred “Docs & content”; selecting the App view displayed the same overall score, with 2/8 Essential and 2/17 App-recommended checks passed. This report is agent-readiness evidence, not evidence for visual correctness. Its navigation/content findings were not changed as part of this focused visual task.
- No controlled with-skill/without-skill agent behavioral evaluation was run for this revision. These implementation and tool tests do not establish general skill effectiveness.
