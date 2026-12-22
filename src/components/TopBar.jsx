import { contact } from "../data/siteData";

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <span className="hide-sm">{contact.addressShort}</span>
        <div className="topbar-links">
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={contact.emailHref} className="hide-sm">{contact.email}</a>
        </div>
      </div>
    </div>
  );
}
