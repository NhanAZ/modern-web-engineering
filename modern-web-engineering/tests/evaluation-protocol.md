# Evaluation Protocol

The cases in `evaluation-cases.json` define expected agent behavior; they are not a claim that any agent passed them.

For a meaningful with/without-skill comparison, use the same agent model/version, tool permissions, initial repository snapshot, user prompt, and run environment. Create clean isolated workspaces for each condition. Randomize order where possible and do not show the evaluator which condition produced which artifact. Score each case against its explicit pass criteria and failure conditions, then compare implementation completeness, defects found, unsupported claims, token/time cost, and human-rated visual quality. Preserve logs and screenshots as evidence.

Run each case on every target agent/version because skill discovery and execution features vary by host. Test both implicit discovery and explicit invocation. Do not send proprietary data or expose production credentials. Never run external installers or skill scripts during an evaluation unless separately reviewed and approved for that environment.

No behavioral A/B evaluation has been run for this repository. Report measured results only after completing the protocol.
