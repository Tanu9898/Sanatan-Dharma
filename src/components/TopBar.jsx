import { contact } from "../data/siteData";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <span className="hindi">ॐ नमः शिवाय</span>
        <div className="topbar-links">
          <a href={contact.phoneHref}>📞 {contact.phone}</a>
          <span className="hide-sm">
            <a href={contact.emailHref}>✉️ {contact.email}</a>
          </span>
        </div>
      </div>
    </div>
  );
}
