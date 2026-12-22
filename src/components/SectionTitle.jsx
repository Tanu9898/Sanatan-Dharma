export default function SectionTitle({ kicker, title, text, center = false }) {
  return (
    <div className={`section-head reveal ${center ? "center" : ""}`}>
      {kicker && <span className="kicker">{kicker}</span>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
