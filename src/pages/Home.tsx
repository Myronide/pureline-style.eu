import { type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Code as Highlighted } from "../components/Code";
import { Icon } from "../components/Icon";
import { LanguageLogo } from "../components/LanguageLogo";
import { Reveal, trackSpotlight } from "../components/Reveal";
import { docPath, INDEX_SLUG, otherLanguageDocs, primaryLanguageDocs, repoUrl, ruleCount, rules, shortTitle, specVersion } from "../content";
import { useI18n } from "../i18n/context";

const principles = [
  { title: "home.p1.title", text: "home.p1.text", bar: "bg-violet" },
  { title: "home.p2.title", text: "home.p2.text", bar: "bg-blue" },
  { title: "home.p3.title", text: "home.p3.text", bar: "bg-accent" },
  { title: "home.p4.title", text: "home.p4.text", bar: "bg-violet" },
  { title: "home.p5.title", text: "home.p5.text", bar: "bg-blue" },
  { title: "home.p6.title", text: "home.p6.text", bar: "bg-accent" },
] as const;

const noisy = `Receipt charge(User user, BigDecimal amount) {
    if (user != null) {
        if (user.active()) {
            if (amount.signum() > 0) {
                return pay(user, amount);
            } else {
                throw new IllegalArgumentException("invalid amount");
            }
        }
    }
    return null;
}`;

const pure = `Receipt charge(User user, BigDecimal amount) {
    if (user == null || !user.active()) {
        throw new InactiveUserException();
    }

    if (amount.signum() <= 0) {
        throw new InvalidAmountException(amount);
    }

    return pay(user, amount);
}`;

const profileMeta: Record<
  string,
  {
    ext: string;
    descKey: "home.profile.java" | "home.profile.rust" | "home.profile.typescript" | "home.profile.emerald" | "home.profile.novus";
    tags: string[];
    snippet?: { lang: string; code: string };
    bar: string;
    pad: string;
    title: string;
    logo: string;
    desc: string;
  }
> = {
  "languages/java": {
    ext: ".java",
    descKey: "home.profile.java",
    tags: ["Records", "I-prefixed Interfaces", "Modern Java", "Explicit Null Handling", "Virtual Threads"],
    snippet: {
      lang: "java",
      code: `public interface IOrderStore {
    Receipt save(Order order);
}

public record Order(UUID id, BigDecimal total) {
}

public Receipt submit(IOrderStore store, Order order) {
    if (order == null || order.total().signum() <= 0) {
        throw new InvalidOrderException();
    }

    return store.save(order);
}`,
    },
    bar: "bg-gradient-to-r from-amber-400 via-orange-500 to-transparent",
    pad: "p-6 sm:p-7",
    title: "text-2xl sm:text-3xl",
    logo: "size-7",
    desc: "text-base max-w-md",
  },
  "languages/rust": {
    ext: ".rs",
    descKey: "home.profile.rust",
    tags: ["Result / Option / ?", "Ownership", "let ... else", "rustfmt", "RAII"],
    snippet: {
      lang: "rust",
      code: `pub fn load(path: &Path) -> Result<Config, Error> {
    let raw = fs::read_to_string(path)?;
    let Some(cfg) = parse(&raw) else {
        return Err(Error::Empty);
    };
    Ok(cfg)
}`,
    },
    bar: "bg-gradient-to-r from-orange-500 via-rose-500/80 to-transparent",
    pad: "p-5 sm:p-6",
    title: "text-xl",
    logo: "size-6",
    desc: "text-sm",
  },
  "languages/typescript": {
    ext: ".ts",
    descKey: "home.profile.typescript",
    tags: ["Strong Typing", "Inference", "unknown > any", "Unions & Interfaces"],
    bar: "bg-gradient-to-r from-sky-400 via-blue-500 to-transparent",
    pad: "p-5",
    title: "text-lg",
    logo: "size-5",
    desc: "text-sm",
  },
  "languages/emerald": {
    ext: ".ems",
    descKey: "home.profile.emerald",
    tags: ["namespace / use ::", "Data Classes", "AST Macros", "Flow Lifecycle"],
    bar: "bg-gradient-to-r from-emerald-400 via-teal-500 to-transparent",
    pad: "p-5",
    title: "text-base",
    logo: "size-5",
    desc: "text-sm",
  },
  "languages/novus": {
    ext: ".nv",
    descKey: "home.profile.novus",
    tags: ["final / var", "construct()", "Packages", ".nvh Components"],
    bar: "bg-gradient-to-r from-violet via-accent/80 to-transparent",
    pad: "p-4 sm:p-5",
    title: "text-[15px]",
    logo: "size-4",
    desc: "text-xs",
  },
};

const flow = ["home.flow.input", "home.flow.validation", "home.flow.transformation", "home.flow.execution", "home.flow.result"] as const;

/** A thin brand line above a section title. It marks the start of a section without being a label. */
function Rule() {
  return <div className="brand-gradient rule-line mb-5 h-px w-16 rounded-full" aria-hidden />;
}

function Compare({ label, tone, code }: { label: string; tone: "bad" | "good"; code: string }) {
  const good = tone === "good";
  return (
    <figure className={`min-w-0 ${good ? "" : "md:border-r md:border-line md:pr-8"}`}>
      <figcaption className={`mb-3 flex items-center gap-2 text-sm font-medium ${good ? "text-accent" : "text-muted"}`}>
        <Icon name={good ? "lucide:check" : "lucide:minus"} className="size-4" />
        {label}
      </figcaption>
      <Highlighted code={code} lang="java" />
    </figure>
  );
}

export function Home() {
  const { t } = useI18n();
  const coreRuleCount = rules.filter((r) => r.id.startsWith("PL-CORE-")).length;
  const bySlug = new Map(primaryLanguageDocs.map((d) => [d.slug, d]));
  const javaDoc = bySlug.get("languages/java");
  const rustDoc = bySlug.get("languages/rust");
  const tsDoc = bySlug.get("languages/typescript");
  const emeraldDoc = bySlug.get("languages/emerald");
  const novusDoc = bySlug.get("languages/novus");

  const renderCard = (d: (typeof primaryLanguageDocs)[number], extraClass = "") => {
    const isMain = d.slug === "languages/java";
    const meta = profileMeta[d.slug];
    return (
      <div key={d.slug} onMouseMove={trackSpotlight} className={`spotlight-card relative min-w-0 bg-surface ${extraClass}`}>
        <span aria-hidden className={`absolute inset-x-0 top-0 ${isMain ? "h-0.5" : "h-px"} ${meta?.bar ?? "brand-gradient"}`} />
        <Link to={docPath(d.slug)} className={`group relative flex h-full flex-col justify-between gap-4 transition-colors duration-200 hover:bg-raised/80 ${meta?.pad ?? "p-5"}`}>
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5">
                <LanguageLogo slug={d.slug} className={`shrink-0 text-fg/90 transition-all duration-200 group-hover:scale-110 group-hover:text-white ${meta?.logo ?? "size-5"}`} />
                <span className={`display transition-colors duration-200 group-hover:text-white ${meta?.title ?? "text-lg"}`}>{shortTitle(d)}</span>
                {isMain && (
                  <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                    {t("home.primaryLanguage")}
                  </span>
                )}
              </span>
              {meta?.ext && <span className="font-mono text-xs text-muted">{meta.ext}</span>}
            </div>
            {meta && (
              <>
                <p className={`mt-2 text-muted ${meta.desc}`}>{t(meta.descKey)}</p>
                <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-muted">
                  {meta.tags.map((tag) => (
                    <span key={tag} className="rounded-md border border-line/80 bg-raised/60 px-2 py-0.5">
                      {tag}
                    </span>
                  ))}
                </div>
                {meta.snippet && (
                  <div className="mini-code mt-4">
                    <Highlighted code={meta.snippet.code} lang={meta.snippet.lang} />
                  </div>
                )}
              </>
            )}
          </div>
          <div className="flex items-center justify-between border-t border-line/60 pt-3 font-mono text-xs text-muted">
            <span>{t("home.rules", { count: ruleCount(d) })}</span>
            <Icon name="lucide:arrow-right" className="size-4 text-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent" />
          </div>
        </Link>
      </div>
    );
  };
  return (
    <>
      <section className="shell relative isolate grid items-center gap-16 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1fr_1.05fr] lg:pt-20">
        <div aria-hidden className="animate-glow-float pointer-events-none absolute left-1/2 top-0 -z-10 h-[34rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(139_61_255/0.22),rgb(59_107_255/0.10),transparent)] blur-2xl" />

        <div>
          <p className="animate-fade-up mb-6 flex items-center gap-3 text-sm text-muted" style={{ "--delay": "40ms" } as CSSProperties}>
            <span className="brand-gradient h-px w-8 rounded-full" aria-hidden />
            {t("home.meta", { version: specVersion })}
          </p>
          <h1 className="animate-fade-up display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.02]" style={{ "--delay": "110ms" } as CSSProperties}>
            {t("home.title")}
          </h1>
          <p className="animate-fade-up mt-8 max-w-xl text-lg leading-relaxed text-muted" style={{ "--delay": "180ms" } as CSSProperties}>
            {t("home.lead")}
          </p>
          <div className="animate-fade-up mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--delay": "250ms" } as CSSProperties}>
            <Link to={docPath(INDEX_SLUG)} className="brand-gradient-animated btn-smooth group inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgb(139_61_255/0.6)] hover:shadow-[0_14px_34px_-8px_rgb(34_211_238/0.45)]">
              {t("home.readGuide")} <Icon name="lucide:arrow-right" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link to="/editor" className="text-sm text-fg underline underline-offset-[6px] decoration-line transition-colors duration-200 hover:decoration-accent">
              {t("home.tryEditor")}
            </Link>
            <a href={repoUrl} target="_blank" rel="noreferrer" className="text-sm text-muted underline underline-offset-[6px] decoration-line transition-colors duration-200 hover:text-fg hover:decoration-accent">
              {t("home.sourceGithub")}
            </a>
          </div>
        </div>

        <div className="animate-fade-up relative lg:translate-y-6" style={{ "--delay": "200ms" } as CSSProperties}>
          <div aria-hidden className="brand-gradient animate-aura-pulse absolute -inset-6 -z-10 rounded-[2rem] opacity-20 blur-3xl" />
          <div className="island island-interactive overflow-hidden">
            <div className="flex items-center justify-between border-b border-line/80 px-5 py-3 text-xs text-muted">
              <span className="font-medium text-fg">Payments.java</span>
              <span className="text-accent">Pureline</span>
            </div>
            <Highlighted code={pure} lang="java" />
          </div>
        </div>
      </section>

      <Reveal as="section" className="shell pb-24">
        <Rule />
        <div className="mb-10 max-w-xl">
          <h2 className="display text-3xl">{t("home.sameTitle")}</h2>
          <p className="mt-3 text-muted">{t("home.sameText")}</p>
        </div>
        <div className="island island-interactive grid gap-10 p-6 sm:p-8 md:grid-cols-2 md:gap-8">
          <Compare label={t("home.noisy")} tone="bad" code={noisy} />
          <Compare label={t("home.pureline")} tone="good" code={pure} />
        </div>
      </Reveal>

      <Reveal as="section" className="shell pb-24">
        <Rule />
        <h2 className="display mb-8 text-3xl">{t("home.flowTitle")}</h2>
        <ol className="island island-interactive flex flex-wrap items-center gap-x-3 gap-y-4 p-6 sm:p-8">
          {flow.map((step, i) => (
            <li key={step} className="group flex items-center gap-3">
              <span className="display rounded-lg px-2 py-1 text-lg transition-colors duration-200 hover:bg-raised hover:text-accent">{t(step)}</span>
              {i < flow.length - 1 && <Icon name="lucide:arrow-right" className="size-4 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent" />}
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" className="shell pb-24">
        <Rule />
        <h2 className="display mb-8 text-3xl">{t("home.principlesTitle")}</h2>
        <dl className="island grid gap-x-12 gap-y-10 p-8 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="group transition-transform duration-300 hover:-translate-y-0.5">
              <span className={`mb-4 block h-1 w-10 rounded-full transition-all duration-300 group-hover:w-16 ${p.bar}`} aria-hidden />
              <dt className="display text-xl transition-colors duration-200 group-hover:text-white">{t(p.title)}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted">{t(p.text)}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal as="section" className="shell pb-24">
        <Rule />
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="display text-3xl">{t("home.profilesTitle")}</h2>
            <p className="mt-3 text-muted">{t("home.profilesText")}</p>
          </div>
          <Link to={docPath("languages/README")} className="text-sm text-muted transition-colors duration-200 hover:text-fg">{t("home.allProfiles")}</Link>
        </div>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-[7fr_5fr]">
          <div className="flex min-w-0 flex-col gap-px bg-line">
            {javaDoc && renderCard(javaDoc, "flex-1")}
            <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
              {emeraldDoc && renderCard(emeraldDoc)}
              {novusDoc && renderCard(novusDoc)}
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-px bg-line">
            {rustDoc && renderCard(rustDoc)}
            {tsDoc && renderCard(tsDoc)}
            <div onMouseMove={trackSpotlight} className="spotlight-card relative min-w-0 flex-1 bg-surface">
              <span aria-hidden className="brand-gradient-animated absolute inset-x-0 top-0 h-px" />
              <Link to={docPath("core/principles")} className="group relative flex h-full flex-col justify-between gap-4 p-5 transition-colors duration-200 hover:bg-raised/80">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2.5">
                      <Icon name="lucide:layers" className="size-5 shrink-0 text-accent transition-transform duration-200 group-hover:scale-110" />
                      <span className="display text-base transition-colors duration-200 group-hover:text-white">Pureline Core</span>
                    </span>
                    <span className="font-mono text-xs text-muted">PL-CORE</span>
                  </div>
                  <p className="mt-2 text-sm text-muted">{t("home.profile.core", { count: coreRuleCount })}</p>
                </div>
                <div className="flex items-center justify-between border-t border-line/60 pt-3 font-mono text-xs text-muted">
                  <span>{t("home.coreApplies")}</span>
                  <Icon name="lucide:arrow-right" className="size-4 text-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent" />
                </div>
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-5 text-sm text-muted">
          <Link to={docPath("languages/README")} className="group inline-flex items-center gap-2 transition-colors duration-200 hover:text-fg">
            <span className="underline decoration-line underline-offset-4 transition-colors duration-200 group-hover:decoration-accent">
              {t("home.moreProfilesLink", { count: otherLanguageDocs.length })}
            </span>
            <Icon name="lucide:arrow-right" className="size-4 text-muted transition-all duration-200 group-hover:translate-x-1 group-hover:text-accent" />
          </Link>
        </p>
      </Reveal>

      <Reveal as="section" className="shell pb-28">
        <div className="brand-gradient-animated rounded-[1.35rem] p-px shadow-[0_24px_60px_-24px_rgb(139_61_255/0.35)]">
          <div onMouseMove={trackSpotlight} className="spotlight-card flex flex-col gap-6 rounded-[1.3rem] bg-surface px-8 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative">
              <h2 className="display text-2xl">{t("home.ctaTitle")}</h2>
              <p className="mt-2 max-w-lg text-muted">{t("home.ctaText")}</p>
            </div>
            <Link to={docPath(INDEX_SLUG)} className="btn-smooth group relative inline-flex shrink-0 items-center gap-2 rounded-md bg-fg px-5 py-2.5 text-sm font-medium text-bg hover:shadow-[0_10px_28px_-10px_rgb(232_232_242/0.45)]">
              {t("home.ctaButton")} <Icon name="lucide:arrow-right" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </Reveal>
    </>
  );
}
