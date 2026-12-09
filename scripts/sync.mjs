// Holt docs/code-style + Spezifikation aus Myronide/pureline-style.
// Mit eingeloggtem gh: gh api. Sonst: ein Tarball von codeload.github.com (kein REST-Rate-Limit).
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const REPO = "Myronide/pureline-style";
const OUT = new URL("../src/content", import.meta.url).pathname;
const STAGE = `${OUT}.tmp`;
const SPEC = /^PURELINE_SPECIFICATION_(\d+(?:\.\d+)*)\.md$/;
const DOCS = /^docs\/code-style\//;

function compareSpec(a, b) {
  const pa = SPEC.exec(a)?.[1].split(".").map(Number) ?? [];
  const pb = SPEC.exec(b)?.[1].split(".").map(Number) ?? [];
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function ghAuthed() {
  try { execFileSync("gh", ["auth", "status"], { stdio: "ignore" }); return true; } catch { return false; }
}

const gh = (path, raw = false) =>
  execFileSync("gh", ["api", path, ...(raw ? ["-H", "Accept: application/vnd.github.raw"] : [])], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

/** Returns a map of repo path -> file content. */
async function viaGh() {
  const tree = JSON.parse(gh(`repos/${REPO}/git/trees/HEAD?recursive=1`));
  const blobs = tree.tree.filter((n) => n.type === "blob").map((n) => n.path);
  const docs = blobs.filter((p) => DOCS.test(p) && p.endsWith(".md"));
  const spec = blobs.filter((p) => SPEC.test(p)).sort(compareSpec).at(-1);
  const paths = spec ? [...docs, spec] : docs;
  return new Map(paths.map((p) => [p, gh(`repos/${REPO}/contents/${p}`, true)]));
}

async function viaTarball() {
  const res = await fetch(`https://codeload.github.com/${REPO}/tar.gz/HEAD`);
  if (!res.ok) throw new Error(`tarball: ${res.status}`);
  const dir = mkdtempSync(join(tmpdir(), "pureline-"));
  try {
    execFileSync("tar", ["-xz", "-C", dir, "--strip-components=1"], { input: Buffer.from(await res.arrayBuffer()) });
    const files = new Map();
    const specs = [];
    const walk = (rel) => {
      for (const e of readdirSync(join(dir, rel), { withFileTypes: true })) {
        const p = rel ? `${rel}/${e.name}` : e.name;
        if (e.isDirectory()) walk(p);
        else if (DOCS.test(p) && p.endsWith(".md")) files.set(p, readFileSync(join(dir, p), "utf8"));
        else if (SPEC.test(p)) specs.push(p);
      }
    };
    walk("");
    const spec = specs.sort(compareSpec).at(-1);
    if (spec) files.set(spec, readFileSync(join(dir, spec), "utf8"));
    return files;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const useGh = ghAuthed();
const files = await (useGh ? viaGh() : viaTarball());
const specFile = [...files.keys()].find((p) => SPEC.test(p));
if (!specFile || files.size < 5) throw new Error(`unexpected repo contents (${files.size} files)`);
const version = SPEC.exec(specFile)[1];

// Stage first so a failed run never wipes the existing content.
rmSync(STAGE, { recursive: true, force: true });
for (const [path, text] of files) {
  const dest = join(STAGE, path.replace(DOCS, ""));
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, text);
}
writeFileSync(join(STAGE, "meta.json"), JSON.stringify({ repo: REPO, version, syncedAt: new Date().toISOString(), files: files.size }, null, 2));
rmSync(OUT, { recursive: true, force: true });
renameSync(STAGE, OUT);
console.log(`synced ${files.size} files (spec ${version}) via ${useGh ? "gh" : "tarball"}`);
