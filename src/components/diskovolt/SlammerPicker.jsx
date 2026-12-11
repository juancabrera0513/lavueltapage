import { useState } from "react";
import { COLLECTION_IDS, SLAMMERS, slammerImage } from "../../content/diskovolt";
import { useLang } from "../../i18n/LanguageContext";

export default function SlammerPicker({ t }) {
  const { lang } = useLang();
  const [selectedId, setSelectedId] = useState("fire");
  const selected = SLAMMERS.find((s) => s.id === selectedId);
  const number = SLAMMERS.indexOf(selected) + 1;

  return (
    <div className="slammer-picker" style={{ "--glow": selected.glow }}>
      <div className="slammer-picker__stage" aria-live="polite">
        <div className="slammer-picker__burst" aria-hidden="true" />
        <img
          key={selected.id}
          className="slammer-picker__disc"
          src={slammerImage(selected.id)}
          alt={`Slammer ${selected[lang]}`}
          width="480"
          height="480"
        />
        <div className="slammer-picker__label">
          <span className="slammer-picker__number">#{String(number).padStart(2, "0")}</span>
          <strong>{selected[lang]}</strong>
          <span>{t.collectionOf.replace("{name}", t.collections[selected.collection])}</span>
        </div>
      </div>

      <div className="slammer-picker__groups">
        {COLLECTION_IDS.map((collection) => (
          <fieldset key={collection} className="slammer-picker__group">
            <legend>{t.collections[collection]}</legend>
            <div className="slammer-picker__grid">
              {SLAMMERS.filter((s) => s.collection === collection).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="slammer-chip"
                  aria-pressed={s.id === selectedId}
                  onClick={() => setSelectedId(s.id)}
                  style={{ "--chip-glow": s.glow }}
                  title={s[lang]}
                >
                  <img src={slammerImage(s.id, "sm")} alt="" width="200" height="200" loading="lazy" />
                  <span className="visually-hidden">
                    {t.select}: {s[lang]}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </div>
  );
}
