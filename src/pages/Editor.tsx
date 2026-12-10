import {
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
  type ReactNode,
  useDeferredValue,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { LanguageLogo } from "../components/LanguageLogo";
import { type Token, tokenize } from "../components/highlight";
import { docPath, specVersion } from "../content";
import { useI18n } from "../i18n/context";
import type { Messages } from "../i18n/messages";
import { analyze, applyEdits, convert, docsFor, indentUnit, type Issue, type Severity } from "../lint";
import { samples } from "../lint/samples";
import { extraSamples } from "./editorSamples";

type CommentStyle = "slash" | "hash" | "html" | "css";

interface LangDef {
  readonly id:
    | "java"
    | "rust"
    | "typescript"
    | "emerald"
    | "novus"
    | "javascript"
    | "go"
    | "python"
    | "crystal"
    | "emvus"
    | "astro"
    | "html"
    | "css";
  readonly label: string;
  readonly ext: string;
  readonly comment: CommentStyle;
  readonly autoFix?: boolean;
}

const PRIMARY_LANGS: readonly LangDef[] = [
  { id: "java", label: "Java", ext: "java", comment: "slash", autoFix: true },
  { id: "rust", label: "Rust", ext: "rs", comment: "slash" },
  { id: "typescript", label: "TypeScript", ext: "ts", comment: "slash", autoFix: true },
  { id: "emerald", label: "Emerald", ext: "ems", comment: "slash" },
  { id: "novus", label: "Novus", ext: "nv", comment: "slash" },
];

const MORE_LANGS: readonly LangDef[] = [
  { id: "javascript", label: "JavaScript", ext: "js", comment: "slash", autoFix: true },
  { id: "go", label: "Go", ext: "go", comment: "slash" },
  { id: "python", label: "Python", ext: "py", comment: "hash" },
  { id: "crystal", label: "Crystal", ext: "cr", comment: "hash" },
  { id: "emvus", label: "Emvus", ext: "ev", comment: "slash" },
  { id: "astro", label: "Astro", ext: "astro", comment: "slash" },
  { id: "html", label: "HTML", ext: "html", comment: "html" },
  { id: "css", label: "CSS", ext: "css", comment: "css" },
];

const LANGS: readonly LangDef[] = [...PRIMARY_LANGS, ...MORE_LANGS];
type EditorLang = LangDef["id"];

const EXT_TO_LANG: Record<string, EditorLang> = {
  java: "java",
  rs: "rust",
  ts: "typescript",
  tsx: "typescript",
  ems: "emerald",
  nv: "novus",
  nvh: "novus",
  js: "javascript",
  jsx: "javascript",
  mjs: "javascript",
  go: "go",
  py: "python",
  cr: "crystal",
  ev: "emvus",
  astro: "astro",
  html: "html",
  htm: "html",
  css: "css",
};

const DRAFT_KEY = "pureline-editor-drafts-v1";
const PAIRS: Record<string, string> = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'" };

const defOf = (id: EditorLang): LangDef => LANGS.find((l) => l.id === id) ?? LANGS[0]!;
const exampleFor = (id: EditorLang): string => samples[id] ?? extraSamples[id] ?? "";

const TONE: Record<Severity, { text: string; line: string; dot: string; rank: number; chip: string; activeChip: string }> = {
  error: {
    text: "text-warn",
    line: "decoration-warn",
    dot: "bg-warn",
    rank: 3,
    chip: "border-warn/35 text-warn",
    activeChip: "border-warn bg-warn/15 text-warn",
  },
  warn: {
    text: "text-amber-400",
    line: "decoration-amber-400",
    dot: "bg-amber-400",
    rank: 2,
    chip: "border-amber-400/35 text-amber-400",
    activeChip: "border-amber-400 bg-amber-400/15 text-amber-300",
  },
  info: {
    text: "text-accent",
    line: "decoration-accent",
    dot: "bg-accent",
    rank: 1,
    chip: "border-accent/35 text-accent",
    activeChip: "border-accent bg-accent/15 text-accent",
  },
};

/** Gutter, colour layer and textarea must share these metrics exactly, or the text drifts. */
const MONO = "font-mono text-[13px] leading-6 [tab-size:4] [font-variant-ligatures:none]";
const LINE_HEIGHT = 24;

const button =
  "btn-smooth inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs sm:text-sm hover:border-line/60 hover:bg-raised disabled:pointer-events-none disabled:opacity-40";

function encodeUtf8Base64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeUtf8Base64(encoded: string): string | null {
  try {
    const padded = encoded.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((encoded.length + 3) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

function readHashState(): { lang: EditorLang; code: string } | null {
  if (typeof window === "undefined" || !window.location.hash.startsWith("#lang=")) {
    return null;
  }
  const params = new URLSearchParams(window.location.hash.slice(1));
  const langParam = params.get("lang");
  const codeParam = params.get("code");
  if (!langParam || !codeParam) return null;
  const match = LANGS.find((l) => l.id === langParam);
  if (!match) return null;
  const decoded = decodeUtf8Base64(codeParam);
  return decoded !== null ? { lang: match.id, code: decoded } : null;
}

function loadDrafts(): Partial<Record<EditorLang, string>> {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? (JSON.parse(raw) as Partial<Record<EditorLang, string>>) : {};
  } catch {
    return {};
  }
}

function saveDraft(lang: EditorLang, code: string) {
  try {
    const drafts = loadDrafts();
    if (code === exampleFor(lang) || !code.trim()) {
      delete drafts[lang];
    } else {
      drafts[lang] = code;
    }
    localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts));
  } catch {
    // Ignore storage quota errors.
  }
}

function formatIgnoreComment(style: CommentStyle, rule: string, indent: string): string {
  const body = `pureline-ignore ${rule}: intentional`;
  if (style === "hash") return `${indent}# ${body}\n`;
  if (style === "html") return `${indent}<!-- ${body} -->\n`;
  if (style === "css") return `${indent}/* ${body} */\n`;
  return `${indent}// ${body}\n`;
}

function commentPrefix(style: CommentStyle): [string, string] {
  if (style === "hash") return ["# ", ""];
  if (style === "html") return ["<!-- ", " -->"];
  if (style === "css") return ["/* ", " */"];
  return ["// ", ""];
}

interface DiffLine {
  type: "same" | "add" | "del";
  text: string;
}

/** Lightweight LCS line diff for Before vs. After Convert view. */
function diffLines(before: string, after: string): DiffLine[] {
  const a = before.split("\n");
  const b = after.split("\n");
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i]![j] = a[i] === b[j] ? dp[i + 1]![j + 1]! + 1 : Math.max(dp[i + 1]![j]!, dp[i]![j + 1]!);
    }
  }
  const out: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      out.push({ type: "same", text: a[i]! });
      i++;
      j++;
    } else if (dp[i + 1]![j]! >= dp[i]![j + 1]!) {
      out.push({ type: "del", text: a[i]! });
      i++;
    } else {
      out.push({ type: "add", text: b[j]! });
      j++;
    }
  }
  while (i < m) out.push({ type: "del", text: a[i++]! });
  while (j < n) out.push({ type: "add", text: b[j++]! });
  return out;
}

/** First-line extent of an issue: long ranges (a whole `if` block) would otherwise underline the whole block. */
function visibleEnd(code: string, issue: Issue): number {
  const eol = code.indexOf("\n", issue.start);
  return Math.max(issue.start + 1, Math.min(issue.end, eol === -1 ? code.length : eol));
}

function paint(code: string, tokens: Token[] | null, issues: Issue[]): ReactNode[] {
  const ranges = issues.map((issue) => ({ from: issue.start, to: visibleEnd(code, issue), severity: issue.severity }));
  const cuts = new Set([0, code.length]);
  for (const t of tokens ?? []) {
    cuts.add(t.start);
    cuts.add(t.end);
  }
  for (const r of ranges) {
    cuts.add(r.from);
    cuts.add(Math.min(r.to, code.length));
  }
  const points = [...cuts].filter((p) => p >= 0 && p <= code.length).sort((a, b) => a - b);

  const out: ReactNode[] = [];
  let k = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const from = points[i]!;
    const to = points[i + 1]!;
    if (from === to) continue;
    while (tokens && k < tokens.length && tokens[k]!.end <= from) k++;
    const color = tokens && k < tokens.length && tokens[k]!.start <= from ? tokens[k]!.color : undefined;
    const top = ranges
      .filter((r) => r.from < to && r.to > from)
      .reduce<Severity | null>((best, r) => (!best || TONE[r.severity].rank > TONE[best].rank ? r.severity : best), null);
    const text = code.slice(from, to);
    if (!color && !top) {
      out.push(text);
      continue;
    }
    out.push(
      <span
        key={from}
        style={color ? { color } : undefined}
        className={top ? `underline decoration-wavy decoration-1 underline-offset-4 ${TONE[top].line}` : undefined}
      >
        {text}
      </span>,
    );
  }
  return out;
}

function Message({ text }: { text: string }) {
  return (
    <>
      {text.split("`").map((part, i) =>
        i % 2 ? (
          <code key={i} className="rounded bg-raised px-1 py-0.5 font-mono text-[0.85em]">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

function IssueRow({
  issue,
  stale,
  onJump,
  onFix,
  onIgnore,
  t,
}: {
  issue: Issue;
  stale: boolean;
  onJump: () => void;
  onFix: () => void;
  onIgnore: () => void;
  t: (key: keyof Messages, vars?: Record<string, string | number>) => string;
}) {
  return (
    <li className="group flex gap-3 border-b border-line/70 px-4 py-3.5 transition-colors duration-150 last:border-0 hover:bg-raised/40">
      <span className={`mt-2 size-1.5 shrink-0 rounded-full ${TONE[issue.severity].dot}`} />
      <div className="min-w-0 flex-1">
        <button type="button" onClick={onJump} className="block w-full cursor-pointer text-left text-sm leading-relaxed transition-colors hover:text-accent">
          <Message text={t(issue.message.key, issue.message.vars)} />
        </button>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
          <span className="font-mono tabular-nums">{t("editor.line", { line: issue.line, col: issue.col })}</span>
          <Link to={docPath(docsFor(issue.rule))} className="rounded-md border border-line px-1.5 py-0.5 font-mono transition-colors hover:border-accent/50 hover:text-fg">
            {issue.rule}
          </Link>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={onIgnore}
              disabled={stale}
              title={`pureline-ignore ${issue.rule}`}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line px-2 py-0.5 text-muted transition-colors hover:border-line/80 hover:bg-raised hover:text-fg disabled:opacity-40"
            >
              <Icon name="lucide:eye-off" className="size-3" /> {t("editor.ignore")}
            </button>
            {issue.fixable ? (
              <button
                type="button"
                onClick={onFix}
                disabled={stale}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-accent/35 bg-accent/5 px-2 py-0.5 text-accent transition-colors hover:bg-accent/15 disabled:opacity-40"
              >
                <Icon name="lucide:wand-sparkles" className="size-3" /> {t("editor.fix")}
              </button>
            ) : (
              <span className="px-1 text-[11px]">{t("editor.manual")}</span>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export function Editor() {
  const { t } = useI18n();
  const initial = useMemo(() => {
    const shared = readHashState();
    if (shared) return shared;
    const drafts = loadDrafts();
    const defaultLang: EditorLang = "java";
    return { lang: defaultLang, code: drafts[defaultLang] ?? exampleFor(defaultLang) };
  }, []);

  const [lang, setLang] = useState<EditorLang>(initial.lang);
  const [code, setCode] = useState<string>(initial.code);
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [beforeConvert, setBeforeConvert] = useState<string | null>(null);
  const [showDiff, setShowDiff] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [severityFilter, setSeverityFilter] = useState<Severity | null>(null);
  const [fixableOnly, setFixableOnly] = useState(false);
  const [cursor, setCursor] = useState<{ line: number; col: number }>({ line: 1, col: 1 });
  const [tokens, setTokens] = useState<{ text: string; lang: EditorLang; list: Token[] | null } | null>(null);

  const textarea = useRef<HTMLTextAreaElement>(null);
  const layer = useRef<HTMLPreElement>(null);
  const gutter = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const selection = useRef<{ start: number; end: number } | null>(null);
  const trapTab = useRef(true);

  const deferred = useDeferredValue(code);
  const stale = deferred !== code;
  const langDef = defOf(lang);
  const issues = useMemo(() => analyze(deferred, lang), [deferred, lang]);
  const fixable = issues.filter((i) => i.fixable).length;
  const lineCount = useMemo(() => deferred.split("\n").length, [deferred]);
  const linesWithIssues = useMemo(() => {
    const map = new Map<number, Severity>();
    for (const issue of issues) {
      const current = map.get(issue.line);
      if (!current || TONE[issue.severity].rank > TONE[current].rank) {
        map.set(issue.line, issue.severity);
      }
    }
    return map;
  }, [issues]);

  const filteredIssues = useMemo(
    () => issues.filter((i) => (!severityFilter || i.severity === severityFilter) && (!fixableOnly || i.fixable)),
    [issues, severityFilter, fixableOnly],
  );

  const score = useMemo(() => {
    if (!code.trim()) return 100;
    const penalty = issues.reduce((acc, i) => acc + (i.severity === "error" ? 14 : i.severity === "warn" ? 7 : 3), 0);
    return Math.max(0, 100 - penalty);
  }, [code, issues]);

  const diff = useMemo(() => (showDiff && beforeConvert !== null ? diffLines(beforeConvert, code) : []), [showDiff, beforeConvert, code]);

  useEffect(() => {
    saveDraft(lang, code);
  }, [lang, code]);

  useEffect(() => {
    let current = true;
    tokenize(deferred, lang).then((list) => {
      if (current) setTokens({ text: deferred, lang, list });
    });
    return () => {
      current = false;
    };
  }, [deferred, lang]);

  const activeTokens = tokens && tokens.text === deferred && tokens.lang === lang ? tokens.list : null;

  useLayoutEffect(() => {
    if (!selection.current) return;
    textarea.current?.setSelectionRange(selection.current.start, selection.current.end);
    selection.current = null;
  }, [code]);

  useEffect(() => {
    if (!fullscreen) return;
    const onEsc = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [fullscreen]);

  function unit(text: string): string {
    return indentUnit(text, lang);
  }

  function updateCursor(el: HTMLTextAreaElement) {
    const before = el.value.slice(0, el.selectionStart);
    const lines = before.split("\n");
    setCursor({ line: lines.length, col: lines[lines.length - 1]!.length + 1 });
  }

  function pushEdit(next: string, nextSelection?: { start: number; end: number }, message?: string) {
    if (next === code) return;
    setUndoStack((h) => [...h.slice(-49), code]);
    setRedoStack([]);
    if (nextSelection) selection.current = nextSelection;
    setCode(next);
    if (message) {
      setNotice(`${message} ${summary(analyze(next, lang))}`);
    } else {
      setNotice(null);
    }
  }

  function summary(left: Issue[]) {
    if (!left.length) return t("editor.nothingLeft");
    const auto = left.filter((i) => i.fixable).length;
    return auto ? t("editor.leftAuto", { count: left.length, auto }) : t("editor.leftManual", { count: left.length });
  }

  function onConvert() {
    const result = convert(code, lang);
    if (result.code === code) {
      setNotice(t("editor.noConvert"));
      return;
    }
    setBeforeConvert(code);
    pushEdit(result.code, undefined, t("editor.applied", { count: result.fixes }));
  }

  function onUndo() {
    const previous = undoStack[undoStack.length - 1];
    if (previous === undefined) return;
    setUndoStack((h) => h.slice(0, -1));
    setRedoStack((r) => [...r.slice(-49), code]);
    setCode(previous);
    setNotice(null);
  }

  function onRedo() {
    const next = redoStack[redoStack.length - 1];
    if (next === undefined) return;
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((h) => [...h.slice(-49), code]);
    setCode(next);
    setNotice(null);
  }

  function onLang(next: EditorLang) {
    if (next === lang) return;
    const drafts = loadDrafts();
    setLang(next);
    setCode(drafts[next] ?? exampleFor(next));
    setUndoStack([]);
    setRedoStack([]);
    setBeforeConvert(null);
    setShowDiff(false);
    setSeverityFilter(null);
    setNotice(null);
  }

  function onIgnoreIssue(issue: Issue) {
    const lineStart = code.lastIndexOf("\n", Math.max(0, issue.start - 1)) + 1;
    const lineText = code.slice(lineStart);
    const indent = /^[ \t]*/.exec(lineText)?.[0] ?? "";
    const comment = formatIgnoreComment(langDef.comment, issue.rule, indent);
    const next = code.slice(0, lineStart) + comment + code.slice(lineStart);
    pushEdit(next, undefined, t("editor.ignored"));
  }

  function jump(issue: Issue) {
    setShowDiff(false);
    requestAnimationFrame(() => {
      const el = textarea.current;
      if (!el) return;
      el.focus();
      el.setSelectionRange(issue.start, visibleEnd(deferred, issue));
      el.scrollTop = Math.max(0, (issue.line - 4) * LINE_HEIGHT);
      setCursor({ line: issue.line, col: issue.col });
    });
  }

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function shareLink() {
    const url = `${window.location.origin}${window.location.pathname}#lang=${lang}&code=${encodeUtf8Base64(code)}`;
    window.history.replaceState(null, "", `#lang=${lang}&code=${encodeUtf8Base64(code)}`);
    await navigator.clipboard.writeText(url);
    setShared(true);
    setTimeout(() => setShared(false), 1800);
  }

  function downloadCode() {
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `pureline.${langDef.ext}`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function openFile(file: File) {
    const text = await file.text();
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const detected = EXT_TO_LANG[ext];
    if (detected) setLang(detected);
    setBeforeConvert(null);
    setShowDiff(false);
    pushEdit(text, { start: 0, end: 0 }, t("editor.fileLoaded", { name: file.name }));
  }

  function onFileInput(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) void openFile(file);
    e.target.value = "";
  }

  function onDrop(e: DragEvent<HTMLElement>) {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) void openFile(file);
  }

  function toggleLineComments(el: HTMLTextAreaElement) {
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const lineStart = code.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
    const lineEndIdx = code.indexOf("\n", end);
    const lineEnd = lineEndIdx === -1 ? code.length : lineEndIdx;
    const block = code.slice(lineStart, lineEnd);
    const lines = block.split("\n");
    const [open, close] = commentPrefix(langDef.comment);
    const allCommented = lines.every((l) => {
      const trimmed = l.trim();
      return !trimmed || (trimmed.startsWith(open.trim()) && (!close || trimmed.endsWith(close.trim())));
    });
    const updated = lines
      .map((l) => {
        if (!l.trim()) return l;
        const indent = /^[ \t]*/.exec(l)?.[0] ?? "";
        const rest = l.slice(indent.length);
        if (allCommented) {
          let unwrapped = rest.startsWith(open) ? rest.slice(open.length) : rest.startsWith(open.trim()) ? rest.slice(open.trim().length) : rest;
          if (close && unwrapped.endsWith(close)) unwrapped = unwrapped.slice(0, -close.length);
          else if (close && unwrapped.endsWith(close.trim())) unwrapped = unwrapped.slice(0, -close.trim().length);
          return indent + unwrapped;
        }
        return `${indent}${open}${rest}${close}`;
      })
      .join("\n");
    const next = code.slice(0, lineStart) + updated + code.slice(lineEnd);
    pushEdit(next, { start: lineStart, end: lineStart + updated.length });
  }

  function moveLine(el: HTMLTextAreaElement, direction: -1 | 1) {
    const lines = code.split("\n");
    const before = code.slice(0, el.selectionStart);
    const idx = before.split("\n").length - 1;
    const target = idx + direction;
    if (target < 0 || target >= lines.length) return;
    const col = el.selectionStart - (code.lastIndexOf("\n", Math.max(0, el.selectionStart - 1)) + 1);
    const copy = [...lines];
    [copy[idx], copy[target]] = [copy[target]!, copy[idx]!];
    const next = copy.join("\n");
    let offset = 0;
    for (let i = 0; i < target; i++) offset += copy[i]!.length + 1;
    const caret = offset + Math.min(col, copy[target]!.length);
    pushEdit(next, { start: caret, end: caret });
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    const el = e.currentTarget;
    if (e.nativeEvent.isComposing) return;
    const mod = e.metaKey || e.ctrlKey;

    if (e.key === "Escape") {
      trapTab.current = false;
      return;
    }

    if (mod && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) onRedo();
      else onUndo();
      return;
    }

    if (mod && e.key.toLowerCase() === "y") {
      e.preventDefault();
      onRedo();
      return;
    }

    if (mod && e.key === "Enter") {
      e.preventDefault();
      onConvert();
      return;
    }

    if (mod && e.key === "/") {
      e.preventDefault();
      toggleLineComments(el);
      return;
    }

    if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
      e.preventDefault();
      moveLine(el, e.key === "ArrowUp" ? -1 : 1);
      return;
    }

    // Tab / Shift+Tab: single or multi-line indent & outdent.
    if (e.key === "Tab" && trapTab.current) {
      e.preventDefault();
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const u = unit(code);
      if (start === end && !e.shiftKey) {
        pushEdit(code.slice(0, start) + u + code.slice(end), { start: start + u.length, end: start + u.length });
        return;
      }
      const lineStart = code.lastIndexOf("\n", Math.max(0, start - 1)) + 1;
      const lineEndIdx = code.indexOf("\n", end);
      const lineEnd = lineEndIdx === -1 ? code.length : lineEndIdx;
      const lines = code.slice(lineStart, lineEnd).split("\n");
      const updated = lines
        .map((line) => {
          if (!e.shiftKey) return u + line;
          if (line.startsWith(u)) return line.slice(u.length);
          if (line.startsWith("\t")) return line.slice(1);
          return line.replace(/^ {1,4}/, "");
        })
        .join("\n");
      pushEdit(code.slice(0, lineStart) + updated + code.slice(lineEnd), { start: lineStart, end: lineStart + updated.length });
      return;
    }

    // Auto-closing pairs & wrap selection.
    if (!mod && !e.altKey && e.key in PAIRS) {
      const close = PAIRS[e.key]!;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const nextChar = code[end];
      if (start !== end) {
        e.preventDefault();
        const selected = code.slice(start, end);
        pushEdit(`${code.slice(0, start)}${e.key}${selected}${close}${code.slice(end)}`, { start: start + 1, end: end + 1 });
        return;
      }
      if ((e.key === '"' || e.key === "'") && nextChar === e.key) {
        e.preventDefault();
        el.setSelectionRange(start + 1, start + 1);
        return;
      }
      if (!nextChar || /[\s)\]}.,;:]/.test(nextChar)) {
        e.preventDefault();
        pushEdit(`${code.slice(0, start)}${e.key}${close}${code.slice(end)}`, { start: start + 1, end: start + 1 });
        return;
      }
    }

    // Skip over auto-closed delimiter.
    if (!mod && !e.altKey && (e.key === ")" || e.key === "]" || e.key === "}")) {
      const start = el.selectionStart;
      if (start === el.selectionEnd && code[start] === e.key) {
        e.preventDefault();
        el.setSelectionRange(start + 1, start + 1);
        return;
      }
    }

    // Smart Enter: auto-indent & split `{|}` cleanly.
    if (e.key === "Enter" && !e.shiftKey && !mod && !e.altKey) {
      e.preventDefault();
      const at = el.selectionStart;
      const end = el.selectionEnd;
      const lineStart = at > 0 ? code.lastIndexOf("\n", at - 1) + 1 : 0;
      const before = code.slice(lineStart, at);
      const indent = /^[ \t]*/.exec(before)![0];
      const u = unit(code);
      const prevChar = before.trimEnd().slice(-1);
      const nextChar = code[end];
      if ((prevChar === "{" && nextChar === "}") || (prevChar === "(" && nextChar === ")") || (prevChar === "[" && nextChar === "]")) {
        const insert = `\n${indent}${u}\n${indent}`;
        const caret = at + 1 + indent.length + u.length;
        pushEdit(code.slice(0, at) + insert + code.slice(end), { start: caret, end: caret });
        return;
      }
      const opens = /[{([]\s*$/.test(before);
      const insert = `\n${indent}${opens ? u : ""}`;
      pushEdit(code.slice(0, at) + insert + code.slice(end), { start: at + insert.length, end: at + insert.length });
    }
  }

  function syncScroll(e: { currentTarget: HTMLTextAreaElement }) {
    const { scrollTop, scrollLeft } = e.currentTarget;
    if (layer.current) {
      layer.current.scrollTop = scrollTop;
      layer.current.scrollLeft = scrollLeft;
    }
    if (gutter.current) {
      gutter.current.scrollTop = scrollTop;
    }
  }

  const counts = (["error", "warn", "info"] as const).map((s) => ({ s, n: issues.filter((i) => i.severity === s).length }));
  const severityLabel: Record<Severity, string> = { error: t("editor.errors"), warn: t("editor.warnings"), info: t("editor.info") };

  return (
    <div className={fullscreen ? "fixed inset-0 z-50 flex flex-col overflow-auto bg-bg p-4 sm:p-6" : "shell py-12"}>
      {!fullscreen && (
        <div className="max-w-2xl">
          <h1 className="display text-[2.25rem] leading-tight">{t("editor.title")}</h1>
          <p className="mt-4 leading-relaxed text-muted">{t("editor.intro")}</p>
        </div>
      )}

      <input ref={fileInput} type="file" onChange={onFileInput} className="hidden" aria-hidden />

      <div className={`${fullscreen ? "mt-0" : "mt-10"} flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between`}>
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="relative flex items-center">
            <span className="sr-only">{t("editor.language")}</span>
            <span className="pointer-events-none absolute left-3 flex items-center text-muted">
              <LanguageLogo slug={`languages/${lang}`} className="size-4" />
            </span>
            <select
              value={lang}
              onChange={(e) => onLang(e.target.value as EditorLang)}
              className="cursor-pointer appearance-none rounded-md border border-line bg-surface py-1.5 pl-9 pr-9 text-sm transition-colors hover:border-accent/50 focus:border-accent focus:outline-none"
            >
              <optgroup label={t("editor.primaryGroup")}>
                {PRIMARY_LANGS.map((l) => (
                  <option key={l.id} value={l.id}>{l.label}</option>
                ))}
              </optgroup>
              <optgroup label={t("editor.moreGroup")}>
                {MORE_LANGS.map((l) => (
                  <option key={l.id} value={l.id}>{l.label}</option>
                ))}
              </optgroup>
            </select>
            <Icon name="lucide:chevron-down" className="pointer-events-none absolute right-2.5 size-4 text-muted" />
          </label>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/5 px-3 py-1 text-xs text-accent">
            <span className="size-1.5 rounded-full bg-accent" />
            {t("editor.checkerOn")}
          </span>

          <Link
            to={docPath(`languages/${lang}`)}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted transition-colors hover:bg-raised hover:text-fg"
          >
            <Icon name="lucide:book-open" className="size-3.5" />
            {t("editor.docs", { language: langDef.label })}
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            className={button}
            onClick={() => {
              setBeforeConvert(null);
              setShowDiff(false);
              pushEdit(exampleFor(lang), { start: 0, end: 0 }, t("editor.loaded"));
            }}
            title={t("editor.exampleTitle")}
          >
            <Icon name="lucide:file-code" className="size-3.5" /> {t("editor.example")}
          </button>
          <button type="button" className={button} onClick={() => fileInput.current?.click()} title={t("editor.openFile")}>
            <Icon name="lucide:folder-open" className="size-3.5" /> <span className="hidden sm:inline">{t("editor.openFile")}</span>
          </button>
          <button type="button" className={button} onClick={downloadCode} disabled={!code} title={t("editor.download")}>
            <Icon name="lucide:download" className="size-3.5" />
          </button>
          <button type="button" className={button} onClick={copyCode} disabled={!code} title={t("editor.copy")}>
            <Icon name={copied ? "lucide:check" : "lucide:copy"} className="size-3.5" /> <span className="hidden sm:inline">{copied ? t("editor.copied") : t("editor.copy")}</span>
          </button>
          <button type="button" className={button} onClick={shareLink} disabled={!code} title={t("editor.share")}>
            <Icon name={shared ? "lucide:check" : "lucide:share-2"} className="size-3.5" /> <span className="hidden sm:inline">{shared ? t("editor.shared") : t("editor.share")}</span>
          </button>
          <button
            type="button"
            className={button}
            onClick={() => {
              setBeforeConvert(null);
              setShowDiff(false);
              pushEdit("", { start: 0, end: 0 }, t("editor.cleared"));
            }}
            disabled={!code}
            title={t("editor.clear")}
          >
            <Icon name="lucide:trash-2" className="size-3.5" />
          </button>
          <button type="button" className={button} onClick={onUndo} disabled={!undoStack.length} title={`${t("editor.undo")} (Ctrl+Z)`}>
            <Icon name="lucide:undo-2" className="size-3.5" />
          </button>
          <button type="button" className={button} onClick={onRedo} disabled={!redoStack.length} title={`${t("editor.redo")} (Ctrl+Shift+Z)`}>
            <Icon name="lucide:redo-2" className="size-3.5" />
          </button>
          {beforeConvert !== null && (
            <button
              type="button"
              className={`${button} ${showDiff ? "border-accent/50 bg-accent/10 text-accent" : ""}`}
              onClick={() => setShowDiff((d) => !d)}
            >
              <Icon name="lucide:git-compare" className="size-3.5" /> {showDiff ? t("editor.code") : t("editor.diff")}
            </button>
          )}
          <button
            type="button"
            className={`${button} ${showShortcuts ? "border-accent/50 text-accent" : ""}`}
            onClick={() => setShowShortcuts((s) => !s)}
            title={t("editor.shortcuts")}
          >
            <Icon name="lucide:keyboard" className="size-3.5" />
          </button>
          <button
            type="button"
            className={button}
            onClick={() => setFullscreen((f) => !f)}
            title={fullscreen ? t("editor.exitFullscreen") : t("editor.fullscreen")}
          >
            <Icon name={fullscreen ? "lucide:minimize-2" : "lucide:maximize-2"} className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={onConvert}
            disabled={!code.trim() || !fixable}
            title="Ctrl+Enter"
            className="brand-gradient-animated btn-smooth inline-flex cursor-pointer items-center gap-2 rounded-md px-3.5 py-1.5 text-sm font-medium text-white shadow-[0_10px_30px_-12px_rgb(139_61_255/0.7)] hover:shadow-[0_14px_32px_-10px_rgb(34_211_238/0.5)] disabled:pointer-events-none disabled:opacity-40"
          >
            <Icon name="lucide:wand-sparkles" className="size-4" /> {t("editor.convert")}
            {fixable > 0 && <span className="rounded-full bg-black/25 px-1.5 text-xs tabular-nums">{fixable}</span>}
          </button>
        </div>
      </div>

      {showShortcuts && (
        <div className="island mt-4 grid gap-x-8 gap-y-2 px-5 py-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Tab / Shift+Tab", t("editor.sc.indent")],
            ["Ctrl + /", t("editor.sc.comment")],
            ["Alt + ↑ / ↓", t("editor.sc.moveLine")],
            ["Ctrl + Z / Shift+Z", t("editor.sc.undoRedo")],
            ["Ctrl + Enter", t("editor.sc.convert")],
            ["Esc → Tab", t("editor.sc.escape")],
          ].map(([keys, desc]) => (
            <div key={keys} className="flex items-center justify-between gap-3 py-1">
              <span className="text-muted">{desc}</span>
              <kbd className="rounded border border-line bg-raised px-1.5 py-0.5 font-mono text-[11px] text-fg">{keys}</kbd>
            </div>
          ))}
        </div>
      )}

      <div className={`mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_24rem] ${fullscreen ? "min-h-0 flex-1" : ""}`}>
        <section
          aria-label={t("editor.title")}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={`island relative flex flex-col overflow-hidden transition-colors ${fullscreen ? "min-h-0 flex-1" : "min-h-[36rem]"} ${dragging ? "border-accent ring-2 ring-accent/30" : ""}`}
        >
          {dragging && (
            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-bg/85 backdrop-blur-sm">
              <Icon name="lucide:upload" className="size-8 text-accent" />
              <p className="display text-base text-fg">{t("editor.dropHint")}</p>
            </div>
          )}

          <div className="flex items-center justify-between border-b border-line/80 px-5 py-2.5 text-xs text-muted">
            <span className="flex items-center gap-2 font-mono text-fg">
              <LanguageLogo slug={`languages/${lang}`} className="size-3.5 text-muted" />
              {showDiff ? t("editor.diffTitle") : `pureline.${langDef.ext}`}
            </span>
            <div className="flex items-center gap-4 tabular-nums">
              {specVersion && (
                <a
                  href={`${import.meta.env.BASE_URL}pureline-${specVersion}-${lang}.md`}
                  download={`pureline-${specVersion}-${lang}.md`}
                  className="hidden items-center gap-1 text-muted transition-colors hover:text-accent sm:inline-flex"
                >
                  <Icon name="lucide:file-down" className="size-3.5" />
                  pureline-{specVersion}-{lang}.md
                </a>
              )}
              <span>{t("editor.lines", { count: lineCount })}</span>
            </div>
          </div>

          {showDiff ? (
            <div className={`min-h-0 flex-1 overflow-auto p-4 ${MONO}`}>
              {diff.length === 0 ? (
                <p className="p-4 text-center font-sans text-sm text-muted">{t("editor.diffNoChanges")}</p>
              ) : (
                diff.map((entry, idx) => (
                  <div
                    key={idx}
                    className={`whitespace-pre px-2 ${entry.type === "add" ? "bg-emerald-500/12 text-emerald-300" : entry.type === "del" ? "bg-warn/12 text-warn/90 line-through decoration-warn/50" : "text-muted"}`}
                  >
                    <span className="mr-3 inline-block w-3 select-none opacity-70">{entry.type === "add" ? "+" : entry.type === "del" ? "-" : " "}</span>
                    {entry.text || " "}
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="relative flex min-h-0 flex-1">
              <div ref={gutter} aria-hidden className={`w-12 shrink-0 select-none overflow-hidden border-r border-line/80 py-4 pb-9 text-right text-muted ${MONO}`}>
                {Array.from({ length: lineCount }, (_, i) => {
                  const lineNum = i + 1;
                  const severity = linesWithIssues.get(lineNum);
                  const isActive = lineNum === cursor.line;
                  return (
                    <div
                      key={i}
                      className={`pr-3 ${isActive ? "bg-raised/70 text-fg" : ""} ${severity ? `${TONE[severity].text} font-medium` : ""}`}
                    >
                      {lineNum}
                    </div>
                  );
                })}
              </div>

              <div className="relative min-w-0 flex-1">
                <pre ref={layer} aria-hidden className={`pointer-events-none absolute inset-0 m-0 overflow-hidden whitespace-pre p-4 pb-9 text-fg ${MONO}`}>
                  {paint(deferred, activeTokens, issues)}
                  {"\n"}
                </pre>
                <textarea
                  ref={textarea}
                  value={code}
                  onChange={(e) => {
                    pushEdit(e.target.value);
                    updateCursor(e.target);
                  }}
                  onClick={(e) => updateCursor(e.currentTarget)}
                  onKeyUp={(e) => updateCursor(e.currentTarget)}
                  onScroll={syncScroll}
                  onKeyDown={onKeyDown}
                  onBlur={() => (trapTab.current = true)}
                  wrap="off"
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  aria-label={t("editor.ariaCode", { language: langDef.label })}
                  placeholder={t("editor.placeholder")}
                  className={`absolute inset-0 size-full resize-none overflow-auto whitespace-pre bg-transparent p-4 text-transparent caret-accent outline-none placeholder:text-muted ${MONO}`}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line/80 bg-raised/25 px-5 py-2 text-xs text-muted">
            <span aria-live="polite" className="truncate">{notice ?? t("editor.hint")}</span>
            <div className="flex items-center gap-4 font-mono tabular-nums">
              <span>{t("editor.cursor", { line: cursor.line, col: cursor.col })}</span>
              <span className="hidden sm:inline">{t("editor.chars", { count: code.length })}</span>
            </div>
          </div>
        </section>

        <aside aria-label={t("editor.issues")} className={`island flex flex-col overflow-hidden ${fullscreen ? "min-h-0" : "min-h-[36rem]"}`}>
          <div className="border-b border-line/80 px-5 py-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="display text-[15px]">{t("editor.issues")}</h2>
              <span className={`font-mono text-xs tabular-nums ${issues.length === 0 ? "text-accent" : "text-muted"}`}>
                {issues.length === 0 ? t("editor.scoreClean") : t("editor.scoreIssues", { score })}
              </span>
            </div>

            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-raised">
              <div
                className={`h-full rounded-full transition-all duration-300 ${score === 100 ? "bg-accent" : score >= 60 ? "bg-gradient-to-r from-violet to-accent" : "bg-warn"}`}
                style={{ width: `${score}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {counts.map(({ s, n }) => {
                const active = severityFilter === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeverityFilter(active ? null : s)}
                    className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-xs tabular-nums transition-all ${active ? TONE[s].activeChip : TONE[s].chip} ${n || active ? "" : "opacity-40"}`}
                  >
                    {n} {severityLabel[s]}
                  </button>
                );
              })}
              {fixable > 0 && (
                <button
                  type="button"
                  onClick={() => setFixableOnly((f) => !f)}
                  className={`ml-auto cursor-pointer rounded-full border px-2.5 py-0.5 text-xs transition-colors ${fixableOnly ? "border-accent bg-accent/15 text-accent" : "border-line text-muted hover:text-fg"}`}
                >
                  {t("editor.fixableOnly")}
                </button>
              )}
            </div>
          </div>

          {filteredIssues.length > 0 ? (
            <ul className="min-h-0 flex-1 overflow-y-auto">
              {filteredIssues.map((issue) => (
                <IssueRow
                  key={`${issue.rule}-${issue.start}`}
                  issue={issue}
                  stale={stale}
                  t={t}
                  onJump={() => jump(issue)}
                  onFix={() => pushEdit(applyEdits(code, issue.edits!), undefined, t("editor.fixedOne"))}
                  onIgnore={() => onIgnoreIssue(issue)}
                />
              ))}
            </ul>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center text-sm text-muted">
              <Icon name={code.trim() ? "lucide:circle-check" : "lucide:pencil"} className={`size-8 ${code.trim() ? "text-accent" : ""}`} />
              {code.trim() ? t("editor.nothingToFlag") : t("editor.writePrompt")}
            </div>
          )}
        </aside>
      </div>

      {!fullscreen && <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted">{t("editor.footnote")}</p>}
    </div>
  );
}
