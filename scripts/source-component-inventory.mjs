#!/usr/bin/env node

import { createRequire } from "node:module";
import path from "node:path";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const SOURCE_EXTENSIONS = new Set([".tsx", ".ts", ".jsx", ".js", ".mts", ".cts"]);
const SKIP_DIRECTORIES = new Set([".git", ".next", "dist", "build", "coverage", "node_modules", "out"]);
const VISUAL_OVERRIDE = /^(?:p[trblxyse]?|gap(?:-[xy])?|h|min-h|max-h|w|min-w|max-w|size|rounded|border|ring|outline|bg|text|shadow|leading|tracking|items|justify|self|align|translate|scale|opacity)(?:-|$)|^\[.*(?:color|width|height|padding|gap|radius)/;
const LAYOUT_COMPOSITION = /^(?:m[trblxyse]?|space-[xy]|flex|grid|basis|grow|shrink|order)(?:-|$)/;
const TEXT_ALIGNMENT = new Set(["text-left", "text-right", "text-center", "text-justify", "text-start", "text-end"]);

export function attachSourceTrace(records, inventory) {
  const slotMap = inventory?.sourceMap?.slots ?? {};
  return records.map((record) => {
    const slot = record.attributes?.dataSlot;
    const trace = slot ? slotMap[slot] : null;
    return {
      ...record,
      sourceTrace: trace
        ? { status: "mapped", dataSlot: slot, ...trace, callSiteMatch: "shared component candidates; runtime-to-callsite matching is intentionally not instrumented" }
        : { status: slot ? "unmapped-slot" : "no-data-slot", dataSlot: slot ?? null },
    };
  });
}

function getTs(root) {
  try {
    return createRequire(path.join(root, "package.json"))("typescript");
  } catch {
    throw new Error(`TypeScript compiler API is required for source traceability. Resolve it from the target project at ${root}; no package is installed by this audit.`);
  }
}

function propertyName(ts, name) {
  return ts.isIdentifier(name) || ts.isStringLiteral(name) ? name.text : null;
}

function jsxName(ts, name) {
  return ts.isIdentifier(name) ? name.text : null;
}

function staticValue(ts, attribute) {
  if (!attribute?.initializer) return { value: true, dynamic: false };
  if (ts.isStringLiteral(attribute.initializer)) return { value: attribute.initializer.text, dynamic: false };
  if (!ts.isJsxExpression(attribute.initializer) || !attribute.initializer.expression) return { value: null, dynamic: true };
  const expression = attribute.initializer.expression;
  if (ts.isStringLiteral(expression) || ts.isNoSubstitutionTemplateLiteral(expression)) return { value: expression.text, dynamic: false };
  return { value: null, dynamic: true };
}

function stringChunks(ts, node, chunks = []) {
  if (!node) return chunks;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) chunks.push(node.text);
  else if (ts.isTemplateExpression(node)) {
    chunks.push(node.head.text);
    for (const span of node.templateSpans) chunks.push(span.literal.text);
  }
  else ts.forEachChild(node, (child) => stringChunks(ts, child, chunks));
  return chunks;
}

function classNameChunks(ts, attribute) {
  if (!attribute?.initializer) return [];
  if (ts.isStringLiteral(attribute.initializer)) return [attribute.initializer.text];
  if (ts.isJsxExpression(attribute.initializer)) return stringChunks(ts, attribute.initializer.expression);
  return [];
}

function ownerName(ts, node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (ts.isFunctionDeclaration(parent) && parent.name) return parent.name.text;
    if (ts.isVariableDeclaration(parent) && ts.isIdentifier(parent.name)) return parent.name.text;
    if (ts.isMethodDeclaration(parent) && ts.isIdentifier(parent.name)) return parent.name.text;
  }
  return "module";
}

async function sourceFiles(root) {
  const found = [];
  async function visit(directory) {
    let entries;
    try { entries = await readdir(directory, { withFileTypes: true }); } catch { return; }
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (!SKIP_DIRECTORIES.has(entry.name)) await visit(path.join(directory, entry.name));
      } else if (entry.isFile() && SOURCE_EXTENSIONS.has(path.extname(entry.name))) found.push(path.join(directory, entry.name));
    }
  }
  await visit(root);
  return found.sort();
}

function sourceLocation(ts, source, node, root) {
  const { line } = source.getLineAndCharacterOfPosition(node.getStart(source));
  return { file: path.relative(root, source.fileName).replaceAll("\\", "/"), line: line + 1 };
}

function isInside(directory, file) {
  const relative = path.relative(directory, file);
  return relative === "" || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative));
}

function classCandidates(tokens, expression) {
  const unique = [...new Set(tokens.flatMap((chunk) => chunk.split(/\s+/).filter(Boolean)))];
  return {
    visual: unique.filter((token) => VISUAL_OVERRIDE.test(token) && !TEXT_ALIGNMENT.has(token)),
    composition: unique.filter((token) => LAYOUT_COMPOSITION.test(token)),
    dynamic: Boolean(expression),
  };
}

/** Build source-to-render trace metadata without adding runtime DOM instrumentation. */
export async function buildSourceInventory({ root = process.cwd(), ts = getTs(path.resolve(root)) } = {}) {
  root = path.resolve(root);
  const sourcePaths = await sourceFiles(root);
  const configPath = ts.findConfigFile(root, ts.sys.fileExists, "tsconfig.json");
  const parsedConfig = configPath ? ts.getParsedCommandLineOfConfigFile(configPath, {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic() {} }) : null;
  const compilerOptions = parsedConfig?.options ?? { allowJs: true, jsx: ts.JsxEmit.Preserve, moduleResolution: ts.ModuleResolutionKind.Bundler, baseUrl: root };
  const componentRoots = [path.join(root, "src/components/ui"), path.join(root, "components/ui")].filter((candidate) => sourcePaths.some((file) => isInside(candidate, file)));
  const uiRoot = componentRoots[0] ?? null;
  const parsedSources = new Map();
  for (const file of sourcePaths) {
    const content = await readFile(file, "utf8");
    const kind = /\.tsx$/.test(file) ? ts.ScriptKind.TSX : /\.jsx$/.test(file) ? ts.ScriptKind.JSX : /\.m?ts$|\.cts$/.test(file) ? ts.ScriptKind.TS : ts.ScriptKind.JS;
    parsedSources.set(file, { content, ast: ts.createSourceFile(file, content, ts.ScriptTarget.Latest, true, kind) });
  }

  const definitions = [];
  const slots = {};
  const directPrimitiveImports = [];
  const nativeControls = [];
  const callSites = [];

  for (const [file, { ast }] of parsedSources) {
    const isUiFile = uiRoot ? isInside(uiRoot, file) : false;
    if (isUiFile) {
      const visitSlots = (node) => {
        if (ts.isJsxAttribute(node) && propertyName(ts, node.name) === "data-slot") {
          const slot = staticValue(ts, node).value;
          const component = ownerName(ts, node);
          if (typeof slot === "string") {
            const definition = { dataSlot: slot, component, ...sourceLocation(ts, ast, node, root) };
            definitions.push(definition);
            slots[slot] ??= [];
            slots[slot].push(definition);
          }
        }
        ts.forEachChild(node, visitSlots);
      };
      visitSlots(ast);
    }
    for (const statement of ast.statements) {
      if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) continue;
      const specifier = statement.moduleSpecifier.text;
      if (!isUiFile && /^(?:radix-ui|@radix-ui\/)/.test(specifier)) {
        directPrimitiveImports.push({ module: specifier, ...sourceLocation(ts, ast, statement, root) });
      }
      const resolved = ts.resolveModuleName(specifier, file, compilerOptions, ts.sys).resolvedModule?.resolvedFileName;
      if (!statement.importClause?.namedBindings || !ts.isNamedImports(statement.importClause.namedBindings) || !resolved) continue;
      const resolvedPath = path.resolve(resolved);
      if (uiRoot && isInside(uiRoot, resolvedPath)) for (const element of statement.importClause.namedBindings.elements) {
        const local = element.name.text;
        const imported = element.propertyName?.text ?? local;
        const usage = { local, imported, module: path.relative(root, resolvedPath).replaceAll("\\", "/"), file, ast, source: statement };
        const visitCalls = (node) => {
          if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
            const name = jsxName(ts, node.tagName);
            if (name === local) {
              const prop = (key) => node.attributes.properties.find((item) => ts.isJsxAttribute(item) && propertyName(ts, item.name) === key);
              const classAttr = prop("className");
              const chunks = classNameChunks(ts, classAttr);
              const classCandidatesFound = classCandidates(chunks, Boolean(classAttr?.initializer && ts.isJsxExpression(classAttr.initializer) && !ts.isStringLiteral(classAttr.initializer.expression) && !ts.isNoSubstitutionTemplateLiteral(classAttr.initializer.expression)));
              const variant = staticValue(ts, prop("variant"));
              const size = staticValue(ts, prop("size"));
              const location = sourceLocation(ts, ast, node, root);
              callSites.push({ component: imported, ...location, variant: variant.value, variantDynamic: variant.dynamic, size: size.value, sizeDynamic: size.dynamic, classTokens: classCandidatesFound.visual.length || classCandidatesFound.composition.length ? [...new Set(chunks.flatMap((chunk) => chunk.split(/\s+/).filter(Boolean)))] : [], visualOverrideCandidates: classCandidatesFound.visual, layoutCompositionCandidates: classCandidatesFound.composition, classNameDynamic: classCandidatesFound.dynamic });
            }
          }
          ts.forEachChild(node, visitCalls);
        };
        visitCalls(ast);
      }
    }
    if (!isUiFile) {
      const visitNative = (node) => {
        if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && ts.isIdentifier(node.tagName) && ["button", "input", "select", "textarea"].includes(node.tagName.text)) {
          nativeControls.push({ tag: node.tagName.text, ...sourceLocation(ts, ast, node, root) });
        }
        ts.forEachChild(node, visitNative);
      };
      visitNative(ast);
    }
  }

  for (const [slot, slotDefinitions] of Object.entries(slots)) {
    const componentNames = new Set(slotDefinitions.map(({ component }) => component));
    const consumers = callSites.filter((call) => componentNames.has(call.component));
    slots[slot] = { definitions: slotDefinitions, consumers };
  }
  definitions.sort((a, b) => a.dataSlot.localeCompare(b.dataSlot) || a.file.localeCompare(b.file));
  const overrides = callSites.filter(({ visualOverrideCandidates }) => visualOverrideCandidates.length);
  const compositions = callSites.filter(({ layoutCompositionCandidates }) => layoutCompositionCandidates.length);
  return {
    schemaVersion: 1,
    root: path.relative(process.cwd(), root) || ".",
    summary: {
      sourceFiles: sourcePaths.length,
      sharedDefinitions: definitions.length,
      dataSlots: Object.keys(slots).length,
      sharedCallSites: callSites.length,
      componentVisualOverrideCallSites: overrides.length,
      layoutCompositionCallSites: compositions.length,
      directPrimitiveImports: directPrimitiveImports.length,
      nativeControlCallSites: nativeControls.length,
      slotsWithoutConsumers: Object.entries(slots).filter(([, value]) => value.consumers.length === 0).length,
    },
    definitions,
    callSites,
    overrideCandidates: overrides,
    layoutCompositions: compositions,
    directPrimitiveImports,
    nativeControls,
    sourceMap: { slots },
  };
}

function parseArgs(args) {
  const options = { root: process.cwd(), output: "component-source-inventory.json" };
  for (let i = 0; i < args.length; i += 1) {
    const [name, inline] = args[i].replace(/^--/, "").split("=", 2);
    const value = inline ?? args[++i];
    if (name === "help") options.help = true;
    else if (name === "root") options.root = value;
    else if (name === "output") options.output = value;
    else throw new Error(`Unknown option: --${name}`);
  }
  return options;
}

function markdownSummary(inventory) {
  const lines = [
    "# Component Source Inventory",
    "",
    `- Source files: ${inventory.summary.sourceFiles}`,
    `- Shared slot definitions: ${inventory.summary.sharedDefinitions} across ${inventory.summary.dataSlots} slot names`,
    `- Imported shared component call sites: ${inventory.summary.sharedCallSites}`,
    `- Component-style override candidates: ${inventory.summary.componentVisualOverrideCallSites}`,
    `- Layout-composition call sites: ${inventory.summary.layoutCompositionCallSites}`,
    `- Direct primitive imports outside the shared UI folder: ${inventory.summary.directPrimitiveImports}`,
    `- Native button/input/select/textarea call sites: ${inventory.summary.nativeControlCallSites}`,
    `- Slot names without imported call sites: ${inventory.summary.slotsWithoutConsumers}`,
    "",
    "## Direct primitive imports",
    "",
  ];
  lines.push(...(inventory.directPrimitiveImports.length ? inventory.directPrimitiveImports.map((item) => `- ${item.file}:${item.line} imports \`${item.module}\``) : ["None found outside the shared UI folder."]));
  lines.push("", "## Native control call sites", "", ...(inventory.nativeControls.length ? inventory.nativeControls.map((item) => `- ${item.file}:${item.line} uses native \`<${item.tag}>\`; inspect intent rather than treating it as a defect.`) : ["None found."]));
  lines.push("", "## Component-style override candidates", "");
  const grouped = new Map();
  for (const candidate of inventory.overrideCandidates) {
    const key = `${candidate.component} — ${candidate.visualOverrideCandidates.join(" ")}`;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(candidate);
  }
  const top = [...grouped.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  lines.push(...(top.length ? top.slice(0, 24).map(([key, entries]) => `- ${key} × ${entries.length}; ${entries.slice(0, 3).map((entry) => `${entry.file}:${entry.line}`).join(", ")}`) : ["None found."]));
  if (top.length > 24) lines.push(`- ${top.length - 24} additional groups are listed in the JSON inventory.`);
  lines.push("", "## Interpretation", "", "This is traceability and candidate discovery. A class override, raw native control, or unused slot is not automatically wrong. Review it against the owning component variant, product composition, official same-base source, and rendered evidence. Runtime route/region is known from the browser inventory; mapping one repeated rendered instance to exactly one call site would require instrumentation and is intentionally not claimed.");
  return `${lines.join("\n")}\n`;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write("Usage: node /path/to/modern-web-engineering/scripts/source-component-inventory.mjs [--root PROJECT] [--output component-source-inventory.json]\nRun from a TypeScript/JavaScript project. The inventory maps shared data-slot definitions to source call sites; call-site matching remains candidate-level without runtime instrumentation.\n");
    return;
  }
  const inventory = await buildSourceInventory({ root: options.root });
  const output = path.resolve(options.root, options.output);
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, `${JSON.stringify(inventory, null, 2)}\n`, "utf8");
  await writeFile(output.replace(/\.json$/i, ".md"), markdownSummary(inventory), "utf8");
  process.stdout.write(`Source inventory: ${inventory.summary.sharedDefinitions} slot definitions across ${inventory.summary.sourceFiles} source files; ${inventory.summary.sharedCallSites} shared call sites; ${inventory.summary.componentVisualOverrideCallSites} component-style override candidates; ${inventory.summary.layoutCompositionCallSites} layout-composition call sites; ${inventory.summary.directPrimitiveImports} direct primitive imports; ${inventory.summary.nativeControlCallSites} native controls.\nReport: ${output}\n`);
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) main().catch((error) => { process.stderr.write(`${error instanceof Error ? error.stack : String(error)}\n`); process.exitCode = 1; });
