import { Link } from "react-router-dom";

// Banner at the top of inner pages. variant: "" | "services" | "contact"
export default function PageBanner({ title, subtitle, hindi = false, variant = "" }) {
  return (
    <section className={`page-banner ${variant ? `banner-${variant}` : ""}`}>
      <div className="container">
        <h1>{title}</h1>
        {subtitle && <p className={hindi ? "hindi" : ""}>{subtitle}</p>}
        <div className="breadcrumb">
          <Link to="/">Home</Link> / {title}
        </div>
      </div>
    </section>
  );
}
