#!/usr/bin/env python3
"""Preflight exported routes using directory-index static-host semantics.

This checks file mapping only. It does not replace browser checks against the
actual hosting target, whose redirects and rewrite rules may differ.
"""

from __future__ import annotations

import argparse
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit


class RouteMappingError(ValueError):
    """Raised when a requested URL cannot be mapped safely to export output."""


def _normalize_base_path(base_path: str) -> str:
    parsed = urlsplit(base_path)
    if parsed.scheme or parsed.netloc or parsed.query or parsed.fragment:
        raise RouteMappingError("base path must be a URL path, not a full URL")
    value = unquote(parsed.path)
    parts = PurePosixPath(value).parts
    if any(part in (".", "..") for part in parts):
        raise RouteMappingError("base path cannot contain traversal segments")
    return "/" + value.strip("/") if value.strip("/") else ""


def output_path_for_route(output_dir: Path, route: str, base_path: str = "/") -> Path:
    """Map a public URL path to its static file without assuming host rewrites."""
    parsed = urlsplit(route)
    if parsed.scheme or parsed.netloc or not parsed.path.startswith("/"):
        raise RouteMappingError(f"route must be an absolute URL path: {route!r}")

    route_path = unquote(parsed.path)
    base = _normalize_base_path(base_path)
    if base:
        if route_path == base:
            route_path = "/"
        elif route_path.startswith(base + "/"):
            route_path = route_path[len(base) :]
        else:
            raise RouteMappingError(
                f"route {route!r} is outside configured base path {base!r}"
            )

    segments = [segment for segment in route_path.split("/") if segment]
    if any(segment in (".", "..") for segment in segments):
        raise RouteMappingError(f"route cannot contain traversal segments: {route!r}")

    if not segments:
        relative = Path("index.html")
    elif segments[-1].endswith(".html"):
        relative = Path(*segments)
    else:
        relative = Path(*segments) / "index.html"

    return output_dir / relative


def validate_routes(output_dir: Path, routes: list[str], base_path: str = "/") -> list[str]:
    """Return actionable errors for required routes missing from a static export."""
    errors: list[str] = []
    for route in routes:
        try:
            target = output_path_for_route(output_dir, route, base_path)
        except RouteMappingError as exc:
            errors.append(f"{route}: {exc}")
            continue

        if target.is_file():
            continue

        relative = target.relative_to(output_dir)
        extensionless = (
            relative.parent.parent / f"{relative.parent.name}.html"
            if relative.parent != Path(".")
            else Path(f"{relative.stem}.html")
        )
        alternate = output_dir / extensionless
        if alternate.is_file():
            reason = (
                f"found {alternate}, but {route!r} requires {target}; "
                "an extensionless rewrite must be verified on the actual host"
            )
        else:
            reason = f"expected generated file {target}"
        errors.append(f"{route}: {reason}")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True, help="static export output directory")
    parser.add_argument("--base-path", default="/", help="public URL base path, such as /docs")
    parser.add_argument("--route", action="append", required=True, help="required public path; repeat per route")
    args = parser.parse_args()

    output_dir = args.output.resolve()
    if not output_dir.is_dir():
        parser.error(f"output directory does not exist: {output_dir}")

    errors = validate_routes(output_dir, args.route, args.base_path)
    if errors:
        for error in errors:
            print(f"FAIL {error}")
        print(f"Static route preflight failed: {len(errors)} of {len(args.route)} routes.")
        return 1

    for route in args.route:
        target = output_path_for_route(output_dir, route, args.base_path)
        print(f"PASS {route} -> {target.relative_to(output_dir)}")
    print(f"Static route preflight passed: {len(args.route)} routes. Verify them again in a browser on the actual host or a target-equivalent preview.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
