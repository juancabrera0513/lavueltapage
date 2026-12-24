import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";

// Everything but the home page loads on demand.
const DiskoVolt = lazy(() => import("./pages/DiskoVolt"));
const GamePage = lazy(() => import("./pages/GamePage"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const SupportStop = lazy(() => import("./pages/SupportStop"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // Lazy pages may not be rendered yet; retry briefly until the target exists.
      let tries = 0;
      const id = decodeURIComponent(hash.slice(1));
      const seek = () => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ block: "start" });
        else if (tries++ < 20) setTimeout(seek, 50);
      };
      seek();
    } else {
      // "instant" overrides the global smooth scrolling: a new page should just start at the top.
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/diskovolt" element={<DiskoVolt />} />
            <Route path="/stop" element={<GamePage gameId="stop" />} />
            <Route path="/quien-soy-biblia" element={<GamePage gameId="bible" />} />
            <Route path="/privacy/stop" element={<LegalPage doc="stopPrivacy" />} />
            <Route path="/terms/stop" element={<LegalPage doc="stopTerms" />} />
            <Route path="/privacy/quien-soy-biblia" element={<LegalPage doc="biblePrivacy" />} />
            <Route path="/privacy/bible-game" element={<LegalPage doc="biblePrivacy" />} />
            <Route path="/privacidad/juego-biblia" element={<LegalPage doc="biblePrivacy" />} />
            <Route path="/support/stop" element={<SupportStop />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
