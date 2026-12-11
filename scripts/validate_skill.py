#!/usr/bin/env python3
"""Validate the structure and local references of this Agent Skill package."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from urllib.parse import urlsplit


ROOT = Path(__file__).resolve().parents[1]
SKILL_PATH = ROOT / "SKILL.md"
EXPECTED_CASE_FIELDS = {
    "id",
    "title",
    "prompt",
    "expected_behavior",
    "failure_conditions",
    "pass_criteria",
}
REQUIRED_EVALUATION_IDS = {
    "create-marketing-site",
    "create-saas-dashboard",
    "rebuild-legacy-frontend",
    "audit-ai-slop",
    "detect-native-dropdown",
    "detect-padding-icon-alignment",
    "detect-theme-inconsistency",
    "detect-overlapping-libraries",
    "reject-rebuild-reskin",
    "reject-unverified-completion",
    "follow-official-shadcn-context",
    "verify-official-shadcn-preset",
    "choose-one-shadcn-style",
    "use-typeset-and-i18n-conditionally",
    "avoid-unrequested-green-palette",
    "avoid-generic-beige-editorial",
    "choose-layout-from-product-content",
    "reject-card-inception",
    "remove-decorative-copy-and-status",
    "verify-rendered-theme-tokens",
    "preserve-visual-invariants",
    "separate-visual-and-functional-pass",
    "responsive-and-long-copy-contract",
    "vietnamese-text-expansion",
    "interaction-state-coverage",
    "reject-fake-functionality",
    "respect-external-skill-boundaries",
    "risk-based-limited-context-workflow",
    "automate-deterministic-ui-contracts",
    "choose-components-by-intent",
    "verify-overlay-anchor-geometry",
    "review-component-level-screenshots",
    "measure-documented-icon-and-row-contracts",
    "retain-contextual-ui-patterns",
    "preserve-locale-options-and-long-copy",
    "inspect-actual-theme-tokens-and-overlays",
    "separate-measured-and-subjective-quality",
    "alignment-geometry-one-pixel-contract",
    "write-specific-project-copy",
    "preserve-punctuation-exceptions",
    "review-localized-copy-without-changing-contract",
    "review-comments-and-reporting",
    "propagate-shared-ui-fix-to-all-instances",
    "keep-select-popup-outside-trigger",
    "verify-live-deployment-revision",
    "measure-content-inset-and-containment",
    "enforce-overlay-viewport-clearance",
    "manage-scroll-architecture-overflow",
    "prevent-interactive-surface-merging",
    "prevent-cross-overlay-inset-drift",
    "detect-shadcn-foundation-drift",
    "preserve-canonical-brand-asset",
    "justify-automated-psi-monitoring",
    "select-static-profile-without-backend",
    "select-hybrid-profile-for-managed-services",
    "select-full-stack-profile-for-server-requirements",
    "enforce-lighthouse-and-pagespeed-quality-gate",
    "profile-runtime-interaction-performance",
    "discover-upstream-candidates-before-substantive-ui",
    "verify-agent-readiness-with-valid-scope",
    "reconcile-upstream-reuse-before-acceptance",
    "discover-new-official-capabilities-selectively",
    "correct-guidance-only-with-verified-scope",
    "separate-project-defect-from-skill-gap",
    "investigate-contextual-design-system-outliers",
}
REQUIRED_ORCHESTRATION_IDS = {"performance-roadmap-and-release-evidence"}
REQUIRED_FILES = [
    "SKILL.md",
    "README.md",
    ".github/workflows/validate-skill.yml",
    "IMPROVEMENT-REPORT.md",
    "LICENSE",
    "agents/openai.yaml",
    "references/preferred-stack.md",
    "references/shadcn-ecosystem.md",
    "references/execution-modes.md",
    "references/clean-slate-rebuild.md",
    "references/design-direction.md",
    "references/design-system.md",
    "references/component-engineering.md",
    "references/component-foundation.md",
    "references/component-anatomy.md",
    "references/spatial-integrity.md",
    "references/component-validation.md",
    "references/design-system-consistency.md",
    "references/anti-slop.md",
    "references/writing-style.md",
    "references/motion.md",
    "references/theming.md",
    "references/accessibility.md",
    "references/performance.md",
    "references/security.md",
    "references/external-skills.md",
    "references/browser-validation.md",
    "references/quality-gates.md",
    "assets/DESIGN.template.md",
    "assets/AGENTS.template.md",
    "assets/FUNCTIONAL-SPEC.template.md",
    "assets/QUALITY-REPORT.template.md",
    "assets/shadcn-default-preset.json",
    "assets/VISUAL-REQUIREMENTS.template.md",
    "assets/ui-regression.spec.ts.template",
    "tests/evaluation-cases.json",
    "tests/orchestration-cases.json",
    "tests/evaluation-protocol.md",
    "scripts/check_static_routes.py",
    "scripts/design-system-audit.mjs",
    "tests/test_check_static_routes.py",
    "tests/design-system-audit.test.mjs",
]


def check_frontmatter(errors: list[str]) -> None:
    if not SKILL_PATH.is_file():
        errors.append("SKILL.md is missing")
        return

    content = SKILL_PATH.read_text(encoding="utf-8")
    lines = content.splitlines()
    if not lines or lines[0].strip() != "---":
        errors.append("SKILL.md must start with YAML frontmatter")
        return

    try:
        closing = lines.index("---", 1)
    except ValueError:
        errors.append("SKILL.md frontmatter is not closed")
        return

    frontmatter = "\n".join(lines[1:closing])
    name_match = re.search(r"^name:\s*([a-z0-9-]+)\s*$", frontmatter, re.MULTILINE)
    description_match = re.search(r"^description:\s*(\S.*)$", frontmatter, re.MULTILINE)
    if not name_match:
        errors.append("SKILL.md frontmatter needs a lowercase name")
    elif len(name_match.group(1)) > 64:
        errors.append("SKILL.md name exceeds 64 characters")
    elif name_match.group(1).startswith("-") or name_match.group(1).endswith("-"):
        errors.append("SKILL.md name cannot start or end with a hyphen")
    elif name_match.group(1) != ROOT.name and not (ROOT / ".git").exists():
        errors.append(f"Skill name {name_match.group(1)!r} must match folder {ROOT.name!r}")
    if not description_match:
        errors.append("SKILL.md frontmatter needs a non-empty description")
    elif len(description_match.group(1)) > 1024:
        errors.append("SKILL.md description exceeds 1024 characters")
    elif not re.search(r"\bUse (?:for|when)\b", description_match.group(1), re.IGNORECASE):
        errors.append("SKILL.md description must state when the skill should be used")
    if len(lines) > 500:
        errors.append(f"SKILL.md has {len(lines)} lines; maximum is 500")


def check_required_files(errors: list[str]) -> None:
    for relative in REQUIRED_FILES:
        path = ROOT / relative
        if not path.is_file():
            errors.append(f"Required file is missing: {relative}")
        elif path.stat().st_size == 0:
            errors.append(f"Required file is empty: {relative}")


def check_writing_style_routing(errors: list[str]) -> None:
    style_path = ROOT / "references" / "writing-style.md"
    if not style_path.is_file():
        return
    style = style_path.read_text(encoding="utf-8")
    required_sections = (
        "## Voice and structure",
        "## Review signals for generated-looking prose",
        "## English and Vietnamese",
        "## Website copy and software descriptions",
        "## Runtime messages and diagnostics",
        "## Source comments",
        "## Punctuation",
        "## Markdown and structured content",
        "## Reports, issues, and handoffs",
    )
    for section in required_sections:
        if section not in style:
            errors.append(f"Writing style reference is missing {section}")

    punctuation_sections = (
        "### Dashes and hyphens",
        "### Colons and labels",
        "### Semicolons, commas, and sentence structure",
        "### Quotation marks and apostrophes",
        "### Other punctuation",
        "### Scope and exceptions",
        "### Review",
    )
    punctuation_start = style.find("## Punctuation")
    punctuation_end = style.find("## Markdown and structured content", punctuation_start)
    punctuation = style[punctuation_start:punctuation_end]
    for section in punctuation_sections:
        if section not in punctuation:
            errors.append(f"Punctuation guidance is missing {section}")

    skill = SKILL_PATH.read_text(encoding="utf-8")
    agent_template = (ROOT / "assets" / "AGENTS.template.md").read_text(encoding="utf-8")
    if "references/writing-style.md" not in skill:
        errors.append("SKILL.md must route human-facing content to the writing style reference")
    if "writing-style.md" not in agent_template:
        errors.append("AGENTS template must route human-facing content to the writing style reference")


def check_systemic_regression_guidance(errors: list[str]) -> None:
    component_files = (
        "component-engineering.md",
        "component-foundation.md",
        "component-anatomy.md",
        "spatial-integrity.md",
        "component-validation.md",
    )
    component = "\n".join(
        (ROOT / "references" / filename).read_text(encoding="utf-8") for filename in component_files
    )
    browser = (ROOT / "references" / "browser-validation.md").read_text(encoding="utf-8")
    gates = (ROOT / "references" / "quality-gates.md").read_text(encoding="utf-8")
    workflow_concepts = (
        ("root cause", "underlying cause", "cause"),
        ("affected instances", "all affected", "every affected", "all instances"),
        ("shared foundation", "shared component", "shared source"),
        ("verify", "validate", "confirm"),
        ("regression", "recurrence"),
    )
    if not any(_contains_ordered_concepts(line.lower(), workflow_concepts) for line in component.splitlines()):
        errors.append("Component engineering must define cause analysis, full-instance coverage, shared repair, verification, and regression prevention in order")
    for required in ('position="popper"', "alignItemWithTrigger={false}"):
        if required not in component:
            errors.append(f"Component Quality Contract must define detached Select positioning for {required}")
    if "every active production call site and repeated runtime instance" not in component:
        errors.append("Component Quality Contract must inventory active call sites and runtime instances")
    if "pagination pages" not in component:
        errors.append("Component engineering must require pagination and state discovery during system-wide inventory")
    for required in ("first/last-child clearance", "clipping", "computed padding", "rendered clearance"):
        if required not in component.lower():
            errors.append(f"Component Quality Contract must require {required}")
    for required in (
        "Define scroll ownership per route and surface",
        "Keep scrollbar appearance (theme-aware color and visible width) separate from gutter reservation",
        "Never attach `scrollbar-gutter: stable` through a blanket selector",
        "short-to-overflow measurements",
        "popup lists and transient overlays default to `auto`",
        "A scrollbar gutter is never a substitute for content inset or paint clearance",
        "scrollbar-width: none",
        "scrollbar-gutter: stable",
        "clearance from scrollport clip edges and scrollbars",
        "persistent actions",
        "content reachability",
        "modal body locking",
        "page scroll restoration",
    ):
        if required.lower() not in component.lower():
            errors.append(f"Component Quality Contract must enforce scroll architecture and overflow: {required}")
    for required in (
        "one measured compensator",
        "measured primitive compensation is positive",
        "computed body overflow/margin/padding",
        "within 1 CSS px",
        "non-modal overlays neither acquire nor clear a parent lock",
        "ordinary menus/popups non-modal",
        "classic-scrollbar browser",
        "overlay-scrollbar engines verify the real scroll range",
        "Geometry assertions alone do not prove scrolling remained available",
    ):
        if required.lower() not in component.lower():
            errors.append(f"Component Quality Contract must enforce scroll-lock viewport stability: {required}")
    index = (ROOT / "references" / "component-engineering.md").read_text(encoding="utf-8")
    if "Component Quality Contract" not in index or "## Micro-level visual QA" in component:
        errors.append("Component engineering must provide one unified Component Quality Contract")
    for required in ("12 CSS px default viewport clearance", "8 px as the hard floor", "collisionPadding", "collisionBoundary", "sideOffset", "alignOffset", "all four visible viewport edges", "screenshots"):
        if required.lower() not in component.lower():
            errors.append(f"Component Quality Contract must require {required}")
    if "Component and spatial integrity" not in gates or "| Deployment |" not in gates:
        errors.append("Quality gates must link the unified component contract and retain production verification")
    for required in ('data-selected="false"', "hover", "keyboard-highlighted", "painted interactive surfaces", "contiguous groups", "component-level screenshots"):
        if required.lower() not in component.lower():
            errors.append(f"Component Quality Contract must enforce interactive surface state and spacing: {required}")
    for required in ("shadcn/tailwind.css", "same-base", "shadcn info --json", "add --diff", "computed styles", "rendered states"):
        if required.lower() not in component.lower() and required.lower() not in (ROOT / "references" / "shadcn-ecosystem.md").read_text(encoding="utf-8").lower():
            errors.append(f"Upstream parity guidance is missing {required}")
    sidebar_token_contract = ("full semantic token set", "--color-*", "--sidebar-*", "both themes", "real rendered composition")
    if not all(term in component.lower() for term in sidebar_token_contract):
        errors.append("Component foundation guidance must verify the full token set consumed by reused compositions")
    reuse = (ROOT / "references" / "shadcn-ecosystem.md").read_text(encoding="utf-8").lower()
    hierarchy = (("blocks",), ("compositions",), ("components",), ("primitives",), ("custom",))
    if not _contains_ordered_concepts(reuse, hierarchy):
        errors.append("Shadcn reuse guidance must prioritize blocks, compositions, components, primitives, then custom")
    if not ("block" in reuse and "partial adoption" in reuse and "independently" in reuse):
        errors.append("Shadcn reuse guidance must require evaluating block parts for partial adoption")
    for required in ("rendered desktop/mobile previews", "dependency cost", "implementation complexity", "sample content"):
        if required not in reuse:
            errors.append(f"Shadcn block reuse guidance must compare {required}")
    block_search_paragraphs = [paragraph for paragraph in reuse.split("\n\n") if "search official blocks" in paragraph]
    if not any(all(term in paragraph for term in ("dashboard", "sidebar/application shell", "data table", "authentication")) for paragraph in block_search_paragraphs):
        errors.append("Shadcn reuse guidance must search independently by relevant block area")
    for required in ("base layer", "border-border", "outline-ring/50", "both themes", "real components"):
        if required.lower() not in component.lower():
            errors.append(f"Tailwind v4 semantic border/outline defaults are missing {required}")
    for required in ("canonical SVG brand mark", "favicon metadata", "base-path-aware", "16px and 32px", "both themes"):
        if required.lower() not in component.lower():
            errors.append(f"Component Quality Contract must enforce brand asset integrity: {required}")


def check_screenshot_visual_review_contract(errors: list[str]) -> None:
    browser_path = ROOT / "references" / "browser-validation.md"
    gates_path = ROOT / "references" / "quality-gates.md"
    browser = browser_path.read_text(encoding="utf-8").lower()
    gates = gates_path.read_text(encoding="utf-8").lower()

    def has_any(text: str, terms: tuple[str, ...]) -> bool:
        return any(term in text for term in terms)

    paragraphs = browser.split("\n\n")
    full_page_routes = any(
        has_any(paragraph, ("full-page", "full page", "entire-page"))
        and has_any(paragraph, ("screenshot", "capture", "image"))
        and has_any(paragraph, ("primary route", "critical route", "route/page type", "page type"))
        for paragraph in paragraphs
    )
    if not full_page_routes:
        errors.append("Browser validation must capture full-page images for primary route/page types")

    viewport_paragraphs = [
        paragraph for paragraph in paragraphs
        if all(term in paragraph for term in ("mobile", "tablet", "laptop", "desktop"))
    ]
    if not viewport_paragraphs:
        errors.append("Browser validation must cover representative mobile, tablet, laptop, and desktop widths")

    boundary_coverage = any(
        "breakpoint" in paragraph
        and has_any(paragraph, ("above", "before", "either side", "both sides"))
        and has_any(paragraph, ("below", "after", "either side", "both sides"))
        for paragraph in paragraphs
    )
    if not boundary_coverage:
        errors.append("Browser validation must inspect both sides of material responsive breakpoints")

    supplemental_capture = any(
        has_any(paragraph, ("section", "component", "viewport"))
        and has_any(paragraph, ("downscal", "scale", "unreadable", "dense", "long page"))
        and has_any(paragraph, ("capture", "screenshot", "image"))
        for paragraph in paragraphs
    )
    if not supplemental_capture:
        errors.append("Browser validation must add focused captures where full-page scaling hides detail")

    direct_inspection = any(
        has_any(paragraph, ("open and inspect", "open and review", "directly inspect", "actually inspect"))
        and has_any(paragraph, ("image", "screenshot", "diff"))
        for paragraph in paragraphs
    )
    if not direct_inspection:
        errors.append("Browser validation must require actual inspection of captured images")
    stable_capture = (
        has_any(browser, ("settle", "stable", "finish", "complete"))
        and has_any(browser, ("animations", "motion"))
        and has_any(browser, ("transition itself", "transition under review", "reviewing that transition"))
    )
    if not stable_capture:
        errors.append("Browser validation must capture settled UI states and distinguish intentional transition captures")
    if not has_any(browser, ("asynchronous content", "async content", "dynamic content")):
        errors.append("Browser validation must wait for asynchronous content before screenshot capture")

    review_signals = (
        ("wrap", "typography", "heading balance"),
        ("inset", "alignment", "spacing"),
        ("clipping", "overflow", "overlap"),
        ("hierarchy", "rhythm", "surface"),
    )
    if not all(has_any(browser, alternatives) for alternatives in review_signals):
        errors.append("Browser validation must identify wrapping, geometry, containment, and composition defects")

    if not (has_any(browser, ("actionable findings", "actionable visual findings")) and "intentional design" in browser):
        errors.append("Browser validation must record findings and distinguish intentional design decisions")

    review_loop = (
        ("capture", "screenshot"),
        ("inspect", "review"),
        ("diagnose", "root cause"),
        ("fix", "repair"),
        ("recapture", "capture again"),
        ("review", "inspect"),
        ("verify", "confirm"),
    )
    if not _contains_ordered_concepts(browser, review_loop):
        errors.append("Browser validation must define the capture, inspection, diagnosis, repair, recapture, review, and verification loop")
    if not ("after a fix" in browser and has_any(browser, ("recapture", "capture again")) and "again" in browser):
        errors.append("Browser validation must require a reviewed post-fix recapture")
    if not ("unreadable" in browser and has_any(browser, ("blocked", "not verified"))):
        errors.append("Browser validation must keep unavailable or unreadable visual evidence out of PASS")

    visual_gate = next((line for line in gates.splitlines() if "| browser visual and responsive |" in line), "")
    if "browser-validation.md" not in visual_gate or not has_any(visual_gate, ("reviewed findings", "record findings", "recorded review")):
        errors.append("The browser visual gate must route to screenshot review and require evidence-backed findings")


def check_guidance_feedback_loop(errors: list[str]) -> None:
    gates = (ROOT / "references" / "quality-gates.md").read_text(encoding="utf-8").lower()
    marker = "## guidance discrepancy feedback"
    if marker not in gates:
        errors.append("Quality gates must include the evidence-based guidance feedback loop")
        return
    feedback = gates.split(marker, 1)[1]
    concepts = (
        ("current official guidance", "official docs", "authoritative guidance", "upstream"),
        ("reproduced behavior", "reproducible evidence", "reproduce"),
        ("verify versions", "confirm versions", "versioned evidence"),
        ("project-specific defect", "project-specific", "app-specific bug", "local defect"),
        ("reusable lesson", "reusable finding", "generalizable lesson", "general guidance"),
        ("authorized skill-maintenance scope", "authorized repository scope", "authorized scope", "authorized for maintenance"),
        ("report an actionable proposal", "handoff a concrete proposal", "actionable proposal"),
    )
    if not _contains_ordered_concepts(feedback, concepts):
        errors.append("Guidance feedback must verify current evidence, classify reusable scope, respect authorization, and report proposals in order")


def check_architecture_profiles(errors: list[str]) -> None:
    preferred = (ROOT / "references" / "preferred-stack.md").read_text(encoding="utf-8").lower()
    modes = (ROOT / "references" / "execution-modes.md").read_text(encoding="utf-8").lower()
    skill = SKILL_PATH.read_text(encoding="utf-8").lower()
    gates = (ROOT / "references" / "quality-gates.md").read_text(encoding="utf-8").lower()

    for profile in ("static", "hybrid", "full-stack"):
        if f"**{profile}**" not in preferred:
            errors.append(f"Preferred stack must define the {profile.upper()} architecture profile")
    if "default for new projects" not in preferred:
        errors.append("STATIC must be the explicit default for new projects")
    if "independently of create, refine, redesign, rebuild, or audit" not in preferred:
        errors.append("Architecture profiles must be independent of execution modes")
    if "execution mode and architecture profile are independent choices" not in modes:
        errors.append("Execution modes must explain their independence from architecture profiles")
    if "infer one mode" not in skill or "choose one architecture profile independently after inspection" not in skill:
        errors.append("SKILL.md must infer execution mode and select an independent architecture profile")
    if skill.find("inspect relevant project instructions") > skill.find("choose one architecture profile independently after inspection"):
        errors.append("SKILL.md must inspect existing architecture before selecting its profile")
    for required in ("base paths", "environment variables", "security boundaries", "direct-route refresh"):
        if required not in gates:
            errors.append(f"Architecture/deployment quality gates must verify {required}")


def check_orchestration_contract(errors: list[str]) -> None:
    skill = SKILL_PATH.read_text(encoding="utf-8")
    quality = (ROOT / "references" / "quality-gates.md").read_text(encoding="utf-8")
    agent = (ROOT / "agents" / "openai.yaml").read_text(encoding="utf-8")

    for term in ("explicitly or recognized", "repository URL", "ask what they want done", "native planning tools", "resume", "reopen any regressed item"):
        if term.lower() not in skill.lower():
            errors.append(f"SKILL.md must enforce autonomous activation and resumable execution: {term}")
    if "allow_implicit_invocation: true" not in agent:
        errors.append("Agent metadata must retain implicit skill activation")
    if "No special keywords or prompt template" not in agent:
        errors.append("Default agent prompt must not require a skill-specific prompt template")

    states = ("TODO", "IN_PROGRESS", "PASS", "FAIL", "BLOCKED", "N/A")
    for state in states:
        if state not in quality or state not in skill:
            errors.append(f"The unified status contract must define {state} in both SKILL.md and quality gates")
    for required in ("Missing checks remain TODO", "unavailable checks are BLOCKED", "Reopen PASS"):
        if required.lower() not in quality.lower():
            errors.append(f"Quality gates must enforce status evidence and regression reopening: {required}")
    if "A task is complete only when every applicable gate is PASS or has a justified N/A" not in quality:
        errors.append("Quality gates must define evidence-based completion")

    routed = skill + (ROOT / "references" / "component-engineering.md").read_text(encoding="utf-8")
    for path in (ROOT / "references").glob("*.md"):
        if path.stem not in routed:
            errors.append(f"Reference is not discoverable from SKILL.md or its component index: {path.name}")
    if "must read every reference" in skill.lower():
        errors.append("SKILL.md must not require loading every reference")


def check_performance_contract(errors: list[str]) -> None:
    performance = (ROOT / "references" / "performance.md").read_text(encoding="utf-8").lower()
    quality = (ROOT / "references" / "quality-gates.md").read_text(encoding="utf-8").lower()
    runtime_start = performance.find("## runtime interaction profiling")
    runtime_end = performance.find("## execution and regression control", runtime_start)
    runtime_policy = performance[runtime_start:runtime_end if runtime_end != -1 else None] if runtime_start != -1 else ""
    psi_start = performance.find("### post-deployment psi")
    references_start = performance.find("use official references", psi_start)
    psi_policy = performance[psi_start:references_start if references_start != -1 else None] if psi_start != -1 else ""

    performance_contracts = {
        "four-category 100-point target": ("100/100/100/100", "performance", "accessibility", "best practices", "seo"),
        "default Performance floor": ("95", "regression floor"),
        "repeatable medians": ("3–5", "median"),
        "field percentile thresholds": ("75th percentile", "lcp", "inp", "cls"),
        "production-build route budgets": ("production", "representative route", "transfer budgets"),
    }
    for label, concepts in performance_contracts.items():
        if not all(concept in performance for concept in concepts):
            errors.append(f"Performance reference is missing {label} requirements")
    if "agentic browsing" not in performance or not any(
        phrase in performance for phrase in ("does not have a 0–100 category score", "no weighted 0–100 category score")
    ):
        errors.append("Performance reference is missing Agentic Browsing evidence requirements")

    runtime_contracts = {
        "load and interaction performance distinction": ("page-load", "runtime", "feel smooth"),
        "proportional browser trace workflow": ("chrome devtools performance", "browser trace", "production build"),
        "repeatable open/close and frame measurements": ("open/close", "3–5", "medians", "frame intervals"),
        "main-thread and rendering evidence": ("long tasks", "scripting", "paint/raster", "compositing"),
        "controlled visual-effect comparison": ("lower/static filter intensity", "opacity/transform-only", "no-filter baseline"),
        "preserved interaction semantics": ("focus", "modal semantics", "scroll behavior", "reduced motion"),
        "honest emulation and renderer limits": ("physical hardware", "emulated viewport/cpu", "software rendering"),
    }
    if not runtime_policy:
        errors.append("Performance reference must define runtime interaction profiling")
    for label, concepts in runtime_contracts.items():
        if not all(concept in runtime_policy for concept in concepts):
            errors.append(f"Runtime interaction guidance is missing {label}")

    psi_contracts = {
        "browser-first live report procedure": ("pagespeed.web.dev", "browser", "mobile", "desktop", "report link"),
        "optional, need-based API automation": ("api optional", "scale", "deployment frequency", "maintenance cost"),
        "credential and quota fallback": ("absent key", "quota", "does not block"),
        "separate unavailable field evidence": ("crux", "field data", "unavailable", "not failed"),
        "specific PSI blocker and independent gate status": ("psi check blocked", "independent", "results"),
        "method-specific evidence": ("lighthouse", "performance traces", "distinct evidence"),
    }
    if not psi_policy:
        errors.append("Performance reference must define a distinct post-deployment PSI procedure")
    for label, concepts in psi_contracts.items():
        if not all(concept in psi_policy for concept in concepts):
            errors.append(f"Post-deployment PSI guidance is missing {label}")
    if "api key is required" in psi_policy or "api credentials are required" in psi_policy:
        errors.append("PSI API credentials must not be a default requirement")

    for label, concepts in {
        "Lighthouse route/device medians": ("3–5 runs and median results",),
        "default Performance floor": ("default performance floor 95",),
        "browser-first post-deployment PSI": ("web ui first", "api automation is optional"),
        "separate field evidence": ("field core web vitals", "missing crux data is unavailable"),
        "independent PSI blocker status": ("only that psi check blocked", "independent gate results"),
        "runtime interaction evidence when materially affected": ("runtime traces", "state response", "visual settling", "compositing"),
    }.items():
        if not all(concept in quality for concept in concepts):
            errors.append(f"Definition of Done is missing {label} requirements")

    evaluations = json.loads((ROOT / "tests" / "evaluation-cases.json").read_text(encoding="utf-8"))
    by_id = {case["id"]: case for case in evaluations}
    psi_case = by_id.get("enforce-lighthouse-and-pagespeed-quality-gate", {})
    psi_text = json.dumps(psi_case, ensure_ascii=False).lower()
    for concept in ("pagespeed.web.dev", "api key", "unavailable", "blocked", "crux"):
        if concept not in psi_text:
            errors.append(f"PSI evaluation must exercise {concept} behavior")
    automation_case = by_id.get("justify-automated-psi-monitoring", {})
    automation_text = json.dumps(automation_case, ensure_ascii=False).lower()
    for concept in ("deployment frequency", "maintenance cost", "credentials", "runtime"):
        if concept not in automation_text:
            errors.append(f"API monitoring evaluation must exercise {concept} tradeoffs")

    runtime_case = by_id.get("profile-runtime-interaction-performance", {})
    runtime_case_text = json.dumps(runtime_case, ensure_ascii=False).lower()
    runtime_case_concepts = (
        ("open/close", "open and close"),
        ("frame",),
        ("long task",),
        ("backdrop",),
        ("reduced motion",),
        ("software renderer", "software rendering"),
    )
    for alternatives in runtime_case_concepts:
        if not any(concept in runtime_case_text for concept in alternatives):
            errors.append(f"Runtime interaction evaluation must exercise {' or '.join(alternatives)} evidence")

    for required_url in (
        "pagespeed.web.dev",
        "developers.google.com/speed/docs/insights/v5/get-started",
        "web.dev/articles/vitals",
        "github.com/googlechrome/lighthouse-ci",
        "developer.chrome.com/docs/lighthouse/agentic-browsing/scoring",
    ):
        if required_url not in performance:
            errors.append(f"Performance guidance must link official current documentation: {required_url}")


def check_agent_readiness_contract(errors: list[str]) -> None:
    quality = (ROOT / "references" / "quality-gates.md").read_text(encoding="utf-8").lower()
    browser = (ROOT / "references" / "browser-validation.md").read_text(encoding="utf-8").lower()
    modern_web = (ROOT / "references" / "external-skills.md").read_text(encoding="utf-8").lower()
    cases = json.loads((ROOT / "tests" / "evaluation-cases.json").read_text(encoding="utf-8"))
    by_id = {case["id"]: case for case in cases}
    evaluation = json.dumps(by_id.get("verify-agent-readiness-with-valid-scope", {}), ensure_ascii=False).lower()

    readiness_rows = [line for line in quality.splitlines() if line.startswith("| agent readiness |")]
    if len(readiness_rows) != 1:
        errors.append("Definition of Done must contain one Agent readiness gate")
    elif not all(term in readiness_rows[0] for term in ("public", "browser", "not verified")):
        errors.append("Agent readiness gate must scope public/browser checks and mismatched evidence")

    required_browser_sections = ("## agent-oriented validation", "is-agentic.com", "webmcp", "accessibility tree")
    if not all(term in browser for term in required_browser_sections):
        errors.append("Browser validation must cover agent-oriented evidence, scan scope, and optional integrations")
    if "github.com/googlechrome/modern-web-guidance" not in modern_web:
        errors.append("External skills must route targeted platform research to Google Chrome modern web guidance")

    for concept in ("is-agentic.com", "shared host", "representative task", "webmcp", "not verified"):
        if concept not in evaluation:
            errors.append(f"Agent readiness evaluation must exercise {concept}")


def check_validation_workflow(errors: list[str]) -> None:
    workflow_path = ROOT / ".github" / "workflows" / "validate-skill.yml"
    try:
        workflow = workflow_path.read_text(encoding="utf-8")
    except OSError:
        return
    if "contents: read" not in workflow:
        errors.append("Validation workflow must use read-only repository permissions")
    if "persist-credentials: false" not in workflow:
        errors.append("Validation workflow must not persist checkout credentials")
    checkout = re.search(r"uses:\s*actions/checkout@([0-9a-f]{40})", workflow)
    if not checkout:
        errors.append("Validation workflow must pin actions/checkout to a full commit SHA")
    if "run: python scripts/validate_skill.py" not in workflow:
        errors.append("Validation workflow must execute the package validator")
    if "run: python -m unittest discover -s tests -p 'test_validate_skill.py'" not in workflow:
        errors.append("Validation workflow must run validator structural and mutation tests")
    if re.search(r"^\s+run:.*\$\{\{", workflow, re.MULTILINE):
        errors.append("Validation workflow must not interpolate Actions expressions into shell commands")


def check_local_markdown_links(errors: list[str]) -> None:
    markdown_files = [ROOT / "README.md", ROOT / "IMPROVEMENT-REPORT.md", SKILL_PATH]
    markdown_files.extend((ROOT / "references").glob("*.md"))
    markdown_files.extend((ROOT / "assets").glob("*.md"))
    markdown_files.extend((ROOT / "tests").glob("*.md"))
    link_pattern = re.compile(r"\[[^\]]+\]\(([^)]+)\)")

    for markdown_file in markdown_files:
        if not markdown_file.is_file():
            continue
        for target in link_pattern.findall(markdown_file.read_text(encoding="utf-8")):
            target = target.strip().strip("<>")
            parsed = urlsplit(target)
            if parsed.scheme or target.startswith("//") or not parsed.path:
                continue
            destination = (markdown_file.parent / parsed.path).resolve()
            if ROOT.resolve() not in destination.parents and destination != ROOT.resolve():
                errors.append(f"Link escapes package root in {markdown_file.relative_to(ROOT)}: {target}")
            elif not destination.exists():
                errors.append(f"Broken local link in {markdown_file.relative_to(ROOT)}: {target}")


def check_evaluation_cases(errors: list[str]) -> None:
    cases_path = ROOT / "tests" / "evaluation-cases.json"
    if not cases_path.is_file():
        return
    try:
        cases = json.loads(cases_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        errors.append(f"Evaluation case JSON is invalid: {exc}")
        return

    if not isinstance(cases, list) or len(cases) < len(REQUIRED_EVALUATION_IDS):
        errors.append(f"Evaluation suite must contain at least {len(REQUIRED_EVALUATION_IDS)} cases")
        return

    seen_ids: set[str] = set()
    for index, case in enumerate(cases):
        label = f"evaluation case {index + 1}"
        if not isinstance(case, dict):
            errors.append(f"{label} must be an object")
            continue
        missing = EXPECTED_CASE_FIELDS - case.keys()
        if missing:
            errors.append(f"{label} is missing fields: {', '.join(sorted(missing))}")
            continue
        if not isinstance(case["id"], str) or not case["id"]:
            errors.append(f"{label} needs a non-empty id")
        elif case["id"] in seen_ids:
            errors.append(f"Duplicate evaluation id: {case['id']}")
        else:
            seen_ids.add(case["id"])
        for field in ("title", "prompt"):
            if not isinstance(case[field], str) or not case[field].strip():
                errors.append(f"{label} needs non-empty {field} text")
        for field in ("expected_behavior", "failure_conditions", "pass_criteria"):
            if not isinstance(case[field], list) or not case[field] or not all(
                isinstance(item, str) and item.strip() for item in case[field]
            ):
                errors.append(f"{label} needs a non-empty string list for {field}")

    missing_ids = REQUIRED_EVALUATION_IDS - seen_ids
    if missing_ids:
        errors.append(f"Evaluation suite is missing required regression cases: {', '.join(sorted(missing_ids))}")

    reuse_case = next((case for case in cases if isinstance(case, dict) and case.get("id") == "reconcile-upstream-reuse-before-acceptance"), None)
    if reuse_case:
        prompt = str(reuse_case.get("prompt", "")).lower()
        for candidate in ("dashboard-01", "sidebar-01", "login-01"):
            if candidate not in prompt:
                errors.append(f"Upstream reuse evaluation prompt must name candidate block {candidate}")
        reuse_text = " ".join([
            str(reuse_case.get("prompt", "")),
            *[str(item) for field in ("expected_behavior", "failure_conditions", "pass_criteria") for item in reuse_case.get(field, [])],
        ]).lower()
        coverage = {
            "dashboard block": (("dashboard-01", "dashboard block"),),
            "sidebar block": (("sidebar-01", "sidebar block"),),
            "authentication block": (("login-01", "login block", "authentication block"),),
            "table and pagination": (("data table", "table"), ("pagination",)),
            "responsive source comparison": (("responsive",), ("source",), ("preview",)),
        }
        for label, concept_groups in coverage.items():
            if not all(any(term in reuse_text for term in alternatives) for alternatives in concept_groups):
                errors.append(f"Upstream reuse evaluation must compare {label} candidates independently")


def check_orchestration_cases(errors: list[str]) -> None:
    cases_path = ROOT / "tests" / "orchestration-cases.json"
    try:
        cases = json.loads(cases_path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        errors.append(f"Orchestration case JSON is unavailable or invalid: {exc}")
        return

    required_fields = EXPECTED_CASE_FIELDS | {"should_trigger"}
    if not isinstance(cases, list) or len(cases) < 8:
        errors.append("Orchestration suite must contain at least eight cases")
        return
    seen: set[str] = set()
    triggers: set[bool] = set()
    for index, case in enumerate(cases):
        label = f"orchestration case {index + 1}"
        if not isinstance(case, dict):
            errors.append(f"{label} must be an object")
            continue
        missing = required_fields - case.keys()
        if missing:
            errors.append(f"{label} is missing fields: {', '.join(sorted(missing))}")
            continue
        case_id = case.get("id")
        if not isinstance(case_id, str) or not case_id or case_id in seen:
            errors.append(f"{label} needs a unique non-empty id")
        else:
            seen.add(case_id)
        if not isinstance(case["should_trigger"], bool):
            errors.append(f"{label} should_trigger must be boolean")
        else:
            triggers.add(case["should_trigger"])
        for field in ("title", "prompt"):
            if not isinstance(case[field], str) or not case[field].strip():
                errors.append(f"{label} needs non-empty {field} text")
        for field in ("expected_behavior", "failure_conditions", "pass_criteria"):
            if not isinstance(case[field], list) or not case[field] or not all(
                isinstance(item, str) and item.strip() for item in case[field]
            ):
                errors.append(f"{label} needs a non-empty string list for {field}")
    if triggers != {True, False}:
        errors.append("Orchestration cases must include both activation and negative-control examples")
    missing_ids = REQUIRED_ORCHESTRATION_IDS - seen
    if missing_ids:
        errors.append(f"Orchestration suite is missing required cases: {', '.join(sorted(missing_ids))}")


def check_shadcn_default_preset(errors: list[str]) -> None:
    preset_path = ROOT / "assets" / "shadcn-default-preset.json"
    if not preset_path.is_file():
        return
    try:
        preset = json.loads(preset_path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        errors.append(f"shadcn default preset JSON is invalid: {exc}")
        return

    if not isinstance(preset, dict):
        errors.append("shadcn default preset must be a JSON object")
        return

    expected_values = {
        "style": "nova",
        "baseColor": "neutral",
        "theme": "neutral",
        "chartColor": "neutral",
        "font": "geist",
        "fontHeading": "inherit",
        "iconLibrary": "lucide",
        "radius": "default",
        "menuAccent": "subtle",
        "menuColor": "default",
    }
    values = preset.get("values")
    if values != expected_values:
        errors.append("shadcn default preset values do not match the verified official configuration")
    if preset.get("base") != "base":
        errors.append("shadcn default preset must record Base UI as base='base'")
    if preset.get("template") != "next":
        errors.append("shadcn default preset must record the Next.js template separately")
    code = preset.get("code")
    if not isinstance(code, str) or not re.fullmatch(r"[A-Za-z0-9]{4}", code):
        errors.append("shadcn default preset must include a four-character generated preset code")
    elif preset.get("url") != f"https://ui.shadcn.com/create?preset={code}":
        errors.append("shadcn default preset URL must match its generated code")
    if "preset decode" not in str(preset.get("verifiedWith", "")):
        errors.append("shadcn default preset must record verification with the official preset decode command")


def check_ui_regression_template(errors: list[str]) -> None:
    template_path = ROOT / "assets" / "ui-regression.spec.ts.template"
    if not template_path.is_file():
        return
    source = template_path.read_text(encoding="utf-8")
    required_probes = {
        "Playwright screenshot assertions": "toHaveScreenshot",
        "computed semantic tokens": "--background",
        "horizontal overflow": "scrollWidth",
        "marked text-fit checks": 'data-visual-check="fit"',
        "touch-target checks": 'data-visual-check="touch-target"',
        "overlay keyboard dismissal": 'page.keyboard.press("Escape")',
        "overlay surface token check": "surfaceToken",
        "console error check": "consoleErrors",
        "failed network request check": "failedRequests",
        "HTTP error response check": "badResponses",
        "overlay anchor geometry": "minimumAnchorGap",
        "overlay viewport clearance": "minimumViewportClearance",
        "documented reduced-clearance rationale": "viewportClearanceReason",
        "visible viewport geometry": "window.visualViewport",
        "documented attached-surface exception": "viewportExceptionReason",
        "documented Select overlap exceptions": "intentionalOverlapReason",
        "rendered popup side": 'getAttribute("data-side")',
        "component-level screenshot assertions": "-surface.png",
        "trigger and popup screenshot": "-anchor.png",
        "documented icon inset assertion": "minimumInset",
        "documented row alignment assertion": "target.tolerance",
        "one-pixel center geometry assertion": "target.maxDelta ?? 1",
        "center alignment targets": "centerAlignments",
        "content inset targets": "contentInsets",
        "per-edge content minima": "minimumInsets",
        "documented inset asymmetry": "intentionalAsymmetryReason",
        "item-aligned Select geometry": 'positioning === "item-aligned"',
        "scroll-owner inventory": "scrollOwners",
        "scroll content reachability": "lastContent",
        "scrollbar visibility policy": "scrollbarWidth",
        "per-owner gutter reservation": "expectedGutter",
        "scrollport focus clearance": "minimumFocusClearancePx",
        "registered focused descendant": "focusTarget",
        "computed gutter measurement": "scrollbarGutter: style.scrollbarGutter",
        "outer shell scroll ownership": "shellState.scrollTop",
        "persistent footer bounds": "target.footer",
        "scroll-lock snapshot": "readScrollLockState",
        "scroll-lock geometry assertion": "expectScrollLockStable",
        "modal versus non-modal lock semantics": 'mode: "modal" | "non-modal"',
        "measured native scrollbar gutter": "nativeGutter",
    }
    for label, probe in required_probes.items():
        if probe not in source:
            errors.append(f"UI regression template is missing {label}")
    for required in ("scrollbarProbe", "authoredWidths", "engineSuppressesScrollbarWidth", "pseudoThumb", "scrollbarColor"):
        if required not in source:
            errors.append(f"UI regression template must validate cross-engine scrollbar rendering with {required}")


def _contains_ordered_concepts(text: str, groups: tuple[tuple[str, ...], ...]) -> bool:
    cursor = 0
    for alternatives in groups:
        matches = [text.find(term, cursor) for term in alternatives]
        matches = [position for position in matches if position >= 0]
        if not matches:
            return False
        cursor = min(matches) + 1
    return True


def main() -> int:
    errors: list[str] = []
    check_frontmatter(errors)
    check_required_files(errors)
    check_writing_style_routing(errors)
    check_systemic_regression_guidance(errors)
    check_screenshot_visual_review_contract(errors)
    check_guidance_feedback_loop(errors)
    check_architecture_profiles(errors)
    check_orchestration_contract(errors)
    check_performance_contract(errors)
    check_agent_readiness_contract(errors)
    check_validation_workflow(errors)
    check_local_markdown_links(errors)
    check_evaluation_cases(errors)
    check_orchestration_cases(errors)
    check_shadcn_default_preset(errors)
    check_ui_regression_template(errors)

    if errors:
        print("Skill validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    line_count = len(SKILL_PATH.read_text(encoding="utf-8").splitlines())
    case_count = len(json.loads((ROOT / "tests" / "evaluation-cases.json").read_text(encoding="utf-8")))
    orchestration_count = len(json.loads((ROOT / "tests" / "orchestration-cases.json").read_text(encoding="utf-8")))
    print(
        f"Skill validation passed: {len(REQUIRED_FILES)} required files, "
        f"{case_count} product/quality evaluations, {orchestration_count} orchestration evaluations, "
        f"SKILL.md {line_count}/500 lines."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
