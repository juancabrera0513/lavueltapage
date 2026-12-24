import { Link } from "react-router-dom";
import { useContent } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { CONTACT_EMAIL } from "../content/links";
import usePageMeta from "../components/usePageMeta";
import Icon from "../components/Icon";
import "../styles/about.css";

export default function About() {
  const s = useContent(site);
  const t = s.about;
  usePageMeta({ title: t.metaTitle, description: t.metaDescription });

  return (
    <>
      {/* Hero: the slogan */}
      <section className="about-hero dv-surface" aria-labelledby="about-title">
        <div className="rays about-hero__rays" aria-hidden="true" />
        <div className="container about-hero__inner">
          <p className="eyebrow eyebrow--volt">{t.eyebrow}</p>
          <h1 id="about-title" className="about-hero__title">
            {t.title}
          </h1>
          <p className="about-hero__intro">{t.intro}</p>
        </div>
      </section>

      {/* Who we are */}
      <section className="section" aria-labelledby="about-who-title">
        <div className="container about-who">
          <header>
            <p className="eyebrow">{t.whoEyebrow}</p>
            <h2 id="about-who-title">{t.whoTitle}</h2>
          </header>
          <div className="about-who__body">
            {t.who.map((p, i) => (
              <p key={i} className={i === 0 ? "lede" : undefined}>
                {p}
              </p>
            ))}
            <aside className="about-note">
              <h3>{t.inspirationTitle}</h3>
              <p>{t.inspirationText}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section section--tight" aria-label={`${t.missionLabel} · ${t.visionLabel}`}>
        <div className="container about-mv">
          <article className="about-mv__card">
            <p className="eyebrow">{t.missionLabel}</p>
            <p className="about-mv__text">{t.mission}</p>
          </article>
          <article className="about-mv__card about-mv__card--night dv-surface">
            <p className="eyebrow eyebrow--volt">{t.visionLabel}</p>
            <p className="about-mv__text">{t.vision}</p>
          </article>
        </div>
      </section>

      {/* Purpose */}
      <section className="section" aria-labelledby="about-purpose-title">
        <div className="container about-purpose">
          <p className="eyebrow">{t.purposeEyebrow}</p>
          <h2 id="about-purpose-title" className="display">
            {t.purposeTitle}
          </h2>
          <div className="about-purpose__body">
            {t.purpose.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="section section--tight" aria-labelledby="about-values-title">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">{t.valuesEyebrow}</p>
            <h2 id="about-values-title">{t.valuesTitle}</h2>
          </header>
          <ul className="about-values">
            {s.values.map((v, i) => (
              <li key={v.title}>
                <span className="about-values__num">0{i + 1}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing statement */}
      <section className="about-closing dv-surface">
        <div className="rays about-closing__rays" aria-hidden="true" />
        <div className="container about-closing__inner">
          <p className="about-closing__quote">{t.closing}</p>
          <p className="about-closing__sign">— La Vuelta Labs</p>
          <div className="btn-row">
            <Link className="btn btn--volt" to="/#juegos">
              {t.closingPrimary} <Icon name="arrow" size={18} />
            </Link>
            <a className="btn btn--ghost-light" href={`mailto:${CONTACT_EMAIL}`}>
              <Icon name="mail" size={16} /> {t.closingSecondary}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
