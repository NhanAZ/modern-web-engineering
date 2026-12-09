# Anti-Slop Review

Treat AI-slop observations as review signals, not categorical prohibitions. Evaluate each choice against the product, users, content, brand, accessibility, and approved visual requirements. Keep a familiar or common pattern when it helps people complete the task.

## Review taxonomy

| Area | Signals to investigate | Root-level correction | Acceptance evidence |
| --- | --- | --- | --- |
| Layout | Centered hero by reflex; oversized headline with an accent word; eyebrow badge; generic feature columns; arbitrary bento layout; fake framed preview; nested cards; section containers around everything; too much empty or over-dense space. | Reorder content around real user priorities. Use grid, type scale, spacing, dividers, lists, and imagery according to content relationships. Keep cards where they create a useful grouping or interaction boundary. | At target viewports, first-view hierarchy and density match the product brief; each section has a task or content purpose; no information is hidden merely to copy a reference. |
| Typography | Oversized or uniformly bold text; no hierarchy; arbitrary tracking; decorative uppercase/monospace labels; inconsistent line height; clipped or unjustifiably truncated text. | Define actual type roles, sizes, weights, line heights, and measures in `DESIGN.md`. Use Geist for UI by default and shadcn/typeset for suitable long-form content. Test real copy and localization. | Headings, controls, body, data, and helper text are distinguishable and proportionate; long and Vietnamese strings wrap or truncate only by documented design. |
| Color and surface | Unrequested purple/blue gradients, forest/sage/mint/olive/emerald/teal, beige/cream/terracotta, neon glow, glass blur, decorative shadows, or low-contrast green/blue casts. | Select color from explicit brand inputs or product context. If none exists, use the verified Neutral preset. Define semantic tokens once and inspect computed `:root`/`.dark` values plus actual rendered surfaces. | Token values and rendered page/sidebars/cards/overlays match `DESIGN.md`; no palette is selected solely to look trendy or to avoid another trend. |
| Decoration | Excessive radius, borders, separators, pills, badges, random icons, emoji as icons, static pulsing indicators, meaningless numbering, parallax, or repeated motion. | Remove elements without an information, action, state, accessibility, or identity role. Animate a status only while it is actually changing. | Every prominent decoration communicates a real role; static states do not imply live activity; motion is interruptible and respects reduced motion. |
| Copy | Generic slogans or unsupported superlatives (for example, “elevate” or “supercharge” used without specific meaning); repeated heading/subtitle; button instructions restated beside the button; prompt instructions or implementation notes leaking into UI; fake metrics, reviews, or claims. | Replace with concise, specific product language. Keep explanation only where it helps a decision or recovery. Distinguish sample/demo data from real product data. Do not ban individual words when they accurately describe the product. | UI text describes this product and task; controls perform their stated action; claims and displayed data have a source or an explicit demo label. |
| Function | Dead buttons, fake search/filter/auth, decorative charts, inert state indicators, arbitrary features, or placeholder data presented as operational truth. | Trace visible actions to state changes, navigation, or a clear disabled/unavailable state. Remove or label nonfunctional demo affordances. | Every enabled action has a tested outcome; loading/empty/error/success states correspond to implemented behavior. |

## Enforcement pass

1. Read the product brief, `DESIGN.md`, and any [visual requirements](visual-references.md). Do not use this review to remove a user-approved element.
2. Inventory prominent patterns and classify each as required, useful, decorative-but-purposeful, or unsupported. Investigate unsupported patterns; do not remove solely because they appear in this table.
3. Check the shared source of color, typography, card density, and component sizing. Fix repeated causes in tokens or shared components.
4. Use the product's real content or representative fixtures. Check the computed semantic tokens and rendered UI in both themes and responsive browser views.
5. Re-run relevant behavior and screenshot checks. Record unresolved judgments as NOT VERIFIED rather than asserting an aesthetic result.

Do not replace one monoculture with another. Neutral, cardless, editorial, image-led, asymmetric, or highly minimal design can all be wrong for a specific product.
