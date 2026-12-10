// Generates one self-contained Markdown file per language profile in public/:
//   public/pureline-<version>-<lang>.md
// Each bundle combines the overview, all shared core rules, any inherited base profile(s),
// the target language profile, and tooling/severity guidance.
import { readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = join(ROOT, "src/content");
const PUBLIC = join(ROOT, "public");

const meta = JSON.parse(readFileSync(join(CONTENT, "meta.json"), "utf8"));
const { version, repo } = meta;

const CORE_ORDER = [
  "principles",
  "naming",
  "control-flow",
  "functions",
  "error-handling",
  "formatting",
  "comments",
  "structure",
  "state-and-side-effects",
  "lifecycle-and-concurrency",
  "architecture",
  "performance",
  "security-boundaries",
  "testing",
];

const EXTENDS = {
  typescript: ["javascript"],
  react: ["javascript", "typescript"],
  vue: ["javascript", "typescript"],
  flutter: ["dart"],
};

function readSection(relPath) {
  const raw = readFileSync(join(CONTENT, relPath), "utf8").replace(/\r\n/g, "\n").trim();
  // Drop the cross-doc breadcrumb line and demote the file's H1 to H2 so the bundle has one H1.
  return raw
    .replace(/^\[Code style guide\]\([^\n]+\n*/m, "")
    .replace(/^# /m, "## ")
    .trim();
}

function titleOf(relPath) {
  const raw = readFileSync(join(CONTENT, relPath), "utf8");
  return raw.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? relPath;
}

// Remove stale bundles from older versions or removed languages.
for (const entry of readdirSync(PUBLIC)) {
  if (/^pureline-.*\.md$/.test(entry)) {
    rmSync(join(PUBLIC, entry));
  }
}

const overview = readSection("overview.md");
const tooling = readSection("tooling.md");

const coreFiles = readdirSync(join(CONTENT, "core"))
  .filter((f) => f.endsWith(".md"))
  .map((f) => f.replace(/\.md$/, ""));

const orderedCore = [
  ...CORE_ORDER.filter((name) => coreFiles.includes(name)),
  ...coreFiles.filter((name) => !CORE_ORDER.includes(name)).sort(),
];
const coreSections = orderedCore.map((name) => readSection(`core/${name}.md`));

const langFiles = readdirSync(join(CONTENT, "languages"))
  .filter((f) => f.endsWith(".md") && f !== "README.md")
  .sort();

for (const file of langFiles) {
  const lang = file.replace(/\.md$/, "");
  const title = titleOf(`languages/${file}`).replace(/ Code Style$/, "").replace(/^Pureline /, "");
  const bases = EXTENDS[lang] ?? [];

  const header = [
    `# Pureline ${version} — ${title} Code Style`,
    "",
    `> Self-contained Pureline ${version} guide for **${title}** (Core${bases.length ? ` + ${bases.map((b) => titleOf(`languages/${b}.md`).replace(/ Code Style$/, "")).join(" + ")}` : ""} + ${title} + Tooling).`,
    `> Source: https://github.com/${repo}`,
  ].join("\n");

  const sections = [
    header,
    overview,
    ...coreSections,
    ...bases.map((base) => readSection(`languages/${base}.md`)),
    readSection(`languages/${file}`),
    tooling,
  ];

  const outName = `pureline-${version}-${lang}.md`;
  writeFileSync(join(PUBLIC, outName), sections.join("\n\n---\n\n") + "\n");
}

console.log(`generated ${langFiles.length} language bundles (pureline-${version}-<lang>.md)`);
