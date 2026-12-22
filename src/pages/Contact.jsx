import { useState } from "react";
import PageBanner from "../components/PageBanner";
import SectionTitle from "../components/SectionTitle";
import { InfoCard } from "../components/Cards";
import { contact, timings, donations } from "../data/siteData";

const enquiryTypes = ["General Enquiry", "Pooja Booking", "Donation / Seva", "Volunteering", "Festival Sponsorship"];

const emptyForm = { name: "", phone: "", email: "", subject: enquiryTypes[0], message: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Opens the visitor's email app with the message filled in
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `${form.subject} - ${form.name}`;
    const body =
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "-"}\n` +
      `Enquiry: ${form.subject}\n\n${form.message}`;
    window.location.href =
      `${contact.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <PageBanner title="Contact Us" subtitle="We would love to hear from you" variant="contact" />

      {/* Contact details + form */}
      <section className="section">
        <div className="container grid grid-2" style={{ alignItems: "start" }}>
          <div className="contact-info reveal">
            <span className="eyebrow">Get in Touch</span>
            <h2 style={{ marginBottom: "1.5rem" }}>{contact.name} ({contact.shortName})</h2>

            <div className="info-item">
              <div className="icon">📍</div>
              <div>
                <h4>Address</h4>
                <p>{contact.addressLine1}<br />{contact.addressLine2}</p>
              </div>
            </div>
            <div className="info-item">
              <div className="icon">📞</div>
              <div>
                <h4>Phone</h4>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </div>
            </div>
            <div className="info-item">
              <div className="icon">✉️</div>
              <div>
                <h4>Email</h4>
                <a href={contact.emailHref}>{contact.email}</a>
              </div>
            </div>
            <div className="info-item">
              <div className="icon">🕰️</div>
              <div>
                <h4>Mandir Timings</h4>
                <p>
                  Mon – Fri: {timings[0].time.replace("  |  ", ", ")}<br />
                  Sat &amp; Sun: {timings[1].time.replace("  |  ", ", ")}
                </p>
              </div>
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <h3>Send Us a Message</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input type="text" id="name" name="name" value={form.name} onChange={update} required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" value={form.phone} onChange={update} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input type="email" id="email" name="email" value={form.email} onChange={update} required />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Enquiry Type</label>
              <select id="subject" name="subject" value={form.subject} onChange={update}>
                {enquiryTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="message" value={form.message} onChange={update} required />
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
            <p className="form-note">Submitting opens your email app with this message ready to send.</p>
          </form>
        </div>
      </section>

      {/* Donate */}
      <section className="section section-dark" id="donate">
        <div className="container">
          <SectionTitle
            eyebrow="Daan & Seva"
            title="Support the Mandir"
            text="Your donations keep the lamps lit — daily puja, festivals, prasad, maintenance and community programs all depend on the support of devotees."
            light
          />
          <div className="grid grid-3">
            {donations.map((d) => <InfoCard key={d.title} {...d} />)}
          </div>
          <p className="timings-note" style={{ marginTop: "2.5rem" }}>
            For bank transfer details or to donate in person, please call{" "}
            <a href={contact.phoneHref} style={{ color: "var(--gold-light)" }}>{contact.phone}</a> or email{" "}
            <a href={contact.emailHref} style={{ color: "var(--gold-light)" }}>{contact.email}</a>.
          </p>
        </div>
      </section>

      {/* Map */}
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="Find Us" title="Location" />
          <div className="map reveal">
            <iframe
              src={contact.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map to ${contact.shortName}, ${contact.addressShort}`}
            />
          </div>
        </div>
      </section>
    </>
  );
}
