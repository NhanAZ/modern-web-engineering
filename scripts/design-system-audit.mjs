#!/usr/bin/env node

import { createRequire } from "node:module";
import path from "node:path";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { attachSourceTrace } from "./source-component-inventory.mjs";

const GROUP_FIELDS = ["page", "region", "role", "component", "variant", "size", "purpose", "composition", "colorIntent", "locale", "theme", "viewport", "motion", "state"];
const GROUP_KEY_FIELDS = GROUP_FIELDS.filter((field) => field !== "page");
const PARITY_FIELDS = ["role", "component", "variant", "size", "purpose", "composition", "colorIntent", "locale", "theme", "viewport", "motion", "state"];
const PARITY_METRICS = [
  "height", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "gap", "fontSize", "lineHeight", "borderRadius", "borderWidth",
  "contentInsetStart", "iconCenterDeltaX", "iconCenterDeltaY", "textRangeCenterDeltaY", "glyphInkCenterDeltaY",
  "color", "backgroundColor", "borderColor", "boxShadow", "outline", "display", "alignItems", "justifyContent", "transition", "animation",
];
export const INVENTORY_SELECTOR = "button, input, textarea, select, a[href], [role], [data-slot], svg, kbd";
export const INTERACTION_SELECTOR = "button, input, textarea, select, a[href], [role=button], [role=link], [role=menuitem], [role=menuitemcheckbox], [role=menuitemradio], [role=option], [role=tab]";
const NUMERIC_THRESHOLDS = {
  height: 1,
  paddingTop: 1,
  paddingRight: 1,
  paddingBottom: 1,
  paddingLeft: 1,
  gap: 1,
  fontSize: 0.5,
  lineHeight: 1,
  borderRadius: 1,
  borderWidth: 0.5,
  iconWidth: 1,
  iconHeight: 1,
  contentInsetStart: 1,
  iconCenterDeltaX: 1,
  iconCenterDeltaY: 1,
  textCenterDeltaY: 1,
  textRangeCenterDeltaY: 1,
  glyphInkCenterDeltaY: 1,
};
const COLOR_FIELDS = ["color", "backgroundColor", "borderColor"];

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function frequencies(values) {
  const counts = new Map();
  for (const value of values) counts.set(String(value), (counts.get(String(value)) ?? 0) + 1);
  return [...counts.entries()].map(([value, count]) => ({ value, count })).sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
}

function finite(values) {
  return values.filter((value) => Number.isFinite(value));
}

function metricApplies(metric, sample) {
  const role = sample.role;
  const component = sample.component;
  const controlRoles = new Set(["button", "textbox", "searchbox", "combobox", "listbox", "checkbox", "radio", "switch", "slider", "tab", "menuitem", "menuitemcheckbox", "menuitemradio", "option", "progressbar"]);
  const styledLink = role === "link" && Boolean(sample.attributes?.dataSlot);
  if (sample.isIconRecord) {
    const iconOwner = controlRoles.has(role) || styledLink || /(?:avatar|badge|checkbox|radio-group-item|switch|slider)/.test(component);
    if (!iconOwner) return false;
    if (["iconWidth", "iconHeight", "iconCenterDeltaY"].includes(metric)) return true;
    if (metric === "iconCenterDeltaX") return !sample.hasText && ["button", "checkbox", "radio", "switch", "slider"].includes(role) && !component.includes("select-trigger");
    return false;
  }
  if (["textCenterDeltaY", "contentInsetStart"].includes(metric)) {
    if (metric === "textCenterDeltaY") return controlRoles.has(role) || styledLink || /avatar-fallback|badge/.test(component);
    return (["button", "menuitem", "menuitemcheckbox", "menuitemradio", "option", "tab"].includes(role) || styledLink) && sample.hasText;
  }
  if (metric === "textRangeCenterDeltaY") return controlRoles.has(role) || role === "kbd" || styledLink || /avatar-fallback|badge/.test(component);
  if (metric === "glyphInkCenterDeltaY") return role === "kbd" && component === "kbd" && !sample.isIconRecord;
  if (["fontSize", "lineHeight"].includes(metric)) return sample.hasText && !component.startsWith("svg:") && component !== "avatar" && !["td", "th", "tr", "table"].includes(role);
  if (["paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "gap", "borderRadius", "borderWidth"].includes(metric)) {
    return controlRoles.has(role) || styledLink || Boolean(sample.attributes?.dataSlot) || ["menu", "listbox", "dialog", "grid"].includes(role);
  }
  if (metric === "height") {
    if (controlRoles.has(role) || styledLink || /^(?:avatar|badge|checkbox|radio-group-item|switch|slider|progress)$/.test(component)) return true;
    return ["menu", "listbox", "menuitem", "menuitemcheckbox", "menuitemradio", "option"].includes(role);
  }
  if (metric === "iconCenterDeltaX") return sample.metrics?.iconWidth != null && !sample.hasText;
  if (["iconCenterDeltaY", "iconWidth", "iconHeight"].includes(metric)) return sample.metrics?.iconWidth != null;
  if (metric === "gap") return ["flex", "inline-flex", "grid", "inline-grid"].includes(sample.metrics?.display);
  return true;
}

function groupKey(record) {
  return GROUP_KEY_FIELDS.map((field) => record[field] ?? "unspecified").join("\u001f");
}

function candidateId(candidate) {
  return `${candidate.groupKey}\u001f${candidate.metric}`;
}

function candidateFingerprint(candidate) {
  const context = { ...candidate.dimensions };
  for (const field of ["locale", "theme", "viewport", "motion"]) delete context[field];
  const round = (value) => typeof value === "number" ? Math.round(value * 100) / 100 : value;
  const normalizeFrequencyValue = (value) => typeof value === "string" && /^-?\d+(?:\.\d+)?$/.test(value) ? round(Number(value)) : value;
  const normalizeLocalizedRoute = (route, locale) => {
    const localeLower = String(locale ?? "").toLowerCase();
    const segments = [localeLower, localeLower.split("-")[0]].filter(Boolean);
    for (const segment of segments) if (route.startsWith(`/${segment}/`)) return route.slice(segment.length + 1);
    return route;
  };
  return JSON.stringify({
    context,
    metric: candidate.metric,
    frequencies: candidate.frequencies.map(({ value, count }) => [normalizeFrequencyValue(value), count]).sort((a, b) => String(a[0]).localeCompare(String(b[0]))),
    outliers: candidate.outliers.map(({ route, locale, element, value }) => [normalizeLocalizedRoute(route, locale), element, round(value)]).sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b))),
  });
}

/** Group only semantically comparable instances. The returned candidates are leads, never automatic defects. */
export function analyzeInventory(records, { minimumGroupSize = 4, contracts = [] } = {}) {
  const grouped = new Map();
  for (const record of records) {
    const key = groupKey(record);
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(record);
  }

  const summaries = [];
  const candidates = [];
  for (const [key, samples] of grouped) {
    const dimensions = Object.fromEntries(GROUP_FIELDS.map((field) => [
      field,
      field === "page" ? [...new Set(samples.map((sample) => sample.page ?? "unspecified"))].sort().join("|") : samples[0][field] ?? "unspecified",
    ]));
    const summary = { key, dimensions, count: samples.length, metrics: {}, samples };
    for (const [metric, tolerance] of Object.entries(NUMERIC_THRESHOLDS)) {
      const comparable = samples.filter((sample) => metricApplies(metric, sample));
      const values = finite(comparable.map((sample) => sample.metrics?.[metric]));
      if (values.length < minimumGroupSize) continue;
      const center = median(values);
      const deviations = values.map((value) => Math.abs(value - center));
      const mad = median(deviations);
      const outliers = comparable.filter((sample) => {
        const value = sample.metrics?.[metric];
        const deviation = Math.abs(value - center);
        return Number.isFinite(value) && deviation > tolerance && (mad === 0 || deviation > 3 * mad);
      });
      summary.metrics[metric] = { median: center, mad, frequencies: frequencies(values) };
      if (outliers.length) candidates.push({
        groupKey: key,
        dimensions,
        metric,
        median: center,
        mad,
        frequencies: frequencies(values),
        outliers: outliers.map((sample) => ({ route: sample.route, locale: sample.locale, element: sample.element, value: sample.metrics[metric], state: sample.state, theme: sample.theme, viewport: sample.viewport })),
        interpretation: "investigate: outlier status alone does not establish a defect",
      });
    }
    for (const metric of COLOR_FIELDS) {
      const values = samples.filter((sample) => !sample.isIconRecord || metricApplies("iconWidth", sample)).map((sample) => sample.metrics?.[metric]).filter((value) => typeof value === "string" && value.length > 0);
      if (values.length < Math.max(minimumGroupSize, 5)) continue;
      const distribution = frequencies(values);
      const rare = new Set(distribution.filter((entry) => entry.count / values.length <= 0.2).map((entry) => entry.value));
      summary.metrics[metric] = { frequencies: distribution };
      if (distribution.length > 1 && rare.size) candidates.push({
        groupKey: key,
        dimensions,
        metric,
        frequencies: distribution,
        outliers: samples.filter((sample) => (!sample.isIconRecord || metricApplies("iconWidth", sample)) && rare.has(sample.metrics?.[metric])).map((sample) => ({ route: sample.route, locale: sample.locale, element: sample.element, value: sample.metrics[metric], state: sample.state, theme: sample.theme, viewport: sample.viewport })),
        interpretation: "investigate semantic token, state, and usage intent before changing color",
      });
    }
    summaries.push(summary);
  }

  const routeParityCandidates = findContextParityCandidates(records);
  const normativeFindings = evaluateNormativeContracts(records, contracts);
  const uniqueGroups = [...new Map(candidates.map((candidate) => [candidateId(candidate), candidate])).values()];
  const deduplicatedByEvidence = new Map();
  for (const candidate of uniqueGroups) {
    const fingerprint = candidateFingerprint(candidate);
    const existing = deduplicatedByEvidence.get(fingerprint);
    if (!existing) {
      deduplicatedByEvidence.set(fingerprint, { ...candidate, contexts: [candidate.dimensions] });
      continue;
    }
    existing.contexts.push(candidate.dimensions);
    existing.outliers.push(...candidate.outliers);
  }
  const deduplicated = [...deduplicatedByEvidence.values()];
  deduplicated.sort((a, b) => b.outliers.length - a.outliers.length || a.metric.localeCompare(b.metric));
  return {
    inventoryCount: records.length,
    groupCount: summaries.length,
    candidateCount: deduplicated.length,
    candidates: deduplicated,
    routeParityCount: routeParityCandidates.length,
    routeParityCandidates,
    normativeFindings,
    groups: summaries.map(({ key, dimensions, count, metrics }) => ({ key, dimensions, count, metrics })),
  };
}

function findContextParityCandidates(records) {
  const grouped = new Map();
  for (const record of records) {
    if (record.isIconRecord || !record.attributes?.dataSlot) continue;
    const key = PARITY_FIELDS.map((field) => record[field] ?? "unspecified").join("\u001f");
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(record);
  }

  const results = [];
  for (const [key, samples] of grouped) {
    const contexts = new Map();
    for (const sample of samples) {
      const contextKey = `${sample.route ?? "unspecified"}\u001f${sample.region ?? "unspecified"}`;
      if (!contexts.has(contextKey)) contexts.set(contextKey, []);
      contexts.get(contextKey).push(sample);
    }
    if (contexts.size < 2) continue;

    const dimensions = Object.fromEntries(PARITY_FIELDS.map((field) => [field, samples[0][field] ?? "unspecified"]));
    for (const metric of PARITY_METRICS) {
      const values = [...contexts.entries()].map(([contextKey, contextSamples]) => {
        const candidates = contextSamples.map((sample) => sample.metrics?.[metric]).filter((value) => value != null);
        if (!candidates.length) return null;
        const value = typeof candidates[0] === "number" ? median(candidates) : frequencies(candidates)[0].value;
        const [route, region] = contextKey.split("\u001f");
        return { route, region, value, count: candidates.length };
      }).filter(Boolean);
      if (values.length < 2) continue;
      const numeric = values.every(({ value }) => typeof value === "number");
      const tolerance = NUMERIC_THRESHOLDS[metric] ?? 0;
      const distinct = numeric
        ? Math.max(...values.map(({ value }) => value)) - Math.min(...values.map(({ value }) => value)) > tolerance
        : new Set(values.map(({ value }) => String(value))).size > 1;
      if (!distinct) continue;
      results.push({
        groupKey: key,
        dimensions,
        metric,
        contexts: values,
        interpretation: "investigate: equivalent component states differ across routes or regions; confirm intentional composition variation",
      });
    }
  }
  return results.sort((a, b) => a.metric.localeCompare(b.metric) || a.dimensions.component.localeCompare(b.dimensions.component));
}

function evaluateNormativeContracts(records, contracts) {
  return contracts.flatMap((contract) => {
    if (!contract.id || !contract.metric || !contract.source || !contract.reason || ![contract.min, contract.max, contract.maxAbs].some(Number.isFinite)) {
      throw new Error("Each design contract requires id, metric, source, reason, and at least one finite min, max, or maxAbs bound.");
    }
    const matches = records.filter((record) => Object.entries(contract.match ?? {}).every(([field, expected]) => record[field] === expected));
    const measured = matches.map((record) => ({ record, value: record.metrics?.[contract.metric] })).filter(({ value }) => typeof value === "number" && Number.isFinite(value));
    const minimumCount = contract.minimumCount ?? 1;
    const violations = measured.filter(({ value }) =>
      (Number.isFinite(contract.maxAbs) && Math.abs(value) > contract.maxAbs)
      || (Number.isFinite(contract.min) && value < contract.min)
      || (Number.isFinite(contract.max) && value > contract.max));
    if (measured.length >= minimumCount && !violations.length) return [];
    return [{
      id: contract.id,
      metric: contract.metric,
      status: measured.length < minimumCount ? "not-observed" : "violation",
      bounds: { min: contract.min, max: contract.max, maxAbs: contract.maxAbs },
      source: contract.source,
      reason: contract.reason,
      measuredCount: measured.length,
      violations: violations.map(({ record, value }) => ({ route: record.route, region: record.region, component: record.component, state: record.state, theme: record.theme, viewport: record.viewport, value })),
    }];
  });
}

function parseArgs(argv) {
  const options = {
    routes: ["/"],
    viewports: ["1440x900"],
    themes: ["current"],
    motion: ["normal"],
    maxInteractions: 24,
    maxOverlays: 6,
    output: "design-system-audit.json",
  };
  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (!argument.startsWith("--")) throw new Error(`Unexpected argument: ${argument}`);
    const [name, inlineValue] = argument.slice(2).split("=", 2);
    if (name === "style-provenance") { options.styleProvenance = true; continue; }
    const value = inlineValue ?? argv[++index];
    if (name === "help") return { help: true };
    if (value == null) throw new Error(`Missing value for --${name}`);
    if (name === "base-url") options.baseUrl = value;
    else if (name === "routes") options.routes = value.split(",").filter(Boolean);
    else if (name === "viewports") options.viewports = value.split(",").filter(Boolean);
    else if (name === "themes") options.themes = value.split(",").filter(Boolean);
    else if (name === "motion") options.motion = value.split(",").filter(Boolean);
    else if (name === "output") options.output = value;
    else if (name === "contracts") options.contracts = value;
    else if (name === "source-map") options.sourceMap = value;
    else if (name === "max-interactions") options.maxInteractions = Number(value);
    else if (name === "max-overlays") options.maxOverlays = Number(value);
    else throw new Error(`Unknown option: --${name}`);
  }
  if (!options.baseUrl) throw new Error("--base-url is required");
  return options;
}

function parseViewport(value) {
  const match = /^(\d+)x(\d+)$/.exec(value);
  if (!match) throw new Error(`Invalid viewport '${value}'. Use WIDTHxHEIGHT.`);
  const width = Number(match[1]);
  const height = Number(match[2]);
  return { width, height, viewport: width < 640 ? "mobile" : width < 1024 ? "tablet" : width < 1440 ? "laptop" : "desktop" };
}

function pageName(route) {
  const parts = route.split("/").filter(Boolean);
  const known = ["dashboard", "projects", "tasks", "settings", "sign-in", "sign-up", "forgot-password", "dev"];
  return known.find((part) => parts.includes(part)) ?? "landing";
}

function reportMarkdown(result, metadata, sourceTraceSummary) {
  const lines = [
    "# Design System Consistency Audit",
    "",
    `- Target: ${metadata.baseUrl}`,
    `- Captured records: ${result.inventoryCount}; contextual groups: ${result.groupCount}; distribution candidates: ${result.candidateCount}; route/region parity candidates: ${result.routeParityCount}.`,
    `- Normative findings: ${result.normativeFindings.length}; findings are review evidence, not automatic defect classifications.`,
    "",
    "## Candidates",
    "",
  ];
  if (sourceTraceSummary) lines.splice(5, 0, `- Source mapping: ${sourceTraceSummary.mapped}/${sourceTraceSummary.total} rendered samples mapped to shared \`data-slot\` definitions; ${sourceTraceSummary.unmapped} unrecognized slots; ${sourceTraceSummary.noSlot} samples without a slot. Call-site matches remain candidates, not instance-level certainty.`);
  if (!result.candidates.length) lines.push("No groups met the configured sample and deviation thresholds.");
  for (const candidate of result.candidates.slice(0, 30)) {
    const context = GROUP_FIELDS.map((field) => `${field}=${candidate.dimensions[field]}`).join("; ");
    const repeatedContexts = (candidate.contexts ?? []).map((entry) => `${entry.locale}/${entry.theme}/${entry.viewport}/${entry.motion}`).filter((value, index, all) => all.indexOf(value) === index);
    const distribution = candidate.frequencies.map(({ value, count }) => `${value} × ${count}`).join(", ");
    const samples = candidate.outliers.slice(0, 5).map(({ route, element, value, theme, viewport }) => `${route} ${theme}/${viewport}: ${element} (${value})`).join("; ");
    lines.push(`- **${candidate.metric}** — ${context}. ${repeatedContexts.length > 1 ? `Repeated contexts: ${repeatedContexts.join(", ")}. ` : ""}Distribution: ${distribution}. Candidate instances: ${samples}.`);
  }
  if (result.candidates.length > 30) lines.push(`- ${result.candidates.length - 30} additional candidate groups are available in the JSON report.`);
  lines.push("", "## Cross-context parity candidates", "");
  if (!result.routeParityCandidates.length) lines.push("No shared component style differences were observed across matching route/region contexts.");
  for (const candidate of result.routeParityCandidates.slice(0, 30)) {
    const contexts = candidate.contexts.map(({ route, region, value }) => `${route} [${region}] = ${value}`).join("; ");
    lines.push(`- **${candidate.metric}** — ${candidate.dimensions.component} / ${candidate.dimensions.state} / ${candidate.dimensions.theme}: ${contexts}.`);
  }
  lines.push("", "## Normative findings", "");
  if (!result.normativeFindings.length) lines.push("All observed contract measurements were within their declared bounds.");
  for (const finding of result.normativeFindings.slice(0, 30)) {
    const values = finding.violations.map(({ route, region, value }) => `${route} [${region}] = ${value}`).join("; ");
    lines.push(`- **${finding.id} (${finding.status})** — ${finding.metric}; measured ${finding.measuredCount}; ${finding.reason}${values ? `. Instances: ${values}` : ""}. Source: ${finding.source}.`);
  }
  lines.push("", "## Interpretation", "", "Confirm candidates against source intent, official component patterns, computed styles, interaction states, and reviewed screenshots. Record intentional exceptions and false positives. Fix only verified defects, then recapture and rerun affected groups.");
  return `${lines.join("\n")}\n`;
}

async function waitForVisualSettle(page) {
  await page.evaluate(async () => {
    const animations = document.getAnimations({ subtree: true }).filter((animation) => animation.playState === "running" && animation.effect?.getTiming().iterations !== Infinity);
    if (animations.length) {
      await Promise.race([
        Promise.all(animations.map((animation) => animation.finished.catch(() => undefined))),
        new Promise((resolve) => setTimeout(resolve, 1200)),
      ]);
    }
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}

async function collectPage(page, { route, page: pageFamily, viewport, theme, motion, state = "default", targetId, styleProvenance = false }) {
  return page.evaluate(({ route, pageFamily, viewport, theme, motion, state, targetId, styleProvenance, inventorySelector }) => {
    const nodes = targetId
      ? [...document.querySelectorAll(`[data-mwe-audit-id="${targetId}"]`)]
      : [...document.querySelectorAll(inventorySelector)];
    const visible = (element) => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity) > 0;
    };
    const roleOf = (element) => {
      const explicit = element.getAttribute("role");
      if (explicit) return explicit;
      const tag = element.tagName.toLowerCase();
      if (tag === "button" || (tag === "input" && ["button", "submit", "reset"].includes(element.type))) return "button";
      if (tag === "a") return "link";
      if (tag === "textarea") return "textbox";
      if (tag === "select") return element.multiple ? "listbox" : "combobox";
      if (tag === "input") return ({ checkbox: "checkbox", radio: "radio", search: "searchbox", range: "slider" })[element.type] ?? "textbox";
      return tag;
    };
    const familyOf = (element, role) => element.getAttribute("data-slot") || `${element.tagName.toLowerCase()}:${role}`;
    const regionOf = (element) => {
      const cell = element.closest("th, td");
      if (cell?.parentElement) return `table-column-${[...cell.parentElement.children].indexOf(cell)}`;
      const region = element.closest("nav, header, aside, footer, form, [role=toolbar], [role=group], [data-slot=button-group], [data-slot=sidebar], [data-slot=card]");
      if (!region) return "main-content";
      return region.getAttribute("data-slot") || region.getAttribute("role") || region.tagName.toLowerCase();
    };
    const parentComposition = (element) => {
      const parent = element.parentElement;
      if (!parent) return "none";
      const adornments = [...parent.children].filter((child) => child !== element && (
        child.tagName.toLowerCase() === "svg" || child.querySelector("svg") || child.hasAttribute("aria-hidden") || /(?:icon|affix|adornment)/i.test(child.getAttribute("data-slot") || "")
      )).map((child) => child.getAttribute("data-slot") || child.getAttribute("role") || (child.querySelector("svg") ? "sibling-svg-adornment" : child.tagName.toLowerCase())).sort();
      return adornments.length ? `parent-adornments:${adornments.join("+")}` : "parent-adornments:none";
    };
    const purposeOf = (element, role) => {
      const intent = element.dataset.status || element.dataset.priority || element.dataset.tone || element.dataset.intent;
      if (intent) return `semantic-${intent}`;
      if (["textbox", "searchbox", "combobox", "listbox", "checkbox", "radio", "switch", "slider"].includes(role)) return "form-control";
      if (["menuitem", "menuitemcheckbox", "menuitemradio", "option"].includes(role)) return "overlay-item";
      if (role === "td") return "table-cell";
      if (role === "th") return "table-header";
      if (role === "progressbar" || /progress/.test(element.dataset.slot || "")) return "status-visual";
      if (element.hasAttribute("aria-haspopup")) return "overlay-trigger";
      if (role === "link") {
        if (element.closest("nav, header, aside")) return "navigation";
        if (element.closest("p, blockquote, [data-slot=prose]")) return "inline-content-link";
        return "link-action";
      }
      if (["status", "alert", "progressbar", "tab"].includes(role)) return "status-or-navigation";
      return "action";
    };
    const sizeOf = (element) => {
      const semanticSize = element.dataset.size || "";
      const renderedSize = [...element.classList].find((token) => /^(?:h|size)-(?:\d+(?:\.\d+)?|\[.+\])$/.test(token));
      const typeScale = [...element.classList].find((token) => /^text-(?:xs|sm|base|lg|\d+xl|\[.+\])$/.test(token));
      return [semanticSize, renderedSize, typeScale].filter(Boolean).join("/") || "unspecified";
    };
    const tokenClasses = (element) => [...element.classList].filter((token) => {
      const utility = token.split(":").at(-1) || "";
      const match = /^(bg|text|border)-(.+)$/.exec(utility);
      if (!match) return false;
      const value = match[2].split("/")[0];
      if (/^(?:xs|sm|base|lg|xl|\d+xl|left|right|center|justify|start|end|wrap|nowrap|clip|ellipsis|none|hidden|solid|dashed|dotted|double|0|\d+)$/.test(value)) return false;
      return /^(?:background|foreground|primary|primary-foreground|secondary|secondary-foreground|muted|muted-foreground|accent|accent-foreground|destructive|destructive-foreground|popover|popover-foreground|card|card-foreground|input|border|ring|success|success-foreground|warning|warning-foreground|error|error-foreground|info|info-foreground|transparent|current|inherit|white|black|[a-z]+-\d{2,3}|\[.+\])$/.test(value);
    });
    const toNumber = (value) => {
      const parsed = Number.parseFloat(value);
      return Number.isFinite(parsed) ? Math.round(parsed * 100) / 100 : null;
    };
    const normalizeColor = (value) => {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return value;
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = value;
      context.fillRect(0, 0, 1, 1);
      const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
      return `rgba(${red}, ${green}, ${blue}, ${Math.round(alpha / 255 * 1000) / 1000})`;
    };
    const styleRuleMatches = (element) => {
      if (!styleProvenance || !element.hasAttribute("data-slot")) return [];
      const relevant = new Set(["color", "background-color", "border-color", "border-radius", "border-width", "outline", "box-shadow", "padding", "padding-inline", "padding-block", "gap", "width", "min-width", "max-width", "height", "min-height", "font-size", "line-height", "align-items", "justify-content", "transform"]);
      const matches = [];
      const visit = (rules, source) => {
        for (const rule of rules) {
          if (matches.length >= 16) return;
          if (rule.selectorText && rule.style) {
            let applies = false;
            try { applies = element.matches(rule.selectorText); } catch { /* Browser-specific selector syntax is not traceable here. */ }
            if (!applies) continue;
            const declarations = [...rule.style].filter((property) => relevant.has(property)).map((property) => [property, rule.style.getPropertyValue(property).trim()]);
            if (declarations.length) matches.push({ source, selector: rule.selectorText, declarations });
          } else if (rule.cssRules) {
            if (rule instanceof CSSMediaRule && !matchMedia(rule.conditionText).matches) continue;
            if (rule instanceof CSSSupportsRule && !CSS.supports(rule.conditionText)) continue;
            visit(rule.cssRules, source);
          }
        }
      };
      [...document.styleSheets].forEach((sheet, index) => {
        try { visit(sheet.cssRules, sheet.href || `inline-style-${index + 1}`); } catch { /* Cross-origin stylesheets do not expose CSSOM rules. */ }
      });
      return matches;
    };
    const record = (element, index) => {
      const style = getComputedStyle(element);
      const elementRect = element.getBoundingClientRect();
      const isSvg = element.tagName.toLowerCase() === "svg";
      const iconOwnerSelector = "button, a[href], [role=button], [role^=menuitem], [role=option], [role=tab], [data-slot=button], [data-slot=badge], [data-slot=avatar], [data-slot=checkbox], [data-slot=radio-group-item], [data-slot=switch], [data-slot=select-trigger]";
      const host = isSvg ? (element.closest(iconOwnerSelector) ?? element.parentElement ?? element) : element;
      const rect = host.getBoundingClientRect();
      const iconRect = isSvg ? elementRect : null;
      const role = roleOf(host);
      const component = isSvg ? `svg:${familyOf(host, role)}` : familyOf(element, role);
      const ancestor = host.closest("[role=menu], [role=listbox], [role=dialog], [role=tooltip], [role=grid]");
      const stateNode = isSvg ? host : element;
      const semanticStates = [];
      if (stateNode.getAttribute("aria-expanded") === "true") semanticStates.push("open");
      if ((stateNode.hasAttribute("data-active") && stateNode.getAttribute("data-active") !== "false") || stateNode.getAttribute("aria-current") === "page") semanticStates.push("active");
      if (["true", "checked"].includes(stateNode.getAttribute("aria-checked")) || stateNode.getAttribute("aria-selected") === "true" || stateNode.getAttribute("data-selected") === "true" || stateNode.getAttribute("aria-pressed") === "true") semanticStates.push("selected");
      if (stateNode.getAttribute("aria-disabled") === "true" || stateNode.hasAttribute("disabled") || stateNode.getAttribute("data-disabled") === "true") semanticStates.push("disabled");
      if (stateNode.hasAttribute("data-highlighted") && stateNode.getAttribute("data-highlighted") !== "false") semanticStates.push("highlighted");
      if (state === "default" && stateNode.matches(":hover")) semanticStates.push("hover");
      if (state === "default" && stateNode.matches(":focus-visible")) semanticStates.push("focus-visible");
      const interactionState = state === "focus" ? (stateNode.matches(":focus-visible") ? "focus-visible" : "focus") : state === "default" ? "" : state;
      if (interactionState && !semanticStates.includes(interactionState)) semanticStates.push(interactionState);
      const actualState = semanticStates.sort().join("+") || "default";
      const computedRadius = getComputedStyle(host).borderRadius.split(" ")[0];
      const computedBorder = getComputedStyle(host).borderTopWidth;
      const stateNames = ["aria-checked", "aria-selected", "aria-pressed", "aria-expanded", "aria-current", "aria-invalid", "data-state", "data-selected", "data-disabled", "data-orientation", "data-side", "data-align", "data-highlighted", "data-status", "data-priority", "data-tone", "data-intent"];
      const ariaState = Object.fromEntries(stateNames.filter((name) => element.hasAttribute(name) || host.hasAttribute(name)).map((name) => [name, element.getAttribute(name) ?? host.getAttribute(name)]));
      const svgCount = host.querySelectorAll("svg").length;
      const textNodes = [];
      const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
      let textNode = walker.nextNode();
      while (textNode) {
        const parent = textNode.parentElement;
        const textStyle = parent ? getComputedStyle(parent) : null;
        if (textNode.textContent?.trim() && parent && !parent.closest("svg, [aria-hidden='true'], [data-slot$='indicator']") && textStyle?.display !== "none" && textStyle?.visibility !== "hidden" && Number(textStyle?.opacity ?? 1) > 0) {
          const range = document.createRange();
          range.selectNodeContents(textNode);
          textNodes.push(...[...range.getClientRects()].filter((rect) => rect.width > 0 && rect.height > 0));
        }
        textNode = walker.nextNode();
      }
      const labelRect = textNodes.length ? { left: Math.min(...textNodes.map((rect) => rect.left)), top: Math.min(...textNodes.map((rect) => rect.top)), right: Math.max(...textNodes.map((rect) => rect.right)), bottom: Math.max(...textNodes.map((rect) => rect.bottom)) } : null;
      const glyphInkCenterDeltaY = (() => {
        if (element.tagName.toLowerCase() !== "kbd" || element.dataset.slot !== "kbd" || !labelRect) return null;
        const text = element.textContent?.trim();
        if (!text || !["flex", "inline-flex"].includes(style.display) || style.alignItems !== "center") return null;
        const context = document.createElement("canvas").getContext("2d");
        if (!context) return null;
        context.font = `${style.fontStyle} ${style.fontVariant} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const measured = context.measureText(text);
        const values = [measured.fontBoundingBoxAscent, measured.fontBoundingBoxDescent, measured.actualBoundingBoxAscent, measured.actualBoundingBoxDescent, Number.parseFloat(style.lineHeight)];
        if (!values.every(Number.isFinite)) return null;
        const [fontAscent, fontDescent, inkAscent, inkDescent, lineHeight] = values;
        const borderTop = Number.parseFloat(style.borderTopWidth) || 0;
        const borderBottom = Number.parseFloat(style.borderBottomWidth) || 0;
        const paddingTop = Number.parseFloat(style.paddingTop) || 0;
        const paddingBottom = Number.parseFloat(style.paddingBottom) || 0;
        const contentHeight = elementRect.height - borderTop - borderBottom - paddingTop - paddingBottom;
        const lineTop = elementRect.top + borderTop + paddingTop + (contentHeight - lineHeight) / 2;
        const baseline = lineTop + (lineHeight - fontAscent - fontDescent) / 2 + fontAscent;
        return Math.round((baseline + (inkDescent - inkAscent) / 2 - (elementRect.top + elementRect.height / 2)) * 100) / 100;
      })();
      const isOverlay = Boolean(host.closest("[role=menu], [role=listbox], [role=dialog], [role=tooltip], [role=grid]"));
      const itemRoles = isOverlay ? [...host.querySelectorAll("[role=menuitem], [role=menuitemcheckbox], [role=menuitemradio], [role=option]")].map((node) => node.getAttribute("role")) : [];
      const partCount = (selector) => host.querySelectorAll(selector).length;
      const directParts = [...host.children].map((child) => child.getAttribute("data-slot") || child.getAttribute("role") || child.tagName.toLowerCase()).sort();
      const composition = isOverlay && ["menu", "listbox", "dialog", "grid"].includes(role)
        ? `items:${itemRoles.length};types:${[...new Set(itemRoles)].sort().join("+") || "none"};labels:${partCount('[data-slot$="-label"]')};separators:${partCount('[role=separator], [data-slot$="-separator"]')};groups:${partCount('[role=group]')};submenus:${partCount('[data-slot$="-sub-trigger"]')}`
        : `children:${directParts.join("+") || "none"};icons:${svgCount};label:${labelRect ? "yes" : "no"};${parentComposition(host)}`;
      return {
        sampleId: `${route}|${viewport}|${theme}|${actualState}|${index}`,
        route,
        page: pageFamily,
        region: ancestor ? "overlay" : regionOf(host),
        role,
        component,
        variant: element.dataset.variant || host.dataset.variant || "default",
        size: element.dataset.size || host.dataset.size || sizeOf(host),
        purpose: isSvg ? `icon-${purposeOf(host, role)}` : purposeOf(element, role),
        composition,
        colorIntent: [tokenClasses(host).join("+"), ariaState["data-status"] && `status:${ariaState["data-status"]}`, ariaState["data-priority"] && `priority:${ariaState["data-priority"]}`, ariaState["data-tone"] && `tone:${ariaState["data-tone"]}`, ariaState["data-intent"] && `intent:${ariaState["data-intent"]}`].filter(Boolean).join("+") || "unmarked",
        hasText: Boolean(labelRect),
        locale: document.documentElement.lang || "unspecified",
        theme,
        viewport,
        motion,
        state: actualState,
        isIconRecord: isSvg,
        element: `${role}[${element.dataset.slot || element.tagName.toLowerCase()}]#${index}`,
        attributes: { ...ariaState, type: element.getAttribute("type") ?? host.getAttribute("type"), hasPopup: element.getAttribute("aria-haspopup") ?? host.getAttribute("aria-haspopup"), orientation: element.getAttribute("data-orientation") ?? host.getAttribute("data-orientation"), side: element.getAttribute("data-side") ?? host.getAttribute("data-side"), align: element.getAttribute("data-align") ?? host.getAttribute("data-align"), dataSlot: element.dataset.slot ?? host.dataset.slot ?? null, dataVariant: element.dataset.variant ?? host.dataset.variant ?? null, dataSize: element.dataset.size ?? host.dataset.size ?? null, semanticIntent: element.dataset.status ?? element.dataset.priority ?? element.dataset.tone ?? element.dataset.intent ?? null },
        tokenClasses: [...new Set([...tokenClasses(element), ...(isSvg ? tokenClasses(host) : [])])],
        classNames: [...host.classList],
        inlineStyle: host.getAttribute("style"),
        matchedCssRules: styleRuleMatches(host),
        metrics: {
          width: toNumber(isSvg ? elementRect.width : rect.width), height: toNumber(isSvg ? elementRect.height : rect.height),
          paddingTop: toNumber(getComputedStyle(host).paddingTop), paddingRight: toNumber(getComputedStyle(host).paddingRight), paddingBottom: toNumber(getComputedStyle(host).paddingBottom), paddingLeft: toNumber(getComputedStyle(host).paddingLeft),
          gap: toNumber(getComputedStyle(host).gap), fontSize: toNumber(style.fontSize), lineHeight: toNumber(style.lineHeight),
          borderRadius: toNumber(computedRadius), borderRadii: style.borderRadius, borderWidth: toNumber(computedBorder),
          iconWidth: iconRect ? toNumber(iconRect.width) : null, iconHeight: iconRect ? toNumber(iconRect.height) : null,
          contentInsetStart: labelRect && !isSvg ? toNumber(labelRect.left - rect.left) : null,
          iconCenterDeltaX: iconRect ? toNumber(iconRect.left + iconRect.width / 2 - (rect.left + rect.width / 2)) : null,
          iconCenterDeltaY: iconRect ? toNumber(iconRect.top + iconRect.height / 2 - (rect.top + rect.height / 2)) : null,
          textCenterDeltaY: labelRect && !isSvg ? toNumber((labelRect.top + labelRect.bottom) / 2 - (rect.top + rect.height / 2)) : null,
          textRangeCenterDeltaY: labelRect && !isSvg ? toNumber((labelRect.top + labelRect.bottom) / 2 - (rect.top + rect.height / 2)) : null,
          glyphInkCenterDeltaY,
          color: normalizeColor(style.color), backgroundColor: normalizeColor(getComputedStyle(host).backgroundColor), borderColor: normalizeColor(getComputedStyle(host).borderTopColor),
          boxShadow: style.boxShadow, outline: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor} / ${style.outlineOffset}`,
          display: getComputedStyle(host).display, alignItems: getComputedStyle(host).alignItems, justifyContent: getComputedStyle(host).justifyContent,
          position: getComputedStyle(host).position, zIndex: getComputedStyle(host).zIndex, overflowX: getComputedStyle(host).overflowX, overflowY: getComputedStyle(host).overflowY,
          transition: `${style.transitionProperty} ${style.transitionDuration} ${style.transitionTimingFunction}`,
          animation: `${style.animationName} ${style.animationDuration} ${style.animationTimingFunction}`,
        },
      };
    };
    return nodes.flatMap((element, index) => visible(element) ? [record(element, index)] : []);
  }, { route, pageFamily, viewport, theme, motion, state, targetId, styleProvenance, inventorySelector: INVENTORY_SELECTOR });
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write("Usage: node scripts/design-system-audit.mjs --base-url URL [--routes /,/settings/] [--viewports 390x844,1440x900] [--themes current,light,dark] [--motion normal,reduced] [--contracts design-contracts.json] [--source-map component-source-inventory.json] [--style-provenance] [--output report.json]\nRun from the target project so it resolves that project's Playwright dependency. Create an optional source map with source-component-inventory.mjs. CSS rule matching is opt-in and limited to data-slot elements. Distribution, cross-context, and normative findings remain review candidates.\n");
    return;
  }
  const projectRequire = createRequire(path.resolve(process.cwd(), "package.json"));
  let chromium;
  try { ({ chromium } = projectRequire("@playwright/test")); }
  catch { throw new Error("Playwright is unavailable from the current project. Install/use the project's existing @playwright/test dependency; this audit adds no dependencies."); }

  const browser = await chromium.launch({ headless: true });
  const records = [];
  const issues = [];
  const metadata = { baseUrl: options.baseUrl, routes: options.routes, viewports: options.viewports, themes: options.themes, motion: options.motion, capturedAt: new Date().toISOString() };
  try {
    for (const route of options.routes) for (const viewportSpec of options.viewports) for (const requestedTheme of options.themes) for (const motion of options.motion) {
      const { width, height, viewport } = parseViewport(viewportSpec);
      const theme = requestedTheme === "current" ? "current" : requestedTheme;
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: motion === "reduced" ? "reduce" : "no-preference" });
      const page = await context.newPage();
      page.on("pageerror", (error) => issues.push({ route, type: "pageerror", message: error.message }));
      page.on("console", (message) => { if (message.type() === "error") issues.push({ route, type: "console", message: message.text() }); });
      const base = new URL(options.baseUrl.endsWith("/") ? options.baseUrl : `${options.baseUrl}/`);
      const target = new URL(route.replace(/^\/+/, ""), base);
      try {
        await page.goto(target.href, { waitUntil: "domcontentloaded" });
        await page.evaluate(() => document.fonts?.ready);
        await waitForVisualSettle(page);
        if (theme !== "current") {
          await page.waitForTimeout(100);
          await page.evaluate((selectedTheme) => {
            const root = document.documentElement;
            root.dataset.theme = selectedTheme;
            root.classList.toggle("dark", selectedTheme === "dark");
            root.style.colorScheme = selectedTheme;
          }, theme);
          await waitForVisualSettle(page);
          const themeApplied = await page.evaluate((selectedTheme) => document.documentElement.dataset.theme === selectedTheme && document.documentElement.classList.contains("dark") === (selectedTheme === "dark"), theme);
          if (!themeApplied) throw new Error(`The ${theme} style sweep did not apply to the document root.`);
        }
        records.push(...await collectPage(page, { route, page: pageName(route), viewport, theme, motion, state: "default", styleProvenance: options.styleProvenance }));

        const samples = await page.evaluate(({ maxInteractions, interactionSelector }) => {
          const visible = (element) => { const box = element.getBoundingClientRect(); const style = getComputedStyle(element); return box.width > 0 && box.height > 0 && style.display !== "none" && style.visibility !== "hidden"; };
          const elements = [...document.querySelectorAll(interactionSelector)].filter(visible);
          const seen = new Set();
          const sampleIds = [];
          for (let index = 0; index < elements.length; index += 1) {
            const element = elements[index];
            const id = `mwe-${index}`;
            element.setAttribute("data-mwe-audit-id", id);
            const signature = [element.dataset.slot, element.dataset.variant, element.dataset.size, element.getAttribute("role"), element.tagName, element.closest("nav, header, aside, footer, form, [role=toolbar], [role=group]")?.tagName].join("|");
            if (seen.has(signature)) continue;
            seen.add(signature);
            if (sampleIds.length < maxInteractions) sampleIds.push(id);
          }
          return sampleIds;
        }, { maxInteractions: options.maxInteractions, interactionSelector: INTERACTION_SELECTOR });

        for (const id of samples) {
          const locator = page.locator(`[data-mwe-audit-id="${id}"]`);
          try {
            await locator.hover({ timeout: 800 });
            await waitForVisualSettle(page);
            records.push(...await collectPage(page, { route, page: pageName(route), viewport, theme, motion, state: "hover", targetId: id, styleProvenance: options.styleProvenance }));
            await page.keyboard.press("Tab").catch(() => {});
            await locator.focus({ timeout: 800 });
            await waitForVisualSettle(page);
            records.push(...await collectPage(page, { route, page: pageName(route), viewport, theme, motion, state: "focus", targetId: id, styleProvenance: options.styleProvenance }));
          } catch { /* Hidden, detached, or non-focusable candidates remain in the default inventory. */ }
        }

        const triggers = await page.locator("[aria-haspopup]").evaluateAll((elements, maxOverlays) => elements.filter((element) => {
          const rect = element.getBoundingClientRect(); const style = getComputedStyle(element);
          return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden";
        }).filter((element, index, visible) => {
          const region = element.closest("nav, header, aside, footer, form, [role=toolbar], [role=group]");
          const signature = [element.dataset.slot, element.getAttribute("role"), element.getAttribute("aria-haspopup"), region?.getAttribute("data-slot") || region?.tagName].join("|");
          return visible.findIndex((candidate) => {
            const candidateRegion = candidate.closest("nav, header, aside, footer, form, [role=toolbar], [role=group]");
            return [candidate.dataset.slot, candidate.getAttribute("role"), candidate.getAttribute("aria-haspopup"), candidateRegion?.getAttribute("data-slot") || candidateRegion?.tagName].join("|") === signature;
          }) === index;
        }).slice(0, maxOverlays).map((element) => element.getAttribute("data-mwe-audit-id")), options.maxOverlays);
        for (const id of triggers.filter(Boolean)) {
          const trigger = page.locator(`[data-mwe-audit-id="${id}"]`);
          try {
            await trigger.click({ timeout: 1000 });
            await waitForVisualSettle(page);
            const openRecords = await page.evaluate(({ route, pageFamily, viewport, theme, motion }) => {
              const roots = [...document.querySelectorAll('[role="menu"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="listbox"], [role="dialog"], [role="tooltip"], [role="grid"]')];
              const normalizeColor = (value) => {
                const canvas = document.createElement("canvas"); canvas.width = 1; canvas.height = 1;
                const context = canvas.getContext("2d", { willReadFrequently: true });
                if (!context) return value;
                context.clearRect(0, 0, 1, 1); context.fillStyle = value; context.fillRect(0, 0, 1, 1);
                const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
                return `rgba(${red}, ${green}, ${blue}, ${Math.round(alpha / 255 * 1000) / 1000})`;
              };
              return roots.flatMap((element, index) => {
                const rect = element.getBoundingClientRect(); const style = getComputedStyle(element);
                if (!rect.width || !rect.height || style.visibility === "hidden" || style.display === "none") return [];
                const attrs = Object.fromEntries(["data-slot", "data-side", "data-align", "data-state", "aria-modal"].filter((name) => element.hasAttribute(name)).map((name) => [name, element.getAttribute(name)]));
                const trigger = document.querySelector('[aria-expanded="true"]');
                const anchor = trigger?.getBoundingClientRect();
                const anchorGapX = anchor ? Math.max(0, Math.max(anchor.left - rect.right, rect.left - anchor.right)) : null;
                const anchorGapY = anchor ? Math.max(0, Math.max(anchor.top - rect.bottom, rect.top - anchor.bottom)) : null;
                const role = element.getAttribute("role");
                const svg = element.querySelector(":scope > svg")?.getBoundingClientRect();
                const label = element.getBoundingClientRect();
                const childItems = [...element.querySelectorAll("[role=menuitem], [role=menuitemcheckbox], [role=menuitemradio], [role=option]")].map((node) => node.getAttribute("role"));
                const partCount = (selector) => element.querySelectorAll(selector).length;
                const directParts = [...element.children].map((child) => child.getAttribute("data-slot") || child.getAttribute("role") || child.tagName.toLowerCase()).sort();
                const composition = ["menu", "listbox", "dialog", "grid"].includes(role)
                  ? `items:${childItems.length};types:${[...new Set(childItems)].sort().join("+") || "none"};labels:${partCount('[data-slot$="-label"]')};separators:${partCount('[role=separator], [data-slot$="-separator"]')};groups:${partCount('[role=group]')};submenus:${partCount('[data-slot$="-sub-trigger"]')}`
                  : `children:${directParts.join("+") || "none"};icons:${element.querySelectorAll(":scope > svg").length};label:${element.textContent?.trim() ? "yes" : "no"}`;
                const textRects = [];
                const textWalker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
                let textNode = textWalker.nextNode();
                while (textNode) {
                  const textParent = textNode.parentElement;
                  const textStyle = textParent ? getComputedStyle(textParent) : null;
                  if (textNode.textContent?.trim() && textParent && !textParent.closest("svg, [aria-hidden='true'], [data-slot$='indicator']") && textStyle?.display !== "none" && textStyle?.visibility !== "hidden" && Number(textStyle?.opacity ?? 1) > 0) {
                    const range = document.createRange();
                    range.selectNodeContents(textNode);
                    textRects.push(...[...range.getClientRects()].filter((entry) => entry.width > 0 && entry.height > 0));
                  }
                  textNode = textWalker.nextNode();
                }
                const textRect = textRects.length ? { left: Math.min(...textRects.map((entry) => entry.left)), top: Math.min(...textRects.map((entry) => entry.top)), right: Math.max(...textRects.map((entry) => entry.right)), bottom: Math.max(...textRects.map((entry) => entry.bottom)) } : null;
                const colorClasses = [...element.classList].filter((token) => /^(?:bg|text|border|ring|outline)-/.test(token));
                const renderedSize = [...element.classList].find((token) => /^(?:h|size)-(?:\d+(?:\.\d+)?|\[.+\])$/.test(token));
                const state = role === "menu" || role === "listbox" || role === "dialog" || role === "grid" ? "open" : element.hasAttribute("data-highlighted") && element.getAttribute("data-highlighted") !== "false" ? "highlighted+open" : "open";
                return [{
                  route, page: pageFamily, region: "overlay", role,
                  component: element.getAttribute("data-slot") || role,
                  variant: element.getAttribute("data-variant") || "default",
                  size: `${element.getAttribute("data-size") || "unspecified"}${renderedSize ? `/${renderedSize}` : ""}`,
                  purpose: ["menuitem", "menuitemcheckbox", "menuitemradio", "option"].includes(role) ? "overlay-item" : "overlay-surface",
                  composition, colorIntent: colorClasses.join("+") || "unmarked", hasText: Boolean(textRect),
                  locale: document.documentElement.lang || "unspecified", theme, viewport, motion, state, element: `${role}[${index}]`,
                  attributes: { ...attrs, anchorGapX, anchorGapY, top: rect.top, right: innerWidth - rect.right, bottom: innerHeight - rect.bottom, left: rect.left },
                  tokenClasses: colorClasses,
                  metrics: {
                    width: rect.width, height: rect.height,
                    paddingTop: parseFloat(style.paddingTop), paddingRight: parseFloat(style.paddingRight), paddingBottom: parseFloat(style.paddingBottom), paddingLeft: parseFloat(style.paddingLeft),
                    gap: parseFloat(style.gap), fontSize: parseFloat(style.fontSize), lineHeight: parseFloat(style.lineHeight),
                    borderRadius: parseFloat(style.borderRadius), borderRadii: style.borderRadius, borderWidth: parseFloat(style.borderTopWidth),
                    iconWidth: svg?.width ?? null, iconHeight: svg?.height ?? null,
                    contentInsetStart: textRect ? textRect.left - label.left : null,
                    iconCenterDeltaX: svg ? svg.x + svg.width / 2 - (label.x + label.width / 2) : null,
                    iconCenterDeltaY: svg ? svg.y + svg.height / 2 - (label.y + label.height / 2) : null,
                    textCenterDeltaY: textRect ? (textRect.top + textRect.bottom) / 2 - (label.top + label.height / 2) : null,
                    color: normalizeColor(style.color), backgroundColor: normalizeColor(style.backgroundColor), borderColor: normalizeColor(style.borderTopColor),
                    boxShadow: style.boxShadow, outline: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor} / ${style.outlineOffset}`,
                    display: style.display, alignItems: style.alignItems, justifyContent: style.justifyContent,
                    position: style.position, zIndex: style.zIndex, overflowX: style.overflowX, overflowY: style.overflowY,
                    transition: `${style.transitionProperty} ${style.transitionDuration} ${style.transitionTimingFunction}`,
                    animation: `${style.animationName} ${style.animationDuration} ${style.animationTimingFunction}`,
                  },
                }];
              });
            }, { route, pageFamily: pageName(route), viewport, theme, motion });
            records.push(...openRecords);
            const openItemIds = await page.evaluate((limit) => [...document.querySelectorAll('[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"]')]
              .filter((element) => { const rect = element.getBoundingClientRect(); const style = getComputedStyle(element); return rect.width > 0 && rect.height > 0 && style.display !== "none" && style.visibility !== "hidden"; })
              .slice(0, limit)
              .map((element, index) => { const id = `mwe-open-${index}`; element.setAttribute("data-mwe-audit-id", id); return id; }), 2);
            for (const itemId of openItemIds) {
              const item = page.locator(`[data-mwe-audit-id="${itemId}"]`);
              try {
                await item.hover({ timeout: 800 });
              await waitForVisualSettle(page);
                records.push(...await collectPage(page, { route, page: pageName(route), viewport, theme, motion, state: "hover", targetId: itemId, styleProvenance: options.styleProvenance }));
              } catch { /* Preserve default/open evidence if a transient item disappears. */ }
            }
            await page.keyboard.press("ArrowDown").catch(() => {});
            await waitForVisualSettle(page);
            const activeId = await page.evaluate(() => {
              const active = document.activeElement;
              if (!active || active === document.body) return null;
              const id = "mwe-keyboard-active";
              active.setAttribute("data-mwe-audit-id", id);
              return id;
            });
            if (activeId) records.push(...await collectPage(page, { route, page: pageName(route), viewport, theme, motion, state: "focus", targetId: activeId, styleProvenance: options.styleProvenance }));
            await page.keyboard.press("Escape").catch(() => {});
            await waitForVisualSettle(page);
          } catch { await page.keyboard.press("Escape").catch(() => {}); }
        }
      } catch (error) {
        issues.push({ route, viewport: viewportSpec, theme, type: "navigation", message: error instanceof Error ? error.message : String(error) });
      }
      await context.close();
    }
  } finally { await browser.close(); }

  const contractPath = options.contracts ? path.resolve(process.cwd(), options.contracts) : null;
  const contracts = contractPath ? JSON.parse(await readFile(contractPath, "utf8")) : [];
  if (!Array.isArray(contracts)) throw new Error("The design contract file must contain a JSON array.");
  const sourceMapPath = options.sourceMap ? path.resolve(process.cwd(), options.sourceMap) : null;
  const sourceInventory = sourceMapPath ? JSON.parse(await readFile(sourceMapPath, "utf8")) : null;
  const tracedRecords = sourceInventory ? attachSourceTrace(records, sourceInventory) : records;
  const sourceTraceSummary = sourceInventory ? {
    total: tracedRecords.length,
    mapped: tracedRecords.filter((record) => record.sourceTrace?.status === "mapped").length,
    unmapped: tracedRecords.filter((record) => record.sourceTrace?.status === "unmapped-slot").length,
    noSlot: tracedRecords.filter((record) => record.sourceTrace?.status === "no-data-slot").length,
  } : null;
  const analysis = analyzeInventory(tracedRecords, { contracts });
  const report = { metadata: { ...metadata, sourceMap: sourceMapPath }, issues, sourceInventorySummary: sourceInventory?.summary ?? null, sourceTraceSummary, inventoryRecords: tracedRecords, ...analysis };
  const output = path.resolve(process.cwd(), options.output);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  await writeFile(output.replace(/\.json$/i, ".md"), reportMarkdown(analysis, metadata, sourceTraceSummary), "utf8");
  process.stdout.write(`Design inventory: ${analysis.inventoryCount} rendered samples, ${analysis.groupCount} contextual groups, ${analysis.candidateCount} outlier candidates, ${analysis.routeParityCount} route/region parity candidates, ${analysis.normativeFindings.length} normative findings, ${issues.length} browser errors.\nReport: ${output}\n`);
  for (const candidate of analysis.candidates.slice(0, 12)) process.stdout.write(`- ${candidate.metric}: ${candidate.outliers.length} candidate(s), ${candidate.dimensions.component} / ${candidate.dimensions.variant} / ${candidate.dimensions.size} / ${candidate.dimensions.theme} / ${candidate.dimensions.viewport}\n`);
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) main().catch((error) => { process.stderr.write(`${error instanceof Error ? error.stack : String(error)}\n`); process.exitCode = 1; });
