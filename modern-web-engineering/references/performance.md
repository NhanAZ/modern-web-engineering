# Performance Engineering

Use Core Web Vitals as field targets at the 75th percentile: LCP ≤ 2.5 s, INP ≤ 200 ms, and CLS ≤ 0.1. Separate local laboratory results from real-user field data. One local run does not establish field performance.

- Prefer static rendering when compatible. Keep React client boundaries and hydration limited to genuine interaction needs.
- Optimize image dimensions, formats, loading priority, and responsive variants. Avoid lazy-loading the primary visible image.
- Load only required font weights and subsets. Prevent font swaps from causing major layout shifts. Confirm Vietnamese glyph coverage where needed.
- Avoid unnecessary dependencies, duplicated code, repeated state updates, and expensive rerenders.
- Keep interactions non-blocking. Use browser performance profiles or build reports to find measured bottlenecks.
- Validate with repeatable lab settings and, where deployed, real-user monitoring. Attribute gains only to the evidence collected.

Do not add a performance framework just to report a number. Record the measurement method, route, viewport, environment, and whether it is lab or field data.
