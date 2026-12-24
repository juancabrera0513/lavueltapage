import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useContent, useLang } from "../i18n/LanguageContext";
import { site } from "../content/site";
import Icon from "./Icon";

export default function Header() {
  const t = useContent(site);
  const { lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  const links = [
    { to: "/diskovolt", label: t.nav.diskovolt, featured: true },
    { to: "/stop", label: t.nav.stop },
    { to: "/quien-soy-biblia", label: t.nav.bible },
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact }
  ];

  return (
    <header className={`site-header${open ? " is-open" : ""}`}>
      <a className="skip-link" href="#main">
        {t.nav.skip}
      </a>
      <div className="container site-header__bar">
        <Link to="/" className="site-header__brand" aria-label={t.nav.home}>
          <img src="/media/brand/la-vuelta-labs.webp" alt="La Vuelta Labs" width="160" height="35" />
        </Link>

        <nav className="site-nav" id="site-nav" aria-label={t.nav.games}>
          <ul>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={link.featured ? "site-nav__featured" : undefined}>
                  {link.featured && <Icon name="bolt" size={16} />}
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lang-switch" role="group" aria-label={t.nav.language}>
          {["es", "en"].map((code) => (
            <button
              key={code}
              type="button"
              aria-pressed={lang === code}
              onClick={() => setLang(code)}
              lang={code}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
      </div>
    </header>
  );
}
