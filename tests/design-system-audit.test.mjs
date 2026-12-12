import test from "node:test";
import assert from "node:assert/strict";
import { analyzeInventory, INTERACTION_SELECTOR, INVENTORY_SELECTOR } from "../scripts/design-system-audit.mjs";
import { attachSourceTrace } from "../scripts/source-component-inventory.mjs";

function makeRecord(index, overrides = {}) {
  return {
    route: index === 0 ? "/projects/" : "/tasks/",
    page: "projects",
    region: "header",
    role: "button",
    component: "button",
    variant: "outline",
    size: "default",
    purpose: "action",
    theme: "light",
    viewport: "desktop",
    state: "default",
    element: `button[${index}]`,
    metrics: { height: 32, paddingTop: 4, paddingRight: 10, paddingBottom: 4, paddingLeft: 10, gap: 6, fontSize: 14, lineHeight: 20, borderRadius: 8, borderWidth: 1, iconWidth: 16, iconHeight: 16, color: "rgb(20, 20, 20)", backgroundColor: "rgb(255, 255, 255)", borderColor: "rgb(220, 220, 220)" },
    ...overrides,
    metrics: { height: 32, paddingTop: 4, paddingRight: 10, paddingBottom: 4, paddingLeft: 10, gap: 6, fontSize: 14, lineHeight: 20, borderRadius: 8, borderWidth: 1, iconWidth: 16, iconHeight: 16, color: "rgb(20, 20, 20)", backgroundColor: "rgb(255, 255, 255)", borderColor: "rgb(220, 220, 220)", ...overrides.metrics },
  };
}

test("reports a mutated geometry outlier as a review candidate", () => {
  const baseline = Array.from({ length: 8 }, (_, index) => makeRecord(index));
  assert.equal(analyzeInventory(baseline).candidateCount, 0);

  const mutated = baseline.map((record, index) => index === 7
    ? { ...record, route: "/settings/", element: "button[mutated]", metrics: { ...record.metrics, height: 40 } }
    : record);
  const result = analyzeInventory(mutated);
  const height = result.candidates.find((candidate) => candidate.metric === "height");
  assert.ok(height, "the 40px control must be reported against the 32px peer distribution");
  assert.equal(height.outliers.length, 1);
  assert.match(height.interpretation, /does not establish a defect/);
});

test("compares shared peers across routes while retaining region and semantic context", () => {
  const records = Array.from({ length: 8 }, (_, index) => makeRecord(index, {
    page: index < 4 ? "projects" : "tasks",
    metrics: { height: index === 7 ? 40 : 32 },
  }));
  const shared = analyzeInventory(records).candidates.find((candidate) => candidate.metric === "height");
  assert.ok(shared, "shared components can be compared across page families");
  assert.equal(shared.dimensions.page, "projects|tasks");

  const otherRegion = records.map((record) => ({ ...record, region: "form" }));
  assert.notEqual(analyzeInventory([...records, ...otherRegion]).candidateCount, 0);
  assert.ok(analyzeInventory([...records, ...otherRegion]).groups.some((group) => group.dimensions.region === "header"));
});

test("keeps intentional variants, themes, states, and contexts in separate groups", () => {
  const records = [
    ...Array.from({ length: 6 }, (_, index) => makeRecord(index)),
    makeRecord(6, { size: "sm", metrics: { height: 28 } }),
    makeRecord(7, { theme: "dark", metrics: { color: "rgb(245, 245, 245)" } }),
    makeRecord(8, { state: "hover", metrics: { backgroundColor: "rgb(240, 240, 240)" } }),
    makeRecord(9, { region: "form", metrics: { paddingLeft: 12 } }),
  ];
  const result = analyzeInventory(records);
  assert.equal(result.candidateCount, 0);
  assert.equal(result.groupCount, 5);
});

test("ignores undersampled differences instead of turning them into defects", () => {
  const records = [makeRecord(0), makeRecord(1), makeRecord(2, { metrics: { height: 40 } })];
  assert.equal(analyzeInventory(records).candidateCount, 0);
});

test("separates menu dimensions when item and separator compositions differ", () => {
  const shortMenu = Array.from({ length: 4 }, (_, index) => makeRecord(index, {
    role: "menu",
    component: "dropdown-menu-content",
    region: "overlay",
    purpose: "overlay-surface",
    composition: "items:3;labels:0;separators:1",
    metrics: { height: 101 },
  }));
  const structuredMenu = Array.from({ length: 4 }, (_, index) => makeRecord(index + 4, {
    role: "menu",
    component: "dropdown-menu-content",
    region: "overlay",
    purpose: "overlay-surface",
    composition: "items:3;labels:1;separators:2",
    metrics: { height: 158 },
  }));
  assert.equal(analyzeInventory([...shortMenu, ...structuredMenu]).candidateCount, 0);
});

test("finds a rare color candidate only inside an equivalent semantic group", () => {
  const records = Array.from({ length: 10 }, (_, index) => makeRecord(index, {
    metrics: { color: index === 9 ? "rgb(0, 128, 0)" : "rgb(20, 20, 20)" },
  }));
  const color = analyzeInventory(records).candidates.find((candidate) => candidate.metric === "color");
  assert.ok(color);
  assert.equal(color.outliers.length, 1);
});

test("keeps explicit semantic color intents separate", () => {
  const records = Array.from({ length: 8 }, (_, index) => makeRecord(index, {
    component: "badge",
    variant: "outline",
    colorIntent: index < 4 ? "border-success+text-success" : "border-warning+text-warning",
    metrics: { color: index < 4 ? "rgb(20, 100, 40)" : "rgb(120, 90, 20)" },
  }));
  assert.equal(analyzeInventory(records).candidateCount, 0);
});

test("does not compare leading-icon horizontal position as concentric alignment", () => {
  const records = Array.from({ length: 8 }, (_, index) => makeRecord(index, {
    hasText: true,
    metrics: { iconWidth: 16, iconCenterDeltaX: index < 7 ? -24 : 24 },
  }));
  assert.equal(analyzeInventory(records).candidateCount, 0);
});

test("checks centering only for icons whose component semantics require it", () => {
  const centeredButtons = Array.from({ length: 8 }, (_, index) => makeRecord(index, {
    role: "button",
    component: "svg:button",
    isIconRecord: true,
    hasText: false,
    metrics: { iconCenterDeltaX: index === 7 ? 8 : 0 },
  }));
  assert.ok(analyzeInventory(centeredButtons).candidates.some((candidate) => candidate.metric === "iconCenterDeltaX"));

  const trailingChevrons = Array.from({ length: 8 }, (_, index) => makeRecord(index, {
    role: "combobox",
    component: "svg:select-trigger",
    isIconRecord: true,
    hasText: false,
    metrics: { iconCenterDeltaX: index === 7 ? -54 : 56 },
  }));
  assert.equal(analyzeInventory(trailingChevrons).candidates.some((candidate) => candidate.metric === "iconCenterDeltaX"), false);
});

test("does not treat inherited avatar type or distinct explicit text scales as typography defects", () => {
  const avatarRoots = Array.from({ length: 8 }, (_, index) => makeRecord(index, {
    role: "span",
    component: "avatar",
    hasText: true,
    metrics: { fontSize: index < 4 ? 12 : 14, lineHeight: index < 4 ? 18 : 21 },
  }));
  assert.equal(analyzeInventory(avatarRoots).candidates.some((candidate) => ["fontSize", "lineHeight"].includes(candidate.metric)), false);

  const links = [
    ...Array.from({ length: 4 }, (_, index) => makeRecord(index, { role: "link", component: "a:link", size: "unspecified/text-xs", metrics: { fontSize: 12, lineHeight: 16 } })),
    ...Array.from({ length: 4 }, (_, index) => makeRecord(index + 4, { role: "link", component: "a:link", size: "unspecified/text-sm", metrics: { fontSize: 14, lineHeight: 20 } })),
  ];
  assert.equal(analyzeInventory(links).candidateCount, 0);
});

test("keeps semantically styled small links separate from default action links", () => {
  const records = [
    ...Array.from({ length: 6 }, (_, index) => makeRecord(index, {
      role: "link",
      component: "a:link",
      purpose: "link-action",
      size: "unspecified",
      colorIntent: "unmarked",
      metrics: { fontSize: 14, lineHeight: 20, color: "rgb(20, 20, 20)" },
    })),
    ...Array.from({ length: 2 }, (_, index) => makeRecord(index + 6, {
      role: "link",
      component: "a:link",
      purpose: "link-action",
      size: "text-xs",
      colorIntent: "text-muted-foreground",
      metrics: { fontSize: 12, lineHeight: 16, color: "rgb(96, 96, 96)" },
    })),
  ];

  assert.equal(analyzeInventory(records).candidateCount, 0);
  assert.ok(analyzeInventory(records).groups.some(({ dimensions }) => dimensions.size === "text-xs"));
  assert.ok(analyzeInventory(records).groups.some(({ dimensions }) => dimensions.colorIntent === "text-muted-foreground"));
});

test("does not compare inline prose links with standalone link actions", () => {
  const records = [
    ...Array.from({ length: 6 }, (_, index) => makeRecord(index, {
      role: "link",
      component: "a:link",
      purpose: "link-action",
      metrics: { fontSize: 14, lineHeight: 20, color: "rgb(20, 20, 20)" },
    })),
    ...Array.from({ length: 2 }, (_, index) => makeRecord(index + 6, {
      role: "link",
      component: "a:link",
      purpose: "inline-content-link",
      metrics: { fontSize: 13, lineHeight: 20.8, color: "rgb(96, 96, 96)" },
    })),
  ];

  assert.equal(analyzeInventory(records).candidateCount, 0);
  assert.ok(analyzeInventory(records).groups.some(({ dimensions }) => dimensions.purpose === "inline-content-link"));
});

test("deduplicates identical anomaly evidence across locale, theme, and viewport while retaining contexts", () => {
  const makeContext = (theme, viewport, locale, route) => Array.from({ length: 4 }, (_, index) => makeRecord(index, {
    route,
    locale,
    theme,
    viewport,
    element: index === 3 ? "button[mutated]" : `button[${index}]`,
    metrics: { height: index === 3 ? 40 : 32 },
  }));
  const result = analyzeInventory([
    ...makeContext("light", "mobile", "en-US", "/projects/"),
    ...makeContext("dark", "desktop", "vi-VN", "/vi/projects/"),
  ]);
  assert.equal(result.candidateCount, 1);
  assert.equal(result.candidates[0].outliers.length, 2);
  assert.equal(result.candidates[0].contexts.length, 2);
});

test("does not deduplicate distinct semantic color evidence across themes", () => {
  const makeTheme = (theme, outlierColor) => Array.from({ length: 10 }, (_, index) => makeRecord(index, {
    route: "/projects/",
    theme,
    element: index === 9 ? "button[mutated]" : `button[${index}]`,
    metrics: { color: index === 9 ? outlierColor : "rgb(20, 20, 20)" },
  }));
  const result = analyzeInventory([
    ...makeTheme("light", "rgb(0, 128, 0)"),
    ...makeTheme("dark", "rgb(180, 20, 20)"),
  ]);
  assert.equal(result.candidateCount, 2);
  assert.equal(new Set(result.candidates.map((candidate) => candidate.frequencies.find(({ count }) => count === 1)?.value)).size, 2);
});

test("collector selectors include keyboard semantics and every menu-item state role", () => {
  assert.match(INVENTORY_SELECTOR, /(?:^|,\s*)kbd(?:,|$)/);
  assert.match(INVENTORY_SELECTOR, /\[role\]/);
  for (const role of ["menuitem", "menuitemcheckbox", "menuitemradio", "option"]) {
    assert.ok(INTERACTION_SELECTOR.includes(`[role=${role}]`), `${role} must be sampled for interaction states`);
  }
});

test("attaches shared implementation and caller trace without pretending to identify one runtime call site", () => {
  const inventory = {
    sourceMap: {
      slots: {
        button: {
          definitions: [{ component: "Button", file: "src/components/ui/button.tsx", line: 24 }],
          consumers: [{ component: "Button", file: "src/components/screens/home.tsx", line: 41, variant: "outline", size: "sm", visualOverrideCandidates: ["h-9"] }],
        },
      },
    },
  };
  const records = attachSourceTrace([
    makeRecord(0, { attributes: { dataSlot: "button" } }),
    makeRecord(1, { attributes: { dataSlot: "unmapped-part" } }),
    makeRecord(2, { attributes: {} }),
  ], inventory);

  assert.equal(records[0].sourceTrace.status, "mapped");
  assert.equal(records[0].sourceTrace.definitions[0].file, "src/components/ui/button.tsx");
  assert.equal(records[0].sourceTrace.consumers[0].visualOverrideCandidates[0], "h-9");
  assert.match(records[0].sourceTrace.callSiteMatch, /not instrumented/);
  assert.equal(records[1].sourceTrace.status, "unmapped-slot");
  assert.equal(records[2].sourceTrace.status, "no-data-slot");

  const missingDefinition = attachSourceTrace([records[0]], { sourceMap: { slots: {} } });
  assert.equal(missingDefinition[0].sourceTrace.status, "unmapped-slot", "removing the shared slot mapping must be visible instead of silently passing as traced");
});

test("cross-context parity catches a two-route state mismatch across different regions", () => {
  const common = {
    page: "landing",
    role: "menuitemradio",
    component: "dropdown-menu-radio-item",
    variant: "default",
    size: "text-sm",
    purpose: "overlay-item",
    colorIntent: "bg-accent+text-accent-foreground",
    locale: "en-US",
    theme: "light",
    viewport: "desktop",
    motion: "normal",
    state: "focus-visible+highlighted+selected",
  };
  const records = [
    makeRecord(0, { ...common, route: "/", region: "overlay", attributes: { dataSlot: "dropdown-menu-radio-item" }, metrics: { outline: "solid 1px rgb(30 30 30)" } }),
    makeRecord(1, { ...common, page: "dashboard", route: "/dashboard/", region: "overlay", attributes: { dataSlot: "dropdown-menu-radio-item" }, metrics: { outline: "none 0px rgba(0, 0, 0, 0)" } }),
  ];
  const result = analyzeInventory(records);
  assert.equal(result.candidateCount, 0, "two routes are below the statistical outlier sample size");
  const candidate = result.routeParityCandidates.find(({ metric }) => metric === "outline");
  assert.ok(candidate, "paired component states must be compared independently of outlier statistics");
  assert.equal(candidate.contexts.length, 2);
  assert.match(candidate.interpretation, /confirm intentional/);
});

test("cross-context parity does not compare unlike component compositions", () => {
  const records = [
    makeRecord(0, { route: "/dashboard/", region: "header", composition: "label;icon-slot:none", metrics: { height: 32 } }),
    makeRecord(1, { route: "/settings/", region: "main-content", composition: "label;icon-slot:leading", metrics: { height: 40 } }),
  ];
  const result = analyzeInventory(records);
  assert.equal(result.candidateCount, 0, "different compositions are not equivalent peers even when all other labels match");
  assert.equal(result.routeParityCount, 0);
});

test("normative contracts detect a consistently wrong common-mode measurement", () => {
  const records = Array.from({ length: 6 }, (_, index) => makeRecord(index, {
    route: index % 2 ? "/dashboard/" : "/",
    page: index % 2 ? "dashboard" : "landing",
    region: index % 2 ? "workspace-toolbar" : "public-header",
    role: "kbd",
    component: "kbd",
    metrics: { height: 20, textRangeCenterDeltaY: 0, glyphInkCenterDeltaY: 1.5 },
  }));
  const contract = {
    id: "keyboard-glyph-ink-center",
    match: { role: "kbd", component: "kbd" },
    metric: "glyphInkCenterDeltaY",
    maxAbs: 1,
    minimumCount: 1,
    source: "project design contract and current shadcn Kbd composition",
    reason: "The glyph ink center stays within one CSS pixel of its key surface center.",
  };
  const result = analyzeInventory(records, { contracts: [contract] });
  assert.equal(result.candidateCount, 0, "identical wrong values create no distribution outlier");
  assert.ok(result.routeParityCount >= 0);
  assert.equal(result.normativeFindings.length, 1);
  assert.equal(result.normativeFindings[0].status, "violation");
  assert.equal(result.normativeFindings[0].violations.length, 6);
  assert.equal(result.normativeFindings[0].violations[0].value, 1.5);
});

test("normative checks keep DOM range geometry distinct from Canvas glyph ink metrics", () => {
  const records = Array.from({ length: 4 }, (_, index) => makeRecord(index, {
    role: "kbd",
    component: "kbd",
    metrics: { textRangeCenterDeltaY: 0, glyphInkCenterDeltaY: index < 3 ? 0.5 : -0.75 },
  }));
  const result = analyzeInventory(records, {
    contracts: [{
      id: "ink-center",
      match: { component: "kbd" },
      metric: "glyphInkCenterDeltaY",
      maxAbs: 1,
      source: "approved keyboard shortcut composition",
      reason: "Canvas actual glyph bounds check optical centering separately from Range bounds.",
    }],
  });
  assert.equal(result.normativeFindings.length, 0);
  assert.ok(result.groups.some(({ metrics }) => metrics.textRangeCenterDeltaY?.median === 0));
  assert.ok(result.groups.some(({ metrics }) => metrics.glyphInkCenterDeltaY?.median === 0.5));
});
