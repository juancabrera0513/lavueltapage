import { Link } from "react-router-dom";
import { useContent } from "../i18n/LanguageContext";
import { site } from "../content/site";
import { CONTACT_EMAIL } from "../content/links";

const YEAR = new Date().getFullYear();

export default function Footer() {
  const t = useContent(site);

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <img src="/media/brand/la-vuelta-labs.webp" alt="La Vuelta Labs" width="160" height="35" loading="lazy" />
          <p>{t.footer.tagline}</p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>

        <nav aria-label={t.footer.games}>
          <h2>{t.footer.games}</h2>
          <ul>
            <li><Link to="/diskovolt">DiskoVolt</Link></li>
            <li><Link to="/stop">STOP</Link></li>
            <li><Link to="/quien-soy-biblia">¿Quién Soy? Biblia</Link></li>
          </ul>
        </nav>

        <nav aria-label={t.footer.legal}>
          <h2>{t.footer.legal}</h2>
          <ul>
            <li><Link to="/privacy/stop">{t.footer.stopPrivacy}</Link></li>
            <li><Link to="/terms/stop">{t.footer.stopTerms}</Link></li>
            <li><Link to="/privacy/quien-soy-biblia">{t.footer.biblePrivacy}</Link></li>
          </ul>
        </nav>

        <nav aria-label={t.footer.studio}>
          <h2>{t.footer.studio}</h2>
          <ul>
            <li><Link to="/about">{t.footer.about}</Link></li>
            <li><Link to="/support/stop">{t.footer.support}</Link></li>
            <li><Link to="/contact">{t.footer.contact}</Link></li>
          </ul>
        </nav>
      </div>

      <div className="container site-footer__legal">
        <p>© {YEAR} La Vuelta Labs. {t.footer.rights}</p>
      </div>
    </footer>
  );
}
