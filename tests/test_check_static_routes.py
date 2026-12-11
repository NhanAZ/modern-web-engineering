from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from check_static_routes import RouteMappingError, output_path_for_route, validate_routes


class StaticRouteMappingTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp = tempfile.TemporaryDirectory()
        self.output = Path(self.temp.name)

    def tearDown(self) -> None:
        self.temp.cleanup()

    def write(self, relative: str) -> Path:
        target = self.output / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text("<html></html>", encoding="utf-8")
        return target

    def test_directory_index_routes_resolve_under_a_base_path(self) -> None:
        self.write("index.html")
        self.write("services/index.html")
        self.write("vi/services/index.html")

        errors = validate_routes(
            self.output,
            ["/demo/", "/demo/services/", "/demo/vi/services/"],
            "/demo",
        )

        self.assertEqual(errors, [])
        self.assertEqual(
            output_path_for_route(self.output, "/demo/services", "/demo"),
            self.output / "services/index.html",
        )

    def test_explicit_html_route_maps_to_that_file(self) -> None:
        self.write("services.html")

        self.assertEqual(
            validate_routes(self.output, ["/services.html"]),
            [],
        )

    def test_extensionless_link_does_not_accept_html_file_alias(self) -> None:
        self.write("services.html")

        errors = validate_routes(self.output, ["/services"])

        self.assertEqual(len(errors), 1)
        self.assertIn("found", errors[0])
        self.assertIn("services.html", errors[0])
        self.assertIn("rewrite must be verified", errors[0])

    def test_nested_extensionless_link_does_not_accept_html_file_alias(self) -> None:
        self.write("vi/services.html")

        errors = validate_routes(self.output, ["/demo/vi/services/"], "/demo")

        self.assertEqual(len(errors), 1)
        self.assertIn(str(self.output / "vi" / "services.html"), errors[0])
        self.assertIn("rewrite must be verified", errors[0])

    def test_route_outside_base_path_fails(self) -> None:
        errors = validate_routes(self.output, ["/services/"], "/demo")

        self.assertEqual(len(errors), 1)
        self.assertIn("outside configured base path", errors[0])

    def test_encoded_traversal_fails(self) -> None:
        with self.assertRaises(RouteMappingError):
            output_path_for_route(self.output, "/demo/%2e%2e/private", "/demo")

    def test_mutating_directory_index_to_html_file_breaks_route_contract(self) -> None:
        route_index = self.write("services/index.html")
        self.assertEqual(validate_routes(self.output, ["/services/"]), [])

        route_index.unlink()
        route_index.parent.rmdir()
        self.write("services.html")

        self.assertTrue(validate_routes(self.output, ["/services/"]))


if __name__ == "__main__":
    unittest.main()
