import { useId, useRef, useState } from "react";

const MODES = ["stack", "scatter"];

// Accessible tabs: Torre / Dispersos. Arrow keys move between tabs.
export default function ModeTabs({ modes }) {
  const [active, setActive] = useState("stack");
  const baseId = useId();
  const tabRefs = useRef({});

  const onKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = MODES[(MODES.indexOf(active) + 1) % MODES.length];
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={`mode-tabs mode-tabs--${active}`}>
      <div className="mode-tabs__list" role="tablist" onKeyDown={onKeyDown}>
        {MODES.map((id) => (
          <button
            key={id}
            ref={(el) => {
              tabRefs.current[id] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${id}`}
            aria-selected={active === id}
            aria-controls={`${baseId}-panel-${id}`}
            tabIndex={active === id ? 0 : -1}
            onClick={() => setActive(id)}
          >
            <span>{modes[id].name}</span>
            <small>{modes[id].goal}</small>
          </button>
        ))}
      </div>

      {MODES.map((id) => (
        <div
          key={id}
          role="tabpanel"
          id={`${baseId}-panel-${id}`}
          aria-labelledby={`${baseId}-tab-${id}`}
          hidden={active !== id}
          className="mode-tabs__panel"
        >
          <ModeDiagram mode={id} />
          <div>
            <p>{modes[id].text}</p>
            <p className="mode-tabs__tip">{modes[id].tip}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// Top-down sketch of the table: a neat stack vs. tazos scattered where they land.
function ModeDiagram({ mode }) {
  const scatter = [
    [30, 34, 1], [62, 26, 0], [78, 58, 1], [44, 66, 0], [22, 70, 1],
    [56, 46, 0], [84, 30, 0], [36, 48, 1], [68, 76, 0], [50, 22, 1], [16, 42, 0]
  ];
  return (
    <svg className="mode-diagram" viewBox="0 0 100 100" aria-hidden="true">
      <rect x="4" y="4" width="92" height="92" rx="10" className="mode-diagram__table" />
      {mode === "stack" ? (
        <g>
          {Array.from({ length: 11 }, (_, i) => (
            <ellipse key={i} cx="50" cy={78 - i * 3} rx="18" ry="6.5" className="mode-diagram__tazo" />
          ))}
          <ellipse cx="50" cy="26" rx="20" ry="7.5" className="mode-diagram__slammer" />
        </g>
      ) : (
        <g>
          {scatter.map(([x, y, up], i) => (
            <circle key={i} cx={x} cy={y} r="7" className={up ? "mode-diagram__tazo is-up" : "mode-diagram__tazo"} />
          ))}
        </g>
      )}
    </svg>
  );
}
