import { Link } from "react-router-dom";

export function InfoCard({ icon, title, text, tag, className = "" }) {
  return (
    <div className={`card reveal ${tag ? "pooja-card" : ""} ${className}`}>
      <div className="icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
      {tag && <span className="tag">{tag}</span>}
    </div>
  );
}

export function FestivalCard({ date, title, text }) {
  return (
    <div className="festival reveal">
      <div className="festival-date">{date}</div>
      <div className="festival-body">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

export function CTA({ title, text, buttonText, to }) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta reveal">
          <h2>{title}</h2>
          <p>{text}</p>
          <Link to={to} className="btn btn-outline">{buttonText}</Link>
        </div>
      </div>
    </section>
  );
}
