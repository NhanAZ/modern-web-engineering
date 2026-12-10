# Design Direction

Use design to organize real tasks and content, not to maximize novelty. The default craft is modern functional minimalism: clear hierarchy, purposeful density, precise typography and spacing, semantic color, and responsive interaction. This is a starting point, not a universal page template.

## Choose direction from evidence

Before implementation, capture a short brief in `DESIGN.md`: audience, key tasks, primary content, product character, brand constraints, density, device context, and any approved visual requirements. Identify what the user needs to notice and do first.

Use this decision order:

1. Preserve explicit user requirements and approved brand or reference choices.
2. Follow an established product identity when the task is REFINE or feature work.
3. In CREATE/REBUILD, derive composition, color, typography, and density from the audience, content, and product tasks.
4. When these inputs leave the palette unbranded, use the verified Neutral shadcn preset as the default. Do not automatically introduce forest, sage, mint, olive, emerald, teal, beige, cream, terracotta, or purple-blue colors. Do not ban these colors when a real product input supports them.
5. Record the decision and its source in `DESIGN.md`. Do not choose colors from trend avoidance alone.

## Composition and density

- Start from information hierarchy and relationships, then choose components.
- Use type, alignment, spacing, rules, columns, tables, lists, and imagery where each best serves the content.
- Use a card only when a boundary improves grouping, scanability, or interaction. Do not put every item in a card or nest surfaces without a clear reason.
- Choose a hero structure based on the product and available assets. Centered, split, image-led, or text-led layouts can fit. None is mandatory.
- Keep useful content and actions visible. Do not create blank space, oversized type, extra sections, or decorative elements just to look premium.
- Use familiar patterns where they reduce learning cost. Structural difference is valuable only when it improves the task or identity.

## References and style sources

Use screenshots and products such as shadcn/ui, Geist, Linear, Attio, or Stripe to learn specific qualities: hierarchy, density, alignment, interaction, or craft. Record the aspect borrowed, and adapt it to this product. For user-supplied references, use [visual-references.md](visual-references.md) to distinguish inspiration from acceptance criteria.

Avoid copying full-page compositions, branded palettes, or components wholesale. Do not turn shadcn's default preset into every product's brand. Inspect the project's chosen style and tokens, then give the interface product-specific structure through its information architecture, content, state model, and carefully chosen visual details.
