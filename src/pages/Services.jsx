import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import SectionTitle from "../components/SectionTitle";
import { ServiceList, FestivalList, TextColumn, CTA } from "../components/Cards";
import { images, templePoojas, sanskaars, festivals, programs, contact } from "../data/siteData";

export default function Services() {
  return (
    <>
      <PageBanner title="Poojas & Festivals" variant="services" />

      {/* Temple poojas */}
      <section className="section">
        <div className="container">
          <SectionTitle
            kicker="At the Mandir"
            title="Temple Poojas"
            text="Poojas are performed by the mandir's Pandit ji. Please book in advance by phone or email."
          />
          <ServiceList items={templePoojas} />
        </div>
      </section>

      {/* Sanskaar */}
      <section className="section section-white">
        <div className="container grid-2">
          <img className="photo reveal" src={images.shivParvati} alt="Murti of Shiva and Parvati seated on Nandi" />
          <div className="prose reveal">
            <span className="kicker">Sanskaar Ceremonies</span>
            <h2>At the Mandir or at Home</h2>
            <p>
              Pandit ji performs sanskaars and family ceremonies according to Vedic tradition, at the mandir or at
              your home in Sydney.
            </p>
            <ul className="list-2col" style={{ margin: "1.5rem 0 2rem" }}>
              {sanskaars.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <Link to="/contact" className="btn btn-primary">Book a Ceremony</Link>
          </div>
        </div>
      </section>

      {/* Festivals */}
      <section className="section">
        <div className="container">
          <SectionTitle
            kicker="Calendar"
            title="Festivals Through the Year"
            text="Dates follow the Hindu Panchang and change every year. Exact dates are announced before each festival."
          />
          <FestivalList items={festivals} />
        </div>
      </section>

      {/* Programs */}
      <section className="section section-tint">
        <div className="container">
          <SectionTitle kicker="Community" title="Regular Programs" />
          <div className="grid-4">
            {programs.map((p) => <TextColumn key={p.title} {...p} />)}
          </div>
        </div>
      </section>

      <CTA
        title="Book a Pooja"
        text={`Call ${contact.phone} or send us a message. We will help you with the date, samagri and dakshina.`}
        buttonText="Contact Us"
        to="/contact"
      />
    </>
  );
}
