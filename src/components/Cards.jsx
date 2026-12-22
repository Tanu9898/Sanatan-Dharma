import { Link } from "react-router-dom";

// A titled text block with a rule above it (mission, values, programs)
export function TextColumn({ title, text }) {
  return (
    <div className="text-col reveal">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export function ServiceList({ items }) {
  return (
    <div className="service-list reveal">
      {items.map((s) => (
        <div className="service-row" key={s.title}>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          {s.note && <span className="note">{s.note}</span>}
        </div>
      ))}
    </div>
  );
}

export function FestivalList({ items }) {
  return (
    <div className="festival-list reveal">
      {items.map((f) => (
        <div className="festival-row" key={f.title}>
          <span className="month">{f.month}</span>
          <div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CTA({ title, text, buttonText, to }) {
  return (
    <section className="cta-band">
      <div className="container">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <Link to={to} className="btn btn-saffron">{buttonText}</Link>
      </div>
    </section>
  );
}
