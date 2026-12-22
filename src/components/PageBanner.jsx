import { Link } from "react-router-dom";

// Banner at the top of inner pages. variant: "" | "services" | "contact"
export default function PageBanner({ title, variant = "" }) {
  return (
    <section className={`page-banner ${variant ? `banner-${variant}` : ""}`}>
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link> &nbsp;/&nbsp; {title}
        </div>
        <h1>{title}</h1>
      </div>
    </section>
  );
}
