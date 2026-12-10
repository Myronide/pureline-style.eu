import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { repoUrl, specVersion, syncedAt } from "../content";
import { useI18n } from "../i18n/context";
import { Authors } from "./Authors";
import { Icon } from "./Icon";

const navLink = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm transition-all duration-200 ${isActive ? "bg-raised text-fg shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06)]" : "text-muted hover:bg-raised/60 hover:text-fg"}`;

const footerLinks = [
  { to: "/docs", label: "nav.guide" },
  { to: "/rules", label: "nav.rules" },
  { to: "/docs/languages/README", label: "nav.languages" },
  { to: "/editor", label: "nav.editor" },
] as const;

function LanguageSwitcher() {
  const { locale, switching, setLocale, t } = useI18n();
  const isEn = locale === "en";
  return (
    <button
      type="button"
      aria-label={`${t("nav.language")}: ${isEn ? "English" : "Deutsch"}`}
      title={isEn ? "Zu Deutsch wechseln" : "Switch to English"}
      onClick={() => setLocale(isEn ? "de" : "en")}
      className="btn-smooth group inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm text-muted transition-colors hover:bg-raised/60 hover:text-fg"
    >
      <Icon
        name="lucide:languages"
        className={`size-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-accent ${switching ? "scale-90 rotate-12 text-accent" : "scale-100 rotate-0"}`}
      />
      <span key={locale} className="lang-label-swap w-5 text-left font-mono text-xs uppercase tracking-wide">
        {locale}
      </span>
    </button>
  );
}

export function Layout() {
  const { pathname, hash } = useLocation();
  const { locale, switching, switchTick, t } = useI18n();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [pathname, hash]);

  useEffect(() => {
    if (pathname === "/") document.title = "Pureline Style";
    else if (pathname === "/rules") document.title = `${t("rules.title")} · Pureline Style`;
    else if (pathname === "/editor") document.title = `${t("editor.title")} · Pureline Style`;
  }, [pathname, t]);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 12);
      setShowTop(y > 500);
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <div
        aria-hidden
        className="brand-gradient pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg">{t("skip")}</a>
      <header className="sticky top-0 z-30 pt-4">
        <div className="mx-auto w-full max-w-[96rem] px-4">
          <div className={`island relative overflow-hidden backdrop-blur-xl transition-all duration-300 ${scrolled ? "border-line bg-surface/95 shadow-[0_22px_50px_-20px_rgb(0_0_0/0.92)]" : ""}`}>
            {switchTick > 0 && (
              <div
                key={switchTick}
                aria-hidden
                className="brand-gradient lang-sweep-bar pointer-events-none absolute inset-x-0 top-0 h-[2px]"
              />
            )}
            <div className="grid h-14 grid-cols-[1fr_auto] items-center gap-4 pl-5 pr-3 md:grid-cols-[1fr_auto_1fr] md:pl-6">
              <Link to="/" className="group flex items-center justify-self-start text-[17px] font-semibold tracking-tight">
                <span className="display text-lg">Pure<span className="brand-gradient inline-block bg-no-repeat bg-[length:100%_2px] bg-bottom pb-0.5 transition-all duration-300 group-hover:bg-[length:100%_3px]">line</span></span>
              </Link>
              <nav className="hidden items-center gap-0.5 md:flex">
                <NavLink to="/docs" end={false} className={navLink}>{t("nav.guide")}</NavLink>
                <NavLink to="/rules" className={navLink}>{t("nav.rules")}</NavLink>
                <NavLink to="/docs/languages/README" className={navLink}>{t("nav.languages")}</NavLink>
                <NavLink to="/editor" className={navLink}>{t("nav.editor")}</NavLink>
              </nav>
              <div className="flex items-center gap-2 justify-self-end">
                <a href={repoUrl} target="_blank" rel="noreferrer" aria-label={t("nav.github")} className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-muted transition-all duration-200 hover:bg-raised/60 hover:text-fg lg:px-3">
                  <Icon name="simple-icons:github" className="size-4" /> <span className="hidden lg:inline">{t("nav.github")}</span>
                </a>
                <LanguageSwitcher />
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-expanded={menuOpen}
                  aria-label="Menu"
                  className="flex size-8 cursor-pointer items-center justify-center rounded-lg border border-line bg-bg/70 text-muted transition-colors hover:text-fg md:hidden"
                >
                  <Icon name={menuOpen ? "lucide:x" : "lucide:menu"} className="size-4" />
                </button>
              </div>
            </div>
            {menuOpen && (
              <nav className="flex flex-col gap-1 border-t border-line/70 px-3 py-3 md:hidden">
                <NavLink to="/docs" end={false} className={navLink}>{t("nav.guide")}</NavLink>
                <NavLink to="/rules" className={navLink}>{t("nav.rules")}</NavLink>
                <NavLink to="/docs/languages/README" className={navLink}>{t("nav.languages")}</NavLink>
                <NavLink to="/editor" className={navLink}>{t("nav.editor")}</NavLink>
              </nav>
            )}
          </div>
        </div>
      </header>
      <main id="main" className={`lang-stage flex-1 ${switching ? "lang-stage-switching" : ""}`}>
        <div key={pathname} className="page-enter">
          <Outlet />
        </div>
      </main>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`btn-smooth fixed bottom-6 right-6 z-40 flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-surface/90 text-muted shadow-lg backdrop-blur-md hover:border-accent/60 hover:text-fg ${showTop ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      >
        <Icon name="lucide:arrow-up" className="size-4" />
      </button>
      <footer className="pb-6">
        <div className="mx-auto w-full max-w-[96rem] px-4">
          <div className="island grid gap-10 px-8 py-10 text-sm text-muted md:grid-cols-[1.6fr_1fr]">
            <div className="space-y-4">
              <p className="display text-lg text-fg">{t("footer.tagline")}</p>
              <Authors />
            </div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3 self-start">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition-colors hover:text-fg">{t(link.label)}</Link>
                </li>
              ))}
              <li>
                <a href={repoUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">{t("nav.github")}</a>
              </li>
            </ul>
          </div>
          <p className="px-2 pt-5 text-xs leading-relaxed text-muted">
            {t("footer.version", { version: specVersion })}{" "}
            <a href={repoUrl} className="underline underline-offset-4 decoration-line hover:text-fg">Myronide/pureline-style</a>{" "}
            {t("footer.on")} {new Date(syncedAt).toLocaleString(locale)}.
          </p>
        </div>
      </footer>
    </div>
  );
}
