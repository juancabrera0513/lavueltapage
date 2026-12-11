import { Link } from "react-router-dom";
import { useLang } from "../i18n/LanguageContext";
import { games } from "../content/games";
import usePageMeta from "../components/usePageMeta";
import StoreButton from "../components/StoreButton";
import Icon from "../components/Icon";
import "../styles/game.css";

// Product page shared by the mobile games (STOP, ¿Quién Soy? Biblia).
export default function GamePage({ gameId }) {
  const { lang } = useLang();
  const game = games[gameId];
  const t = game[lang];
  usePageMeta({ title: t.metaTitle, description: t.metaDescription, image: game.icon });

  const [hero, ...rest] = game.screens;

  return (
    <div className={`game-page game-page--${game.theme}`}>
      <section className="game-hero" aria-labelledby="game-title">
        <div className="container game-hero__grid">
          <div className="game-hero__copy">
            <img className="game-hero__icon" src={game.icon} alt="" width="104" height="104" />
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 id="game-title">{game.name}</h1>
            <p className="game-hero__tagline">{t.tagline}</p>
            <p className="game-hero__intro">{t.intro}</p>
            <div className="btn-row">
              <StoreButton href={game.storeUrl} label={t.storeCta} />
            </div>
          </div>

          <div className="game-hero__device">
            <div className="phone">
              <img src={hero.src} alt={t.screenAlts[0]} width={hero.w} height={hero.h} fetchPriority="high" />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="game-how">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">{t.howTitle}</p>
            <h2 id="game-how" className="visually-hidden">
              {t.howTitle}
            </h2>
          </header>
          <ol className="how-steps">
            {t.how.map((step, i) => (
              <li key={step.title}>
                <span className="how-steps__num">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section game-features" aria-labelledby="game-features">
        <div className="container game-features__grid">
          <header>
            <p className="eyebrow">{t.featuresTitle}</p>
            <h2 id="game-features">{t.tagline}</h2>
            <div className="game-features__shots">
              {rest.map((s, i) => (
                <div className="phone phone--small" key={s.src}>
                  <img src={s.src} alt={t.screenAlts[i + 1]} width={s.w} height={s.h} loading="lazy" />
                </div>
              ))}
            </div>
          </header>
          <ul className="feature-list">
            {t.features.map((f) => (
              <li key={f.title}>
                <Icon name="check" size={20} />
                <div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container game-bottom">
          <div className="game-bottom__next">
            <h2>{t.nextTitle}</h2>
            <p>{t.nextText}</p>
            <StoreButton href={game.storeUrl} label={t.storeCta} small />
          </div>
          <nav className="game-bottom__links" aria-label={t.legalTitle}>
            <h2>{t.legalTitle}</h2>
            <ul>
              <li><Link to={game.links.privacy}>{t.privacy}</Link></li>
              {game.links.terms && <li><Link to={game.links.terms}>{t.terms}</Link></li>}
              {game.links.support && <li><Link to={game.links.support}>{t.support}</Link></li>}
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
