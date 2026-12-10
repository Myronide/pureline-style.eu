import { useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "react-router-dom";
import { repoUrl, resolveLink, slugify } from "../content";
import { useI18n } from "../i18n/context";
import { Code } from "./Code";
import { Icon } from "./Icon";

function text(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(text).join("");
  }
  if (node && typeof node === "object" && "props" in node) {
    return text((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="code-block not-prose my-6 overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-line/90">
      <div className="flex items-center justify-between border-b border-line/80 bg-raised/35 px-4 py-2 text-xs text-muted">
        <span className="font-mono uppercase tracking-wider">{lang || "text"}</span>
        <button
          type="button"
          onClick={copy}
          className={`flex cursor-pointer items-center gap-1.5 rounded-md px-2 py-0.5 transition-colors ${copied ? "text-accent" : "hover:bg-raised hover:text-fg"}`}
        >
          <Icon name={copied ? "lucide:check" : "lucide:copy"} className="size-3.5" />
          {copied ? t("code.copied") : t("code.copy")}
        </button>
      </div>
      <Code code={code} lang={lang} />
    </div>
  );
}

type MdNode = { type: string; value?: string; children?: MdNode[]; data?: Record<string, unknown> };

/** "## Titel {#english-title}" keeps the English anchor on translated pages, so links and the rule index still resolve. */
function remarkHeadingIds() {
  return (tree: MdNode) => {
    const walk = (node: MdNode) => {
      const last = node.type === "heading" ? node.children?.[node.children.length - 1] : undefined;
      const match = last?.type === "text" && last.value ? /\s*\{#([^}\s]+)\}\s*$/.exec(last.value) : null;
      if (last && match) {
        last.value = last.value!.slice(0, match.index);
        node.data = { ...node.data, hProperties: { id: match[1] } };
      }
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}

export function Markdown({ slug, children }: { slug: string; children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkHeadingIds]}
      components={{
        h2: ({ children, id }) => <h2 id={id ?? slugify(text(children))}>{children}</h2>,
        h3: ({ children, id: explicitId }) => {
          const title = text(children);
          const id = explicitId ?? slugify(title);
          const rule = /^(PL-[A-Z0-9-]+)\s+—\s+(.+)$/.exec(title);
          if (!rule) {
            return <h3 id={id}>{children}</h3>;
          }
          return (
            <h3 id={id} className="group flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <a
                href={`#${id}`}
                className="rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-xs font-medium text-accent no-underline transition-colors hover:border-accent/60 hover:bg-accent/15 hover:no-underline"
              >
                {rule[1]}
              </a>
              <span>{rule[2]}</span>
            </h3>
          );
        },
        h4: ({ children, id }) => <h4 id={id ?? slugify(text(children))}>{children}</h4>,
        pre: ({ children }) => {
          const child = children as { props?: { className?: string; children?: ReactNode } };
          const lang = /language-(\S+)/.exec(child.props?.className ?? "")?.[1] ?? "";
          return <CodeBlock lang={lang} code={text(child.props?.children).replace(/\n$/, "")} />;
        },
        a: ({ href = "", children }) => {
          if (/^https?:/.test(href)) {
            return <a href={href} target="_blank" rel="noreferrer">{children}</a>;
          }
          if (href.startsWith("#")) {
            return <a href={href}>{children}</a>;
          }
          const to = resolveLink(slug, href);
          if (to) {
            return <Link to={to}>{children}</Link>;
          }
          const file = href.replace(/^(\.\.\/)+/, "");
          return <a href={`${repoUrl}/blob/HEAD/${file}`} target="_blank" rel="noreferrer">{children}</a>;
        },
        table: ({ children }) => <div className="overflow-x-auto"><table>{children}</table></div>,
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
