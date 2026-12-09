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
REQUIRED_FILES = [
    "SKILL.md",
    "README.md",
    "LICENSE",
    "agents/openai.yaml",
    "references/preferred-stack.md",
    "references/execution-modes.md",
    "references/clean-slate-rebuild.md",
    "references/design-direction.md",
    "references/design-system.md",
    "references/component-engineering.md",
    "references/anti-slop.md",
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
    "tests/evaluation-cases.json",
    "tests/evaluation-protocol.md",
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
    elif name_match.group(1) != ROOT.name:
        errors.append(f"Skill name {name_match.group(1)!r} must match folder {ROOT.name!r}")
    if not description_match:
        errors.append("SKILL.md frontmatter needs a non-empty description")
    elif len(description_match.group(1)) > 1024:
        errors.append("SKILL.md description exceeds 1024 characters")
    if len(lines) > 500:
        errors.append(f"SKILL.md has {len(lines)} lines; maximum is 500")


def check_required_files(errors: list[str]) -> None:
    for relative in REQUIRED_FILES:
        path = ROOT / relative
        if not path.is_file():
            errors.append(f"Required file is missing: {relative}")
        elif path.stat().st_size == 0:
            errors.append(f"Required file is empty: {relative}")


def check_local_markdown_links(errors: list[str]) -> None:
    markdown_files = [ROOT / "README.md", SKILL_PATH]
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

    if not isinstance(cases, list) or len(cases) < 10:
        errors.append("Evaluation suite must contain at least 10 cases")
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
        for field in ("expected_behavior", "failure_conditions", "pass_criteria"):
            if not isinstance(case[field], list) or not case[field] or not all(
                isinstance(item, str) and item.strip() for item in case[field]
            ):
                errors.append(f"{label} needs a non-empty string list for {field}")


def main() -> int:
    errors: list[str] = []
    check_frontmatter(errors)
    check_required_files(errors)
    check_local_markdown_links(errors)
    check_evaluation_cases(errors)

    if errors:
        print("Skill validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    line_count = len(SKILL_PATH.read_text(encoding="utf-8").splitlines())
    case_count = len(json.loads((ROOT / "tests" / "evaluation-cases.json").read_text(encoding="utf-8")))
    print(f"Skill validation passed: {len(REQUIRED_FILES)} required files, {case_count} evaluation cases, SKILL.md {line_count}/500 lines.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
