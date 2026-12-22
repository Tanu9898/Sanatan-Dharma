import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import Timetable from "../components/Timetable";
import { ServiceList, FestivalList, CTA } from "../components/Cards";
import { images, contact, timings, homeServices, homeFestivals, gallery } from "../data/siteData";

export default function Home() {
  const day = new Date().getDay(); // 0 = Sunday, 6 = Saturday
  const today = day === 0 || day === 6 ? timings[1] : timings[0];

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <p className="mantra hindi">ॐ नमः शिवाय</p>
            <h1>Shiv Mandir, Toongabbie</h1>
            <p>
              The Australian Sanatan Dharma Association INC welcomes you to our mandir in Western Sydney, a place of
              daily worship for Bhagwan Shiva and his family.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-saffron">Poojas and Festivals</Link>
              <Link to="/contact" className="btn btn-light">Visit the Mandir</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key info */}
      <div className="info-strip">
        <div className="container">
          <div className="item">
            <h4>Darshan Today</h4>
            <p>{today.time}<br />{today.time2}</p>
          </div>
          <div className="item">
            <h4>Address</h4>
            <p>
              <a href={contact.mapLink} target="_blank" rel="noreferrer">
                {contact.addressLine1}<br />{contact.addressLine2}
              </a>
            </p>
          </div>
          <div className="item">
            <h4>Enquiries</h4>
            <p>
              <a href={contact.phoneHref}>{contact.phone}</a><br />
              <a href={contact.emailHref}>{contact.email}</a>
            </p>
          </div>
        </div>
      </div>

      {/* Welcome */}
      <section className="section">
        <div className="container grid-2">
          <img className="photo reveal" src={images.shringar} alt="Shivling decorated with flowers and garlands" />
          <div className="prose reveal">
            <span className="kicker">Welcome</span>
            <h2>About the Mandir</h2>
            <p>
              The Shiv Mandir in Toongabbie is run by the Australian Sanatan Dharma Association INC, a not-for-profit
              community organisation. Bhagwan Shiva is worshipped here in the form of the Shivling, together with
              Maa Parvati, Shri Ganesh and Shri Kartikeya.
            </p>
            <p>
              Puja and aarti are performed every day. The mandir also hosts the major Hindu festivals through the
              year and offers sanskaar ceremonies for families. Everyone is welcome to visit.
            </p>
            <Link to="/about" className="text-link">More about us</Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-white">
        <div className="container">
          <div className="head-row">
            <SectionTitle kicker="Services" title="Poojas at the Mandir" />
            <Link to="/services" className="text-link">All poojas</Link>
          </div>
          <ServiceList items={homeServices} />
        </div>
      </section>

      {/* Timings + festivals */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: "start" }}>
          <div className="reveal">
            <SectionTitle kicker="Opening Hours" title="Mandir Timings" />
            <Timetable />
            <p className="small-note">Timings may change on festival days. Please call before visiting.</p>
          </div>
          <div className="reveal">
            <SectionTitle kicker="Calendar" title="Major Festivals" />
            <FestivalList items={homeFestivals} />
            <p className="small-note" style={{ marginTop: "1.5rem" }}>
              <Link to="/services" className="text-link">Full festival calendar</Link>
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section section-white">
        <div className="container">
          <SectionTitle kicker="Gallery" title="Darshan" />
          <div className="gallery">
            {gallery.map((g) => (
              <figure className="reveal" key={g.caption}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <figcaption>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Mantra */}
      <section className="section section-tint">
        <div className="container mantra-block reveal">
          <p className="hindi">
            ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।<br />
            उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥
          </p>
          <p>
            We worship the three-eyed Lord, who is fragrant and who nourishes all beings. May he free us from death,
            as a ripe cucumber is freed from its stem, and not from immortality.
          </p>
          <cite>Maha Mrityunjaya Mantra, Rig Veda 7.59.12</cite>
        </div>
      </section>

      <CTA
        title="Support the Mandir"
        text="The mandir is maintained entirely through the donations and seva of devotees. Your contribution supports daily puja, festivals and community programs."
        buttonText="Make a Donation"
        to="/contact#donate"
      />
    </>
  );
}
