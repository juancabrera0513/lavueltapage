import { Link } from "react-router-dom";
import { useContent } from "../i18n/LanguageContext";
import { site } from "../content/site";
import usePageMeta from "../components/usePageMeta";
import "../styles/simple.css";

export default function NotFound() {
  const t = useContent(site).notFound;
  usePageMeta({ title: t.metaTitle, description: t.text });

  return (
    <section className="simple simple--center">
      <div className="container simple__card">
        <div className="flip-tazo" aria-hidden="true">
          <span>404</span>
        </div>
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="simple__intro">{t.text}</p>
        <Link className="btn btn--ink" to="/">
          {t.cta}
        </Link>
      </div>
    </section>
  );
}
