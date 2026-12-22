import { Link } from "react-router-dom";
import Brand from "./Brand";
import { contact, navLinks } from "../data/siteData";

const serviceLinks = ["Rudrabhishek", "Havan & Yagya", "Sanskaar Poojas", "Festivals"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand title={`${contact.name}`} subtitle={contact.shortName} />
          <p>A community-run Hindu temple in Toongabbie, NSW, dedicated to Bhagwan Shiva and to the values of Sanatan Dharma.</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            {serviceLinks.map((s) => (
              <li key={s}><Link to="/services">{s}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>📍 {contact.addressShort}</li>
            <li>📞 <a href={contact.phoneHref}>{contact.phone}</a></li>
            <li>✉️ <a href={contact.emailHref}>{contact.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} {contact.name} ({contact.shortName}). All rights reserved.
      </div>
    </footer>
  );
}
