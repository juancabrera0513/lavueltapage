import { Link } from "react-router-dom";
import { useContent } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { games } from "../content/games";
import { VENUES, diskovolt, slammerImage } from "../content/diskovolt";
import { CONTACT_EMAIL } from "../content/links";
import usePageMeta from "../components/usePageMeta";
import Icon from "../components/Icon";
import Wordmark from "../components/diskovolt/Wordmark";
import "../styles/home.css";

const ORBIT = ["fire", "electricity", "water"];

export default function Home() {
  const t = useContent(site);
  const dv = useContent(diskovolt);
  const h = t.home;
  usePageMeta({ title: t.meta.homeTitle, description: t.meta.homeDescription });

  return (
    <>
      {/* Flagship: DiskoVolt */}
      <section className="home-hero dv-surface" aria-labelledby="home-hero-title">
        <div className="rays home-hero__rays" aria-hidden="true" />
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <p className="badge badge--volt">
              <Icon name="bolt" size={14} /> {h.heroBadge}
            </p>
            <p className="home-hero__lead">{h.heroLead}</p>
            <h1 id="home-hero-title">
              <Wordmark className="home-hero__wordmark" />
              <span className="home-hero__tagline">{dv.hero.tagline}</span>
            </h1>
            <p className="home-hero__text">{h.heroText}</p>
            <div className="btn-row">
              <Link className="btn btn--volt" to="/diskovolt">
                {h.heroPrimary} <Icon name="arrow" size={18} />
              </Link>
              <Link className="btn btn--ghost-light" to="/diskovolt#teaser">
                <Icon name="play" size={16} /> {h.heroSecondary}
              </Link>
            </div>
            <dl className="home-hero__stats">
              {h.heroStats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="home-hero__visual" aria-hidden="true">
            <div className="disc-orbit">
              {ORBIT.map((id, i) => (
                <img
                  key={id}
                  className={`disc-orbit__disc disc-orbit__disc--${i + 1}`}
                  src={slammerImage(id)}
                  alt=""
                  width="480"
                  height="480"
                  fetchPriority={i === 0 ? "high" : undefined}
                />
              ))}
              <span className="disc-orbit__pow">¡POW!</span>
            </div>
          </div>
        </div>
      </section>

      {/* Studio intro */}
      <section className="section home-studio" aria-labelledby="home-studio-title">
        <div className="container home-studio__inner">
          <p className="eyebrow">{h.studioEyebrow}</p>
          <h2 id="home-studio-title" className="display">
            {h.studioTitle}
          </h2>
          <p className="lede">{h.studioText}</p>
          <Link className="link-arrow" to="/about">
            {h.studioCta} <Icon name="arrow" size={18} />
          </Link>
        </div>
      </section>

      {/* Games */}
      <section className="section section--tight" id="juegos" aria-labelledby="home-games-title">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">{h.gamesEyebrow}</p>
            <h2 id="home-games-title">{h.gamesTitle}</h2>
            <p className="section-head__text">{h.gamesText}</p>
          </header>

          <div className="game-cards">
            <article className="game-card game-card--diskovolt dv-surface">
              <div className="game-card__media">
                <img
                  src="/media/diskovolt/keyart-800.webp"
                  srcSet="/media/diskovolt/keyart-800.webp 800w, /media/diskovolt/keyart.webp 1600w"
                  sizes="(min-width: 960px) 560px, 100vw"
                  alt="DiskoVolt"
                  width="800"
                  height="450"
                  loading="lazy"
                />
              </div>
              <div className="game-card__body">
                <p className="game-card__meta">
                  <span className="badge badge--volt">{t.status.dev}</span>
                  <span>{t.status.pc}</span>
                </p>
                <h3>DiskoVolt</h3>
                <p className="game-card__tag">{h.games.diskovolt.tag}</p>
                <p>{h.games.diskovolt.text}</p>
                <Link className="link-arrow" to="/diskovolt">
                  {h.games.diskovolt.cta} <Icon name="arrow" size={18} />
                </Link>
              </div>
            </article>

            {[
              { game: games.stop, copy: h.games.stop, to: "/stop" },
              { game: games.bible, copy: h.games.bible, to: "/quien-soy-biblia" }
            ].map(({ game, copy, to }) => (
              <article key={game.id} className={`game-card game-card--${game.theme}`}>
                <div className="game-card__body">
                  <img className="game-card__icon" src={game.icon} alt="" width="88" height="88" loading="lazy" />
                  <p className="game-card__meta">
                    <span className="badge badge--live">{t.status.live}</span>
                  </p>
                  <h3>{game.name}</h3>
                  <p className="game-card__tag">{copy.tag}</p>
                  <p>{copy.text}</p>
                  <Link className="link-arrow" to={to}>
                    {copy.cta} <Icon name="arrow" size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DiskoVolt road */}
      <section className="section home-road dv-surface" aria-labelledby="home-road-title">
        <div className="container">
          <header className="section-head section-head--split">
            <div>
              <p className="eyebrow eyebrow--volt">{h.dvEyebrow}</p>
              <h2 id="home-road-title">{h.dvTitle}</h2>
            </div>
            <div>
              <p>{h.dvText}</p>
              <Link className="link-arrow link-arrow--light" to="/diskovolt#historia">
                {h.dvCta} <Icon name="arrow" size={18} />
              </Link>
            </div>
          </header>

          <ol className="road">
            {VENUES.map((v) => (
              <li key={v.id} className="road__stop">
                <img src={v.imageSmall} alt="" width="640" height="360" loading="lazy" />
                <div>
                  <span className="road__num">0{v.chapter}</span>
                  <strong>{dv.story.venues[v.id].name}</strong>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core values */}
      <section className="section" aria-labelledby="home-principles-title">
        <div className="container">
          <header className="section-head section-head--split">
            <div>
              <p className="eyebrow">{h.principlesEyebrow}</p>
              <h2 id="home-principles-title">{h.principlesTitle}</h2>
            </div>
            <div>
              <Link className="link-arrow" to="/about">
                {h.principlesCta} <Icon name="arrow" size={18} />
              </Link>
            </div>
          </header>
          <ul className="principles">
            {t.values.map((p, i) => (
              <li key={p.title}>
                <span className="principles__num">0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="section section--tight">
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>{h.contactTitle}</h2>
              <p>{h.contactText}</p>
            </div>
            <a className="btn btn--ink" href={`mailto:${CONTACT_EMAIL}`}>
              <Icon name="mail" size={18} /> {h.contactCta}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
