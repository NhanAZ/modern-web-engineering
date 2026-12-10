# Interface anti-slop review

Treat AI-slop observations as review signals, not categorical prohibitions. Evaluate each choice against the product, users, content, brand, accessibility, and approved visual requirements. Keep a familiar or common pattern when it helps people complete the task. Use [writing-style.md](writing-style.md) for project-authored prose and copy.

## Review taxonomy

| Area | Signals to investigate | Root-level correction | Acceptance evidence |
| --- | --- | --- | --- |
| Layout | Centered hero by reflex, oversized headline with an accent word, eyebrow badge, generic feature columns, arbitrary bento layout, fake framed preview, nested cards, section containers around everything, and too much empty or over-dense space. | Reorder content around real user priorities. Use grid, type scale, spacing, dividers, lists, and imagery according to content relationships. Keep cards where they create a useful grouping or interaction boundary. | At target viewports, first-view hierarchy and density match the product brief. Each section has a task or content purpose. Do not hide information merely to copy a reference. |
| Typography | Oversized or uniformly bold text, no hierarchy, arbitrary tracking, decorative uppercase/monospace labels, inconsistent line height, and clipped or unjustifiably truncated text. | Define actual type roles, sizes, weights, line heights, and measures in `DESIGN.md`. Use Geist for UI by default and shadcn/typeset for suitable long-form content. Test real copy and localization. | Headings, controls, body, data, and helper text are distinguishable and proportionate. Long and Vietnamese strings wrap or truncate only as the design specifies. |
| Color and surface | Unrequested purple/blue gradients, forest/sage/mint/olive/emerald/teal, beige/cream/terracotta, neon glow, glass blur, decorative shadows, or low-contrast green/blue casts. | Select color from explicit brand inputs or product context. If none exists, use the verified Neutral preset. Define semantic tokens once and inspect computed `:root`/`.dark` values plus actual rendered surfaces. | Token values and rendered page/sidebars/cards/overlays match `DESIGN.md`. Do not select a palette solely to look trendy or avoid another trend. |
| Decoration | Excessive radius, borders, separators, pills, badges, random icons, emoji as icons, static pulsing indicators, meaningless numbering, parallax, or repeated motion. | Remove elements without an information, action, state, accessibility, or identity role. Animate a status only while it is actually changing. | Every prominent decoration communicates a real role. Static states do not imply live activity. Motion is interruptible and respects reduced motion. |
| Copy | Generic slogans or unsupported claims, repeated heading and subtitle, button instructions repeated beside the button, prompt instructions or implementation notes in the UI, and fake metrics, reviews, or functions. | Follow [writing-style.md](writing-style.md). Keep interface text specific to the task. Mark sample data and simulated actions when people could mistake them for real service behavior. | UI text describes this product and task. Controls perform their stated action. Claims and displayed data have a source or an explicit demo label. |
| Function | Dead buttons, fake search/filter/auth, decorative charts, inert state indicators, arbitrary features, or placeholder data presented as operational truth. | Trace visible actions to state changes, navigation, or a clear disabled/unavailable state. Remove or label nonfunctional demo affordances. | Every enabled action has a tested outcome. Loading, empty, error, and success states correspond to implemented behavior. |

## Enforcement pass

1. Read the product brief, `DESIGN.md`, and any [visual requirements](visual-references.md). Do not use this review to remove a user-approved element.
2. Inventory prominent patterns and classify each as required, useful, decorative-but-purposeful, or unsupported. Investigate unsupported patterns. Do not remove a pattern solely because it appears in this table.
3. Check the shared source of color, typography, card density, and component sizing. Fix repeated causes in tokens or shared components.
4. Use the product's real content or representative fixtures. Check the computed semantic tokens and rendered UI in both themes and responsive browser views.
5. Re-run relevant behavior and screenshot checks. Leave unattempted judgments as TODO and unavailable checks as BLOCKED rather than asserting an aesthetic result.

Do not replace one monoculture with another. Neutral, cardless, editorial, image-led, asymmetric, or highly minimal design can all be wrong for a specific product.
