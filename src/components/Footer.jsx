import { Link } from "react-router-dom";
import Brand from "./Brand";
import { contact, navLinks, timings } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand title="Shiv Mandir" subtitle="Toongabbie, NSW" />
          <p>
            {contact.name} is a not-for-profit, volunteer-run Hindu temple serving the community of Western Sydney.
          </p>
        </div>

        <div>
          <h4>Pages</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
            ))}
            <li><Link to="/contact#donate">Donate</Link></li>
          </ul>
        </div>

        <div>
          <h4>Opening Hours</h4>
          <ul>
            {timings.slice(0, 2).map((t) => (
              <li key={t.day}>
                {t.day}<br />{t.time}<br />{t.time2}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>{contact.addressLine1}<br />{contact.addressLine2}</li>
            <li><a href={contact.phoneHref}>{contact.phone}</a></li>
            <li><a href={contact.emailHref}>{contact.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {contact.name} ({contact.shortName})</span>
        <span>{contact.addressShort}</span>
      </div>
    </footer>
  );
}
