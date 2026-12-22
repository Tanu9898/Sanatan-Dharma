import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center", minHeight: "50vh" }}>
      <div className="container">
        <h1>Page not found</h1>
        <p style={{ margin: "1rem 0 2rem", color: "var(--muted)" }}>The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </section>
  );
}
