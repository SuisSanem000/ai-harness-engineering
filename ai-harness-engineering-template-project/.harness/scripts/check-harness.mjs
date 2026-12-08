import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, join, relative } from "node:path";

const ROOT = process.cwd();
const errors = [];

function fail(check, message, fix) {
  errors.push({ check, message, fix });
}

function walkFiles(dir, predicate) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir)) {
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      results.push(...walkFiles(fullPath, predicate));
    } else if (predicate(fullPath)) {
      results.push(fullPath);
    }
  }
  return results;
}

// 1. Design Token Sync: .harness/DESIGN.md YAML color tokens <-> src/styles/tokens.css
function checkDesignTokenSync() {
  const designMdPath = join(ROOT, ".harness", "DESIGN.md");
  const tokensCssPath = join(ROOT, "src", "styles", "tokens.css");

  if (!existsSync(designMdPath)) {
    fail(
      "design-tokens",
      "Missing .harness/DESIGN.md",
      "Create .harness/DESIGN.md with YAML token front matter.",
    );
    return;
  }
  if (!existsSync(tokensCssPath)) {
    fail(
      "design-tokens",
      "Missing src/styles/tokens.css",
      "Create src/styles/tokens.css matching .harness/DESIGN.md.",
    );
    return;
  }

  const designMd = readFileSync(designMdPath, "utf8");
  const frontMatterMatch = designMd.match(/^---\n([\s\S]*?)\n---/);
  if (!frontMatterMatch) {
    fail(
      "design-tokens",
      "Missing YAML front matter in .harness/DESIGN.md",
      "Add --- YAML token block at top of .harness/DESIGN.md.",
    );
    return;
  }

  const tokensCss = readFileSync(tokensCssPath, "utf8");
  const tokenLineRegex = /^\s*(--color-[a-z0-9-]+):\s*"([^"]+)"/gm;
  const expectedTokens = [];
  for (const match of frontMatterMatch[1].matchAll(tokenLineRegex)) {
    expectedTokens.push([match[1], match[2]]);
  }

  if (expectedTokens.length === 0) {
    fail(
      "design-tokens",
      "No --color-* tokens found in .harness/DESIGN.md",
      "Define --color-* tokens under colors: in .harness/DESIGN.md.",
    );
    return;
  }

  for (const [name, value] of expectedTokens) {
    const cssPattern = new RegExp(
      `${name}:\\s*${value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*;`,
      "i",
    );
    if (!cssPattern.test(tokensCss)) {
      fail(
        "design-tokens",
        `Token ${name}: ${value} in .harness/DESIGN.md is missing or out of sync in src/styles/tokens.css`,
        `Update ${name} in src/styles/tokens.css to "${value}" so code and DESIGN.md match 1:1.`,
      );
    }
  }
}

// 2. UI Primitive Boundary: no raw <button> in src/features/
function checkUiPrimitiveBoundary() {
  const featureFiles = walkFiles(
    join(ROOT, "src", "features"),
    (p) =>
      (p.endsWith(".tsx") || p.endsWith(".ts")) &&
      !p.endsWith(".test.tsx") &&
      !p.endsWith(".test.ts"),
  );

  for (const file of featureFiles) {
    const content = readFileSync(file, "utf8");
    if (/<button\b/.test(content)) {
      fail(
        "ui-boundary",
        `Raw <button> detected in ${relative(ROOT, file)}`,
        'Import and use Button from "@/components/ui/Button" instead of raw <button>.',
      );
    }
  }
}

// 3. No Hardcoded Hex Colors in src/components/, src/features/, or src/App.tsx
function checkNoHardcodedHexColors() {
  const targets = [
    ...walkFiles(
      join(ROOT, "src", "components"),
      (p) => /\.(ts|tsx|css)$/.test(p) && !p.includes(".test."),
    ),
    ...walkFiles(
      join(ROOT, "src", "features"),
      (p) => /\.(ts|tsx|css)$/.test(p) && !p.includes(".test."),
    ),
    join(ROOT, "src", "App.tsx"),
  ].filter((p) => existsSync(p));

  const hexRegex = /#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b/;
  for (const file of targets) {
    const content = readFileSync(file, "utf8");
    const match = content.match(hexRegex);
    if (match) {
      fail(
        "no-hex-colors",
        `Hardcoded hex color "${match[0]}" found in ${relative(ROOT, file)}`,
        "Replace hardcoded hex literals with var(--color-*) tokens defined in .harness/DESIGN.md and src/styles/tokens.css.",
      );
    }
  }
}

// 4. Test Colocation: every component in src/components/ui/ and src/features/ has a *.test.tsx sibling
function checkTestColocation() {
  const componentFiles = [
    ...walkFiles(
      join(ROOT, "src", "components", "ui"),
      (p) => p.endsWith(".tsx") && !p.endsWith(".test.tsx"),
    ),
    ...walkFiles(
      join(ROOT, "src", "features"),
      (p) => p.endsWith(".tsx") && !p.endsWith(".test.tsx"),
    ),
  ];

  for (const file of componentFiles) {
    const testSibling = file.replace(/\.tsx$/, ".test.tsx");
    if (!existsSync(testSibling)) {
      fail(
        "test-colocation",
        `Missing colocated test for ${relative(ROOT, file)}`,
        `Create ${relative(ROOT, testSibling)} with Testing Library role/accessibility assertions.`,
      );
    }
  }
}

// 5. Root Hygiene: only README.md may exist as a .md file in project root
function checkRootMarkdownHygiene() {
  const rootMdFiles = readdirSync(ROOT).filter((name) => name.toLowerCase().endsWith(".md"));
  const extraMd = rootMdFiles.filter((name) => basename(name) !== "README.md");
  if (!rootMdFiles.includes("README.md")) {
    fail("root-hygiene", "Missing README.md in project root.", "Create README.md in project root.");
  }
  if (extraMd.length > 0) {
    fail(
      "root-hygiene",
      `Disallowed root markdown files found: ${extraMd.join(", ")}`,
      "Move all harness/agent markdown files into .harness/ so README.md is the only .md file in project root.",
    );
  }
}

checkDesignTokenSync();
checkUiPrimitiveBoundary();
checkNoHardcodedHexColors();
checkTestColocation();
checkRootMarkdownHygiene();

if (errors.length > 0) {
  console.error(
    `\n[harness:check] FAILED (${errors.length} violation${errors.length === 1 ? "" : "s"}):\n`,
  );
  for (const err of errors) {
    console.error(`  x [${err.check}] ${err.message}`);
    console.error(`    Fix: ${err.fix}\n`);
  }
  process.exit(1);
}

console.log("[harness:check] All 5 frontend harness invariants passed.");
