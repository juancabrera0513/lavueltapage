import { useRef, useState } from "react";
import { DV_MEDIA } from "../../content/diskovolt";
import { useLang } from "../../i18n/LanguageContext";
import Icon from "../Icon";

// Vertical teaser. Nothing but the poster downloads until the visitor presses play.
export default function TrailerPlayer({ playLabel, caption }) {
  const { lang } = useLang();
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    // Wait for React to attach the controls before playing.
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  };

  return (
    <figure className="trailer">
      <div className="trailer__frame">
        <video
          key={lang}
          ref={videoRef}
          src={DV_MEDIA.teaser[lang]}
          poster={DV_MEDIA.poster[lang]}
          preload="none"
          playsInline
          controls={started}
          width="540"
          height="960"
        />
        {!started && (
          <button type="button" className="trailer__play" onClick={start}>
            <span className="trailer__play-icon">
              <Icon name="play" size={30} />
            </span>
            <span className="visually-hidden">{playLabel}</span>
          </button>
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
