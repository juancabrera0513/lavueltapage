import { useContent } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { CONTACT_EMAIL, mailto } from "../content/links";
import usePageMeta from "../components/usePageMeta";
import Icon from "../components/Icon";
import "../styles/simple.css";

export default function Contact() {
  const t = useContent(site).contact;
  usePageMeta({ title: t.metaTitle, description: t.intro });

  return (
    <section className="simple">
      <div className="container simple__card">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="simple__intro">{t.intro}</p>

        <p className="simple__email">
          <span>{t.emailLabel}</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>

        <h2>{t.topicsTitle}</h2>
        <ul className="topic-list">
          {t.topics.map((topic) => (
            <li key={topic.subject}>
              <a href={mailto(topic.subject)}>
                <Icon name="mail" size={18} />
                {topic.label}
                <Icon name="arrow" size={18} className="topic-list__arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
