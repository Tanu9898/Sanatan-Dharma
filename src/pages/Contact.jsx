import { useState } from "react";
import PageBanner from "../components/PageBanner";
import SectionTitle from "../components/SectionTitle";
import Timetable from "../components/Timetable";
import { contact, donations } from "../data/siteData";

const enquiryTypes = ["General enquiry", "Pooja booking", "Donation", "Volunteering", "Festival sponsorship"];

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
      <PageBanner title="Contact Us" variant="contact" />

      {/* Details + form */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div className="reveal">
            <SectionTitle
              kicker="Get in Touch"
              title={contact.name}
              text="For pooja bookings, donations or general enquiries, please call, email or use the form."
            />
            <dl className="contact-details">
              <dt>Address</dt>
              <dd>
                <a href={contact.mapLink} target="_blank" rel="noreferrer">
                  {contact.addressLine1}<br />{contact.addressLine2}
                </a>
              </dd>
              <dt>Phone</dt>
              <dd><a href={contact.phoneHref}>{contact.phone}</a></dd>
              <dt>Email</dt>
              <dd><a href={contact.emailHref}>{contact.email}</a></dd>
            </dl>
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <h3>Send a Message</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full name</label>
                <input type="text" id="name" name="name" value={form.name} onChange={update} required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone</label>
                <input type="tel" id="phone" name="phone" value={form.phone} onChange={update} />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" value={form.email} onChange={update} required />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Enquiry type</label>
              <select id="subject" name="subject" value={form.subject} onChange={update}>
                {enquiryTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" value={form.message} onChange={update} required />
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
            <p className="form-note">This will open your email application with the message ready to send.</p>
          </form>
        </div>
      </section>

      {/* Timings + map */}
      <section className="section section-white">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div className="reveal">
            <SectionTitle kicker="Opening Hours" title="Mandir Timings" />
            <Timetable />
            <p className="small-note">Timings may change on festival days.</p>
          </div>
          <div className="reveal">
            <SectionTitle kicker="Location" title="Finding the Mandir" />
            <div className="map">
              <iframe
                src={contact.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${contact.addressShort}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Donate */}
      <section className="section section-dark" id="donate">
        <div className="container">
          <SectionTitle
            kicker="Daan and Seva"
            title="Support the Mandir"
            text="The mandir relies on the generosity of devotees for daily puja, festivals, prasad and maintenance."
          />
          <div className="grid-3">
            {donations.map((d) => (
              <div className="donate-box reveal" key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "2.5rem", color: "#e0d2c2" }}>
            For bank transfer details, or to donate in person, please call{" "}
            <a href={contact.phoneHref} style={{ color: "#fff", fontWeight: 600 }}>{contact.phone}</a> or email{" "}
            <a href={contact.emailHref} style={{ color: "#fff", fontWeight: 600 }}>{contact.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
