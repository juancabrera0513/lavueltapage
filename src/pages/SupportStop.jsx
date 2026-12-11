import { useContent } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { CONTACT_EMAIL, mailto } from "../content/links";
import usePageMeta from "../components/usePageMeta";
import Icon from "../components/Icon";
import "../styles/simple.css";

export default function SupportStop() {
  const t = useContent(site).support;
  usePageMeta({ title: t.metaTitle, description: t.intro, image: "/media/stop/icon.webp" });

  return (
    <section className="simple">
      <div className="container simple__card">
        <img className="simple__icon" src="/media/stop/icon.webp" alt="" width="72" height="72" />
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="simple__intro">{t.intro}</p>

        <dl className="simple__facts">
          <div>
            <dt>{t.emailLabel}</dt>
            <dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd>
          </div>
          <div>
            <dt>{t.appName}</dt>
            <dd>STOP</dd>
          </div>
          <div>
            <dt>{t.developer}</dt>
            <dd>La Vuelta Labs</dd>
          </div>
        </dl>

        <h2>{t.tipsTitle}</h2>
        <ul className="simple__tips">
          {t.tips.map((tip) => (
            <li key={tip}>
              <Icon name="check" size={18} /> {tip}
            </li>
          ))}
        </ul>

        <a className="btn btn--ink" href={mailto(t.subject)}>
          <Icon name="mail" size={18} /> {t.cta}
        </a>
      </div>
    </section>
  );
}
