import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import SectionTitle from "../components/SectionTitle";
import { InfoCard, FestivalCard, CTA } from "../components/Cards";
import { images, templePoojas, sanskaars, festivals, programs, contact } from "../data/siteData";

export default function Services() {
  return (
    <>
      <PageBanner title="Poojas & Events" subtitle="॥ ॐ नमः शिवाय ॥" hindi variant="services" />

      {/* Temple poojas */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="At the Mandir"
            title="Temple Poojas"
            text="Poojas performed at the mandir by our Pandit ji. Please book in advance by phone or email."
          />
          <div className="grid grid-3">
            {templePoojas.map((p) => <InfoCard key={p.title} {...p} />)}
          </div>
        </div>
      </section>

      {/* Sanskaar */}
      <section className="section section-alt">
        <div className="container grid grid-2">
          <div className="about-img reveal">
            <img src={images.shivParvati} alt="Murti of Shiva and Parvati seated on Nandi" />
          </div>
          <div className="about-text reveal">
            <span className="eyebrow">Sanskaar &amp; Home Services</span>
            <h2>Ceremonies for Every Stage of Life</h2>
            <p>
              Our Pandit ji performs the sixteen sanskaars and other ceremonies according to Vedic tradition — at the
              mandir or at your home in Sydney.
            </p>
            <ul className="check-list">
              {sanskaars.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <br />
            <Link to="/contact" className="btn btn-primary">Book a Pooja</Link>
          </div>
        </div>
      </section>

      {/* Festivals */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Celebrations"
            title="Festivals Through the Year"
            text="Exact dates follow the Hindu Panchang and are announced before each festival. Please contact us for the current year's dates."
          />
          <div className="grid grid-3">
            {festivals.map((f) => <FestivalCard key={f.title} {...f} />)}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="section section-dark">
        <div className="container">
          <SectionTitle eyebrow="Community" title="Regular Programs" light />
          <div className="grid grid-4">
            {programs.map((p) => <InfoCard key={p.title} {...p} />)}
          </div>
        </div>
      </section>

      <CTA
        title="Book a Pooja or Sponsor a Festival"
        text={`Call us on ${contact.phone} or send us a message, and our team will help with dates, samagri and dakshina details.`}
        buttonText="Contact Us"
        to="/contact"
      />
    </>
  );
}
