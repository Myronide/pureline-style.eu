import meta from "./content/meta.json";
import { rules as lintRules } from "./lint";

const raw = import.meta.glob("./content/**/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export interface Doc {
  slug: string;
  title: string;
  body: string;
}

export interface NavGroup {
  label: string;
  docs: Doc[];
}

const docs = new Map<string, Doc>();
for (const [path, body] of Object.entries(raw)) {
  const slug = path.replace("./content/", "").replace(/\.md$/, "");
  const title = body.match(/^#\s+(.+)$/m)?.[1] ?? slug;
  docs.set(slug, { slug, title, body });
}

export const repoUrl = `https://github.com/${meta.repo}`;
export const syncedAt = meta.syncedAt;
export const INDEX_SLUG = "README";

export const getDoc = (slug: string) => docs.get(slug);
export const docPath = (slug: string) => (slug === INDEX_SLUG ? "/docs" : `/docs/${slug}`);

const pick = (prefix: string) =>
  [...docs.values()].filter((d) => d.slug.startsWith(prefix) && !d.slug.endsWith("README")).sort((a, b) => a.slug.localeCompare(b.slug));
const named = (...slugs: string[]) => slugs.map((s) => docs.get(s)).filter((d): d is Doc => !!d);

const SPEC_SLUG = /^PURELINE_SPECIFICATION_(\d+(?:\.\d+)*)$/;
const specSlug = [...docs.keys()].find((s) => SPEC_SLUG.test(s));
export const specVersion = specSlug?.match(SPEC_SLUG)?.[1] ?? "";

/** Primary languages in priority order: Java first, closely followed by Rust, TypeScript, Emerald, and Novus. */
export const PRIMARY_LANGUAGE_SLUGS = [
  "languages/java",
  "languages/rust",
  "languages/typescript",
  "languages/emerald",
  "languages/novus",
] as const;

const primarySet = new Set<string>(PRIMARY_LANGUAGE_SLUGS);
const primaryRank = (slug: string) => {
  const index = PRIMARY_LANGUAGE_SLUGS.indexOf(slug as (typeof PRIMARY_LANGUAGE_SLUGS)[number]);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
};

export const primaryLanguageDocs = PRIMARY_LANGUAGE_SLUGS.map((s) => docs.get(s)).filter((d): d is Doc => !!d);
export const otherLanguageDocs = pick("languages/").filter((d) => !primarySet.has(d.slug));
export const languageDocs = [...primaryLanguageDocs, ...otherLanguageDocs];

export const nav: NavGroup[] = [
  { label: "Start", docs: named(INDEX_SLUG, "overview") },
  { label: "Core rules", docs: pick("core/") },
  { label: "Languages", docs: [...named("languages/README"), ...primaryLanguageDocs] },
  { label: "More languages", docs: otherLanguageDocs },
  { label: "Reference", docs: named("tooling", ...(specSlug ? [specSlug] : [])) },
];

export const shortTitle = (d: Doc) => d.title.replace(/ Code Style$/, "").replace(/^Pureline /, "");

/** Number of rule headings (`### PL-…`) in a profile. */
export const ruleCount = (d: Doc) => (d.body.match(/^###\s+PL-/gm) ?? []).length;

/** Resolves a relative markdown link from `fromSlug` to an internal route, or null if it is not a known doc. */
export function resolveLink(fromSlug: string, href: string): string | null {
  const [pathPart, hash] = href.split("#");
  const parts = fromSlug.split("/").slice(0, -1);
  for (const seg of (pathPart ?? "").split("/")) {
    if (seg === "..") {
      parts.pop();
    } else if (seg && seg !== ".") {
      parts.push(seg);
    }
  }
  const rawSlug = (pathPart ? parts.join("/") : fromSlug).replace(/\.md$/, "");
  const slug = !docs.has(rawSlug) && SPEC_SLUG.test(rawSlug) && specSlug ? specSlug : rawSlug;
  if (!docs.has(slug)) {
    return null;
  }
  return docPath(slug) + (hash ? `#${hash}` : "");
}

export const HEADING_ID = /\s*\{#([^}\s]+)\}\s*$/;

export function headings(body: string) {
  return [...body.matchAll(/^(##|###)\s+(.+)$/gm)].map((m) => {
    // Translated pages carry the English anchor as an explicit id: "## Titel {#english-title}".
    const explicit = HEADING_ID.exec(m[2]!)?.[1];
    const text = m[2]!.replace(HEADING_ID, "");
    return { level: m[1]!.length, text: text.replace(/`/g, ""), id: explicit ?? slugify(text) };
  });
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/`/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s/g, "-");
}

export interface Rule {
  id: string;
  title: string;
  profile: string;
  profileSlug: string;
  href: string;
}

/** Rule IDs the Pureline checker in the editor enforces, read from the checker itself. */
export const checkedRules = new Set(lintRules.map((r) => r.id));

/** Every rule in the guide: headings (`### PL-…`) and the core table rows (`| PL-CORE-… |`). */
export const rules: Rule[] = (() => {
  const byId = new Map<string, Rule>();
  for (const doc of docs.values()) {
    if (doc.slug.startsWith("PURELINE") || doc.slug.endsWith("README")) {
      continue;
    }
    const isCore = doc.slug.startsWith("core/") || doc.slug === "overview" || doc.slug === "tooling";
    const profileDoc = isCore ? null : docs.get(doc.slug.split("/").slice(0, 2).join("/"));
    const profile = isCore ? "Core" : (profileDoc ? shortTitle(profileDoc) : doc.slug);
    const profileSlug = isCore ? "core" : doc.slug.split("/").slice(0, 2).join("/");
    for (const line of doc.body.split("\n")) {
      const heading = /^#{2,4}\s+(PL-[A-Z0-9-]+)\s+—\s+(.+)$/.exec(line);
      const row = /^\|\s*(PL-[A-Z0-9-]+)\s*\|\s*(.+?)\s*\|\s*$/.exec(line);
      const match = heading ?? row;
      if (!match || byId.has(match[1]!)) {
        continue;
      }
      const id = match[1]!;
      const title = match[2]!.replace(/`/g, "");
      const anchor = heading ? `#${slugify(`${id} — ${title}`)}` : "";
      byId.set(id, { id, title, profile, profileSlug, href: docPath(doc.slug) + anchor });
    }
  }
  return [...byId.values()].sort((a, b) => {
    if (a.profile === b.profile) return a.id.localeCompare(b.id);
    if (a.profile === "Core") return -1;
    if (b.profile === "Core") return 1;
    const rankDiff = primaryRank(a.profileSlug) - primaryRank(b.profileSlug);
    return rankDiff !== 0 ? rankDiff : a.profile.localeCompare(b.profile);
  });
})();

/** Profiles in the order they appear in the rule index. */
export const ruleProfiles = [...new Map(rules.map((r) => [r.profile, r.profileSlug])).entries()].map(([label, slug]) => ({ label, slug }));

/** Machine-translated guide pages, generated by scripts/translate-docs.mjs. */
const translatedDocs = import.meta.glob("./content-i18n/**/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

/** The translated body of a guide page for a locale, or null when that page has no translation. */
/** Off until the machine translations have been reviewed: Opus-MT still garbles brand names and emphasis. */
export const SHOW_MACHINE_TRANSLATIONS = true;

/** Hand-checked translations (src/content-translations/<locale>/). They win over the machine translations. */
const manualDocs = import.meta.glob("./content-translations/**/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

const sourceHashes = Object.values(import.meta.glob<Record<string, string>>("./content-translations/_sources.json", { import: "default", eager: true }))[0] ?? {};

/** Same function as in scripts/finish-translations.mjs. */
function hash(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(16);
}

/** True when the English page changed after its translation was written. */
export function translationStale(doc: Doc, locale: string): boolean {
  const recorded = sourceHashes[`${locale}/${doc.slug}`];
  return recorded !== undefined && recorded !== hash(doc.body.replace(/\r\n/g, "\n"));
}

export function manualBody(slug: string, locale: string): string | null {
  return manualDocs[`./content-translations/${locale}/${slug}.md`] ?? null;
}

/** The page title in a locale: the first heading of the translation, or the English title. */
export function docTitle(doc: Doc, locale: string): string {
  const translated = locale === "en" ? null : manualBody(doc.slug, locale)?.match(/^#\s+(.+?)(?:\s*\{#[^}\s]+\})?\s*$/m)?.[1];
  return translated ?? doc.title;
}

export function translatedBody(slug: string, locale: string): string | null {
  return translatedDocs[`./content-i18n/${locale}/${slug}.md`] ?? null;
}
