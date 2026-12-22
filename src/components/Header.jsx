import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Brand from "./Brand";
import { navLinks } from "../data/siteData";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container">
        <Brand title="Australian Sanatan Dharma Association" subtitle="Shiv Mandir · Toongabbie" />

        <button
          className={`menu-toggle ${open ? "open" : ""}`}
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span></span>
        </button>

        <nav className={`nav ${open ? "open" : ""}`}>
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end onClick={close}>
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/contact#donate" className="btn btn-primary" onClick={close}>
                Donate
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
