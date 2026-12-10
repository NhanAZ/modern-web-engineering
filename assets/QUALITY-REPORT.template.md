# Quality Report

- Project: [Name]
- Mode: [CREATE / REFINE / REDESIGN / REBUILD / AUDIT]
- Architecture profile: [STATIC / HYBRID / FULL-STACK; runtime and provider boundary]
- Date: [YYYY-MM-DD]
- Changes: [Concise summary]
- Design source: [Path to DESIGN.md]
- Visual requirements: [Path to VISUAL-REQUIREMENTS.md or none supplied]
- shadcn project context (when applicable): [Configured base, style, and `shadcn info --json` evidence]
- Preset code/source (when used): [Official Create URL and `preset decode` result]

## Gate results

| Gate | Status | Evidence |
| --- | --- | --- |
| Architecture | [PASS / FAIL / BLOCKED / NOT VERIFIED] | [Stack and compatibility evidence] |
| Design | [Status] | [Identity, hierarchy, responsive, rebuild independence] |
| Components | [Status] | [Controls/states inspected] |
| Micro-level visual QA / Spatial Integrity | [Status] | [Inner-part centers, first/last content insets, popup clearance, scroll owners and content reachability, persistent footer bounds, scrollbar tokens, clipping/overflow assertions, reviewed component screenshots, documented exceptions] |
| Theme | [Status] | [System/Light/Dark, persistence, portals] |
| Functionality | [Status] | [Routes and flows. Include the parity spec for REBUILD.] |
| Interaction | [Status] | [Actions, keyboard, states, forms, overlays] |
| Responsive | [Status] | [Viewports and long-content cases] |
| Browser/runtime | [Status] | [Reachability, console/network errors, environment] |
| Visual | [Status] | [Inspected screenshot paths and invariant IDs reviewed] |
| Visual regression | [Status] | [Routes/components, viewport/theme/font/fixture, baseline diff review] |
| Accessibility | [Status] | [Keyboard, focus, labels, contrast, motion] |
| Technical | [Status] | [Build/lint/type-check/existing test command and result] |
| Performance | [Status] | [Lab or field method, route, environment] |

Each row needs evidence from that category. Source or DOM checks do not establish visual PASS. Screenshots do not establish functional PASS. Mark unsupported or missing evidence NOT VERIFIED or BLOCKED.

## Important changes and findings

- [Root cause and fix]

## Remaining limitations

- [Blocked, failed, or not verified work. Include the reason.]

## Rebuild parity (when applicable)

- Functional specification: [Path]
- Independent design context: [Used / unavailable and how stages were separated]
- Alternative structures considered (when requirements left material choices open): [Options and reason for selection, or why none was needed]
- Parity evidence: [Flows/tests]
- Old UI replacement status: [Retained / replaced after gates]
