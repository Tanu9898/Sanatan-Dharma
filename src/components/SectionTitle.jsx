export default function SectionTitle({ eyebrow, title, text, light = false }) {
  return (
    <div className="section-title reveal">
      <span className="eyebrow" style={light ? { color: "var(--gold-light)" } : undefined}>
        {eyebrow}
      </span>
      <h2>{title}</h2>
      <div className="divider"></div>
      {text && <p>{text}</p>}
    </div>
  );
}
