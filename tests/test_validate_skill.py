"""Structural and mutation tests for the Agent Skill package validator."""

from __future__ import annotations

import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


PACKAGE_ROOT = Path(__file__).resolve().parents[1]
COPY_PATHS = (
    "SKILL.md",
    "README.md",
    "IMPROVEMENT-REPORT.md",
    "THIRD_PARTY_NOTICES.md",
    "LICENSE",
    "evidence",
    ".github",
    "agents",
    "assets",
    "references",
    "scripts",
    "tests",
)


class ValidatorContractTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp_directory = tempfile.TemporaryDirectory(prefix="skill-validator-")
        self.package = Path(self.temp_directory.name) / "modern-web-engineering"
        self.package.mkdir()
        for relative in COPY_PATHS:
            source = PACKAGE_ROOT / relative
            destination = self.package / relative
            if source.is_dir():
                shutil.copytree(source, destination)
            else:
                destination.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(source, destination)

    def tearDown(self) -> None:
        self.temp_directory.cleanup()

    def run_validator(self) -> subprocess.CompletedProcess[str]:
        return subprocess.run(
            [sys.executable, str(self.package / "scripts" / "validate_skill.py")],
            cwd=self.package,
            capture_output=True,
            text=True,
            check=False,
        )

    def test_valid_package_passes(self) -> None:
        result = self.run_validator()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_screenshot_review_contract_rejects_capture_without_full_review(self) -> None:
        browser = self.package / "references" / "browser-validation.md"
        browser.write_text(
            "# Browser Validation\n\nStart the app. Capture a screenshot and continue without opening it.\n",
            encoding="utf-8",
        )
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        for expected in (
            "full-page images for primary route/page types",
            "both sides of material responsive breakpoints",
            "actual inspection of captured images",
            "capture settled UI states",
            "wait for asynchronous content",
            "reviewed post-fix recapture",
        ):
            with self.subTest(expected=expected):
                self.assertIn(expected, result.stdout)

    def test_screenshot_review_contract_accepts_semantic_rewording(self) -> None:
        browser = self.package / "references" / "browser-validation.md"
        content = browser.read_text(encoding="utf-8")
        content = content.replace("full-page screenshots", "entire-page image captures")
        content = content.replace(
            "immediately above and below breakpoints",
            "on either side of material breakpoints",
        )
        content = content.replace("Open and inspect the actual images/diffs", "Actually inspect the captured images/diffs")
        content = content.replace("recapture the same condition", "capture the same condition again")
        content = content.replace(
            "Wait for fonts, asynchronous content, layout, and relevant animations to settle",
            "Wait for fonts, dynamic content, layout, and motion to finish",
        )
        content = content.replace("capture transition frames only when the transition itself is under review", "capture in-progress motion only when reviewing that transition")
        browser.write_text(content, encoding="utf-8")
        result = self.run_validator()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_broken_local_reference_fails(self) -> None:
        readme = self.package / "README.md"
        readme.write_text(readme.read_text(encoding="utf-8") + "\n[Broken](references/missing.md)\n", encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("Broken local link", result.stdout)

    def test_invalid_evaluation_schema_fails(self) -> None:
        cases_path = self.package / "tests" / "evaluation-cases.json"
        cases = json.loads(cases_path.read_text(encoding="utf-8"))
        cases[0].pop("pass_criteria")
        cases_path.write_text(json.dumps(cases, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("pass_criteria", result.stdout)

    def test_reworded_defect_sequence_preserves_semantic_order(self) -> None:
        original = "Identify → Trace Root Cause → Find All Affected Instances → Fix Shared Foundation → Verify All Instances → Prevent Regression"
        replacement = "Trace the underlying cause, locate every affected instance, repair the shared component foundation, confirm the fix, and prevent regressions"
        occurrences = 0
        for filename in ("component-engineering.md", "component-validation.md"):
            component = self.package / "references" / filename
            content = component.read_text(encoding="utf-8")
            occurrences += content.count(original)
            component.write_text(content.replace(original, replacement), encoding="utf-8")
        self.assertEqual(occurrences, 2, "the mutation must replace every duplicate workflow anchor")
        result = self.run_validator()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_reordered_defect_sequence_fails(self) -> None:
        original = "Identify → Trace Root Cause → Find All Affected Instances → Fix Shared Foundation → Verify All Instances → Prevent Regression"
        replacement = "Prevent regression first, verify all instances, repair the shared component foundation, locate every affected instance, and trace the underlying cause"
        occurrences = 0
        for filename in ("component-engineering.md", "component-validation.md"):
            component = self.package / "references" / filename
            content = component.read_text(encoding="utf-8")
            occurrences += content.count(original)
            component.write_text(content.replace(original, replacement), encoding="utf-8")
        self.assertEqual(occurrences, 2, "the mutation must replace every duplicate workflow anchor")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("define cause analysis", result.stdout)

    def test_missing_required_case_fails(self) -> None:
        cases_path = self.package / "tests" / "evaluation-cases.json"
        cases = json.loads(cases_path.read_text(encoding="utf-8"))
        cases[:] = [case for case in cases if case["id"] != "alignment-geometry-one-pixel-contract"]
        cases_path.write_text(json.dumps(cases, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("alignment-geometry-one-pixel-contract", result.stdout)

    def test_agent_readiness_gate_and_evaluation_are_enforced(self) -> None:
        gates_path = self.package / "references" / "quality-gates.md"
        gates = gates_path.read_text(encoding="utf-8")
        readiness_line = next(line for line in gates.splitlines() if line.startswith("| Agent readiness |"))
        gates_path.write_text(gates.replace(readiness_line + "\n", ""), encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("one Agent readiness gate", result.stdout)

        shutil.copy2(PACKAGE_ROOT / "references" / "quality-gates.md", gates_path)
        cases_path = self.package / "tests" / "evaluation-cases.json"
        cases = json.loads(cases_path.read_text(encoding="utf-8"))
        cases_path.write_text(
            json.dumps([case for case in cases if case["id"] != "verify-agent-readiness-with-valid-scope"], ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("verify-agent-readiness-with-valid-scope", result.stdout)

    def test_missing_upstream_reuse_evaluation_fails(self) -> None:
        cases_path = self.package / "tests" / "evaluation-cases.json"
        cases = json.loads(cases_path.read_text(encoding="utf-8"))
        cases[:] = [case for case in cases if case["id"] != "discover-upstream-candidates-before-substantive-ui"]
        cases_path.write_text(json.dumps(cases, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("discover-upstream-candidates-before-substantive-ui", result.stdout)

    def test_upstream_reuse_hierarchy_order_is_enforced(self) -> None:
        reference = self.package / "references" / "shadcn-ecosystem.md"
        content = reference.read_text(encoding="utf-8")
        content = content.replace(
            "Blocks → Compositions → Components → Primitives → Custom",
            "Components → Blocks → Compositions → Primitives → Custom",
        )
        reference.write_text(content, encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("prioritize blocks, compositions, components, primitives, then custom", result.stdout)

    def test_block_partial_adoption_contract_is_enforced(self) -> None:
        reference = self.package / "references" / "shadcn-ecosystem.md"
        content = reference.read_text(encoding="utf-8")
        content = content.replace("Adopt or adapt fitting parts even when the full block does not fit; ", "")
        content = content.replace("beneficial partial adoption", "a useful upstream candidate")
        reference.write_text(content, encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("evaluating block parts for partial adoption", result.stdout)

    def test_block_discovery_covers_product_areas_independently(self) -> None:
        reference = self.package / "references" / "shadcn-ecosystem.md"
        content = reference.read_text(encoding="utf-8")
        changed = content.replace(", data table, and authentication)", ", and authentication)", 1)
        self.assertNotEqual(content, changed, "the mutation must remove one independently searched product area")
        reference.write_text(changed, encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("search independently by relevant block area", result.stdout)

    def test_reuse_evaluation_covers_independent_block_candidates(self) -> None:
        cases_path = self.package / "tests" / "evaluation-cases.json"
        cases = json.loads(cases_path.read_text(encoding="utf-8"))
        case = next(case for case in cases if case["id"] == "reconcile-upstream-reuse-before-acceptance")
        case["prompt"] = case["prompt"].replace("sidebar-01", "a sidebar pattern")
        cases_path.write_text(json.dumps(cases, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("must name candidate block sidebar-01", result.stdout)

    def test_missing_shadcn_base_layer_token_contract_fails(self) -> None:
        foundation_path = self.package / "references" / "component-foundation.md"
        foundation = foundation_path.read_text(encoding="utf-8")
        sentence = "- Treat the shared Tailwind import and the app's theme base layer as separate foundations. In token-based Tailwind v4 setups, verify the base layer applies `border-border` and `outline-ring/50` globally (or a browser-tested equivalent); the shared import alone does not set these semantic defaults. Assert that tokenless upstream `border-*` utilities and default outlines resolve to the theme tokens in both themes on real components such as Sheet/Sidebar, not only on an explicit token probe. Fix a missing default at the base layer rather than coloring individual components.\n"
        self.assertIn(sentence, foundation)
        foundation_path.write_text(foundation.replace(sentence, ""), encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("Tailwind v4 semantic border/outline defaults are missing", result.stdout)

    def test_missing_composition_token_parity_contract_fails(self) -> None:
        foundation_path = self.package / "references" / "component-foundation.md"
        foundation = foundation_path.read_text(encoding="utf-8")
        sentence = "- When reusing a shadcn composition, register the full semantic token set its source consumes. In Tailwind v4, map each required `--color-*` alias in `@theme inline` and define the matching role variables for both themes. For Sidebar, verify primary, accent, border, and ring utilities against their corresponding `--sidebar-*` variables on the real rendered composition; a generic border probe does not prove component-specific token parity.\n"
        self.assertIn(sentence, foundation)
        foundation_path.write_text(foundation.replace(sentence, ""), encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("full token set consumed by reused compositions", result.stdout)

    def test_missing_static_route_regression_contract_fails(self) -> None:
        for relative in ("scripts/check_static_routes.py", "tests/test_check_static_routes.py"):
            with self.subTest(relative=relative):
                (self.package / relative).unlink()
                result = self.run_validator()
                self.assertNotEqual(result.returncode, 0)
                self.assertIn(f"Required file is missing: {relative}", result.stdout)
                source = PACKAGE_ROOT / relative
                destination = self.package / relative
                destination.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(source, destination)

    def test_missing_skill_evolution_evaluations_fail(self) -> None:
        required_ids = (
            "discover-new-official-capabilities-selectively",
            "correct-guidance-only-with-verified-scope",
            "separate-project-defect-from-skill-gap",
        )
        original = json.loads((PACKAGE_ROOT / "tests" / "evaluation-cases.json").read_text(encoding="utf-8"))
        cases_path = self.package / "tests" / "evaluation-cases.json"
        for case_id in required_ids:
            with self.subTest(case_id=case_id):
                cases = [case for case in original if case["id"] != case_id]
                cases_path.write_text(json.dumps(cases, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
                result = self.run_validator()
                self.assertNotEqual(result.returncode, 0)
                self.assertIn(case_id, result.stdout)

    def test_missing_guidance_feedback_loop_fails(self) -> None:
        gates_path = self.package / "references" / "quality-gates.md"
        gates = gates_path.read_text(encoding="utf-8")
        marker = "## Guidance discrepancy feedback\n"
        self.assertIn(marker, gates)
        gates_path.write_text(gates.split(marker, 1)[0], encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("evidence-based guidance feedback loop", result.stdout)

    def test_psi_contract_rejects_api_key_as_the_only_post_deploy_path(self) -> None:
        performance_path = self.package / "references" / "performance.md"
        performance = performance_path.read_text(encoding="utf-8")
        start = performance.index("### Post-deployment PSI")
        end = performance.index("\n6. If a score", start)
        performance_path.write_text(
            performance[:start]
            + "### Post-deployment PSI\n\nAfter deployment, query the PSI API. An API key is required and missing credentials block the performance gate.\n"
            + performance[end:],
            encoding="utf-8",
        )
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("browser-first live report procedure", result.stdout)

    def test_runtime_interaction_contract_cannot_be_removed(self) -> None:
        performance_path = self.package / "references" / "performance.md"
        performance = performance_path.read_text(encoding="utf-8")
        start = performance.index("## Runtime interaction profiling")
        end = performance.index("## Execution and regression control", start)
        performance_path.write_text(performance[:start] + performance[end:], encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("Performance reference must define runtime interaction profiling", result.stdout)

    def test_runtime_interaction_evaluation_cannot_be_removed(self) -> None:
        cases_path = self.package / "tests" / "evaluation-cases.json"
        cases = json.loads(cases_path.read_text(encoding="utf-8"))
        cases_path.write_text(
            json.dumps([case for case in cases if case["id"] != "profile-runtime-interaction-performance"], ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("profile-runtime-interaction-performance", result.stdout)

    def test_psi_contract_rejects_default_api_automation_without_need_basis(self) -> None:
        performance_path = self.package / "references" / "performance.md"
        performance = performance_path.read_text(encoding="utf-8")
        performance = performance.replace(
            "Consider API-based PSI/CrUX monitoring only when project scale, deployment frequency, monitoring needs, and maintenance cost justify automation.",
            "Add API-based PSI/CrUX monitoring to every project deployment.",
        )
        performance_path.write_text(performance, encoding="utf-8")
        result = self.run_validator()
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("need-based API automation", result.stdout)

    def test_feedback_loop_allows_semantic_rewording(self) -> None:
        gates_path = self.package / "references" / "quality-gates.md"
        gates = gates_path.read_text(encoding="utf-8")
        marker = "## Guidance discrepancy feedback\n"
        self.assertIn(marker, gates)
        gates = gates.split(marker, 1)[0] + marker + (
            "When authoritative upstream documentation or runtime results seem to contradict an instruction, "
            "reproduce the behavior, confirm versions, and verify evidence before deciding. Classify an app-specific bug versus "
            "a generalizable lesson, and check whether execution failed rather than the rule.\n\n"
            "If the repository is authorized for maintenance, make the smallest correction and test it. Otherwise, "
            "handoff a concrete proposal.\n"
        )
        gates_path.write_text(gates, encoding="utf-8")
        result = self.run_validator()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
