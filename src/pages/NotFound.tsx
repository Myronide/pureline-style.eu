import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { useI18n } from "../i18n/context";

export function NotFound() {
  const { t } = useI18n();
  return (
    <div className="relative isolate mx-auto max-w-xl px-5 py-28 text-center">
      <div aria-hidden className="animate-glow-float pointer-events-none absolute left-1/2 top-10 -z-10 h-64 w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(139_61_255/0.22),rgb(34_211_238/0.08),transparent)] blur-2xl" />
      <p className="brand-gradient display inline-block bg-clip-text font-mono text-6xl text-transparent">{t("notFound.code")}</p>
      <h1 className="display mt-4 text-3xl">{t("notFound.title")}</h1>
      <p className="mt-3 text-muted">{t("notFound.text")}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link to="/" className="brand-gradient-animated btn-smooth inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_30px_-10px_rgb(139_61_255/0.6)]">
          <Icon name="lucide:arrow-left" className="size-4" />
          {t("notFound.back")}
        </Link>
        <Link to="/docs" className="btn-smooth rounded-md border border-line bg-surface px-5 py-2.5 text-sm text-muted hover:bg-raised hover:text-fg">
          {t("nav.guide")}
        </Link>
      </div>
    </div>
  );
}
