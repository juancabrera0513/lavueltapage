// Comic-style DISKOVOLT wordmark, drawn with CSS (see .dv-wordmark).
export default function Wordmark({ as: Tag = "span", className = "" }) {
  return (
    <Tag className={`dv-wordmark ${className}`.trim()}>
      <span className="visually-hidden">DiskoVolt</span>
      <span aria-hidden="true" data-text="DISKOVOLT">
        DISKOVOLT
      </span>
    </Tag>
  );
}
