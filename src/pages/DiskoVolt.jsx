import { useContent } from "../i18n/LanguageContext";
import { DV_MEDIA, TABLES, VENUES, VOLT_ARENA, diskovolt } from "../content/diskovolt";
import { DISKOVOLT_LINKS, mailto } from "../content/links";
import usePageMeta from "../components/usePageMeta";
import Icon from "../components/Icon";
import Wordmark from "../components/diskovolt/Wordmark";
import TrailerPlayer from "../components/diskovolt/TrailerPlayer";
import ModeTabs from "../components/diskovolt/ModeTabs";
import SlammerPicker from "../components/diskovolt/SlammerPicker";
import "../styles/diskovolt.css";

function CommunityButtons({ hero, variant = "volt", ghost = "ghost-light" }) {
  const external = [
    { key: "wishlist", label: hero.wishlist },
    { key: "discord", label: hero.discord },
    { key: "kickstarter", label: hero.kickstarter }
  ].filter((l) => DISKOVOLT_LINKS[l.key]);

  return (
    <>
      {external.map((l) => (
        <a key={l.key} className={`btn btn--${ghost}`} href={DISKOVOLT_LINKS[l.key]} target="_blank" rel="noopener noreferrer">
          {l.label} <Icon name="external" size={16} />
        </a>
      ))}
      <a className={`btn btn--${variant}`} href={mailto(hero.notifySubject)}>
        <Icon name="mail" size={18} /> {hero.notify}
      </a>
    </>
  );
}

export default function DiskoVolt() {
  const t = useContent(diskovolt);
  usePageMeta({ title: t.metaTitle, description: t.metaDescription, image: "/media/diskovolt/og.jpg" });

  return (
    <div className="dv-page dv-surface">
      {/* Hero */}
      <section className="dv-hero" aria-labelledby="dv-title">
        <div className="rays dv-hero__rays" aria-hidden="true" />
        <div className="container dv-hero__grid">
          <div className="dv-hero__copy">
            <p className="badge badge--volt">
              <Icon name="bolt" size={14} /> {t.hero.badge}
            </p>
            <p className="dv-hero__kicker">{t.hero.kicker}</p>
            <h1 id="dv-title">
              <Wordmark className="dv-hero__wordmark" />
              <span className="dv-hero__tagline">{t.hero.tagline}</span>
            </h1>
            <p className="dv-hero__text">{t.hero.text}</p>
            <div className="btn-row">
              <a className="btn btn--ghost-light" href="#teaser">
                <Icon name="play" size={16} /> {t.hero.primary}
              </a>
              <CommunityButtons hero={t.hero} />
            </div>
            <p className="dv-hero__langs">{t.hero.languages}</p>
          </div>

          <div className="dv-hero__media" id="teaser">
            <TrailerPlayer playLabel={t.teaser.play} caption={t.teaser.caption} />
          </div>
        </div>

        <div className="container">
          <dl className="dv-stats">
            {t.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How to play */}
      <section className="dv-section" aria-labelledby="dv-how-title">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow eyebrow--volt">{t.how.eyebrow}</p>
            <h2 id="dv-how-title">{t.how.title}</h2>
          </header>

          <ol className="dv-steps">
            {t.how.steps.map((step, i) => (
              <li key={step.title}>
                <span className="dv-steps__num">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <h3 className="dv-subhead">{t.how.modesTitle}</h3>
          <ModeTabs modes={t.how.modes} />
        </div>
      </section>

      {/* Story */}
      <section className="dv-section dv-section--story" id="historia" aria-labelledby="dv-story-title">
        <div className="container">
          <header className="section-head section-head--split">
            <div>
              <p className="eyebrow eyebrow--volt">{t.story.eyebrow}</p>
              <h2 id="dv-story-title">{t.story.title}</h2>
            </div>
            <blockquote className="dv-quote">
              <p>{t.story.intro}</p>
            </blockquote>
          </header>

          <ol className="venues">
            {VENUES.map((v) => {
              const copy = t.story.venues[v.id];
              return (
                <li key={v.id} className={`venue venue--${v.id}`}>
                  <img
                    src={v.imageSmall}
                    srcSet={`${v.imageSmall} 640w, ${v.image} 1280w`}
                    sizes="(min-width: 960px) 50vw, 100vw"
                    alt=""
                    width="640"
                    height="360"
                    loading="lazy"
                  />
                  <div className="venue__body">
                    <p className="venue__chapter">
                      {t.story.chapter} {v.chapter} · {v.duels} {t.story.duels}
                    </p>
                    <h3>
                      <span>{copy.name}</span>
                      {copy.title}
                    </h3>
                    <p>{copy.text}</p>
                    <p className="venue__rivals">
                      <span>{t.story.rivals}:</span> {v.rivals.join(" · ")}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Collection */}
      <section className="dv-section dv-section--paper" aria-labelledby="dv-collection-title">
        <div className="container">
          <header className="section-head section-head--split">
            <div>
              <p className="eyebrow">{t.collection.eyebrow}</p>
              <h2 id="dv-collection-title">{t.collection.title}</h2>
            </div>
            <p>{t.collection.text}</p>
          </header>

          <div className="series">
            <div className="series__group">
              <h3>
                {t.collection.storyLabel} <span>5 × 11</span>
              </h3>
              <ul>
                {t.collection.storySeries.map((s) => (
                  <li key={s.name}>
                    <strong>{s.name}</strong>
                    <span>{s.req}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="series__group series__group--skill">
              <h3>
                {t.collection.skillLabel} <span>10 × 11</span>
              </h3>
              <ul>
                {t.collection.skillSeries.map((s) => (
                  <li key={s.name}>
                    <strong>{s.name}</strong>
                    <span>{s.req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="workshop">
            <div>
              <h3>{t.collection.workshopTitle}</h3>
              <p>{t.collection.workshopText}</p>
            </div>
            <ul className="workshop__recipes">
              {t.collection.recipes.map((r, i) => (
                <li key={r.to} className={`rarity-${i + 1}`}>
                  <span>{r.from}</span>
                  <Icon name="arrow" size={18} />
                  <strong>{r.to}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Slammers */}
      <section className="dv-section" aria-labelledby="dv-slammers-title">
        <div className="container">
          <header className="section-head section-head--split">
            <div>
              <p className="eyebrow eyebrow--volt">{t.slammers.eyebrow}</p>
              <h2 id="dv-slammers-title">{t.slammers.title}</h2>
            </div>
            <p>{t.slammers.text}</p>
          </header>
          <SlammerPicker t={t.slammers} />
        </div>
      </section>

      {/* Physics */}
      <section className="dv-section dv-section--physics" aria-labelledby="dv-physics-title">
        <div className="container dv-physics">
          <div>
            <p className="eyebrow eyebrow--volt">{t.physics.eyebrow}</p>
            <h2 id="dv-physics-title">{t.physics.title}</h2>
            <p>{t.physics.text}</p>
          </div>
          <dl className="spec-grid">
            {t.physics.specs.map((s) => (
              <div key={s.label}>
                <dd>{s.value}</dd>
                <dt>
                  <strong>{s.label}</strong>
                  <span>{s.detail}</span>
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Modes */}
      <section className="dv-section" aria-labelledby="dv-modes-title">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow eyebrow--volt">{t.modes.eyebrow}</p>
            <h2 id="dv-modes-title">{t.modes.title}</h2>
          </header>
          <ul className="dv-modes">
            {t.modes.list.map((m) => (
              <li key={m.name}>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
              </li>
            ))}
            <li className="dv-modes__soon">
              <p className="badge badge--outline">{t.modes.soon}</p>
              <ul>
                {t.modes.soonList.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </section>

      {/* Extra courts */}
      <section className="dv-section" aria-labelledby="dv-tables-title">
        <div className="container">
          <header className="section-head section-head--split">
            <div>
              <p className="eyebrow eyebrow--volt">{t.tables.eyebrow}</p>
              <h2 id="dv-tables-title">{t.tables.title}</h2>
            </div>
            <p>{t.tables.text}</p>
          </header>
          <ul className="tables">
            <li className="tables__featured">
              <img
                src={VOLT_ARENA.imageSmall}
                srcSet={`${VOLT_ARENA.imageSmall} 800w, ${VOLT_ARENA.image} 1600w`}
                sizes="(min-width: 1200px) 1120px, 100vw"
                alt={t.tables.voltArena}
                width="1600"
                height="900"
                loading="lazy"
              />
              <span className="tables__name">{t.tables.voltArena}</span>
              <span className="badge badge--outline tables__wip">{t.tables.newBadge}</span>
            </li>
            {TABLES.map((tb) => (
              <li key={tb.id}>
                <img src={tb.image} alt={t.tables.names[tb.id]} width="960" height="540" loading="lazy" />
                <span className="tables__name">{t.tables.names[tb.id]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="dv-cta" aria-labelledby="dv-cta-title">
        <div className="rays dv-cta__rays" aria-hidden="true" />
        <div className="container dv-cta__inner">
          <img className="dv-cta__art" src={DV_MEDIA.keyartSmall} alt="" width="800" height="450" loading="lazy" />
          <div>
            <h2 id="dv-cta-title">{t.cta.title}</h2>
            <p>{t.cta.text}</p>
            <div className="btn-row">
              <CommunityButtons hero={t.hero} variant="ink" ghost="ghost-dark" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
