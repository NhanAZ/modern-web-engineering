# Evaluation Protocol

The cases in `evaluation-cases.json` define expected agent behavior. They do not show that an agent passed the cases. Community complaints are anecdotal inputs for test design, not confirmed product defects or measurements of prevalence. Reproduce a reported failure independently before calling it verified.

For a meaningful comparison with and without the skill, use the same agent model/version, tool permissions, initial repository snapshot, user prompt, and run environment. Create clean isolated workspaces for each condition. Randomize order where possible and do not show the evaluator which condition produced which artifact. Score each case against its pass criteria and failure conditions. Compare implementation completeness, defects found, unsupported claims, token/time cost, and human-rated visual quality. Preserve logs and screenshots as evidence. Keep technical, functional, interaction, accessibility, responsive, theme, and visual scores separate. A pass in one class does not satisfy another.

Run each case on every target agent/version because skill discovery and execution features vary by host. Test both implicit discovery and explicit invocation. Do not send proprietary data or expose production credentials. Never run external installers or skill scripts during an evaluation unless separately reviewed and approved for that environment.

For shadcn cases, use isolated Base UI and Radix fixtures and provide the actual `components.json` and installed component source. For upstream parity, generate a clean reference with the official CLI using the same base, style, and compatible stack; compare component anatomy, rendered primitive attributes, computed styles, geometry, and interactions. Verify preset cases with official shadcn/create and `shadcn preset decode`; never accept a hand-generated code string. Record browser evidence for component and visual cases.

For architecture-profile cases, score execution mode and runtime profile independently. Provide the deployment target and actual feature requirements; verify static output/route behavior, managed API boundaries, or server runtime/security requirements as applicable. A profile label without compatibility evidence is not a pass.

For visual-reference cases, save immutable user-authored invariants and compare matching routes, viewports, themes, and content. Require a human reviewer to inspect the rendered image. DOM presence and image-diff scores alone are insufficient. For aesthetic cases, use a rubric tied to the scenario. Do not treat Neutral, cardless pages, or another trend as automatically correct.

No behavioral A/B evaluation has been run for this repository. Report measured results only after completing the protocol. Use `assets/ui-regression.spec.ts.template` only after adapting it to a target application's actual routes, components, theme control, token contract, and fixtures. The template is not a standalone benchmark.
