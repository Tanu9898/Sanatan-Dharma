import { Link } from "react-router-dom";

export default function Brand({ title, subtitle }) {
  return (
    <Link to="/" className="brand">
      <div className="brand-logo">ॐ</div>
      <div className="brand-text">
        <strong>{title}</strong>
        <span>{subtitle}</span>
      </div>
    </Link>
  );
}
