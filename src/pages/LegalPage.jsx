import { useLang } from "../i18n/LanguageContext";
import { LEGAL_UPDATED, legal } from "../content/legal";
import { site } from "../content/site";
import usePageMeta from "../components/usePageMeta";
import "../styles/simple.css";

function formatDate(iso, lang) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "es" ? "es" : "en-US", { dateStyle: "long" }).format(
    new Date(y, m - 1, d)
  );
}

// doc: "stopPrivacy" | "stopTerms" | "biblePrivacy"
export default function LegalPage({ doc }) {
  const { lang } = useLang();
  const t = legal[lang][doc];
  const common = site[lang].common;
  usePageMeta({ title: `${t.title} · La Vuelta Labs`, description: t.intro });

  return (
    <article className="legal">
      <div className="container legal__inner">
        <header className="legal__head">
          <p className="eyebrow">La Vuelta Labs</p>
          <h1>{t.title}</h1>
          <p className="legal__intro">{t.intro}</p>
          {t.appInfo && <p className="legal__meta">{t.appInfo}</p>}
          <p className="legal__meta">
            {common.lastUpdated}: <time dateTime={LEGAL_UPDATED[doc]}>{formatDate(LEGAL_UPDATED[doc], lang)}</time>
          </p>
        </header>

        <nav className="legal__toc" aria-label={t.title}>
          <ol>
            {t.sections.map((s, i) => (
              <li key={s.title}>
                <a href={`#s-${i}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="legal__body">
          {t.sections.map((s, i) => (
            <section key={s.title} id={`s-${i}`}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
