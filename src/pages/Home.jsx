import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import { InfoCard, FestivalCard, CTA } from "../components/Cards";
import { images, homeServices, timings, homeFestivals, gallery } from "../data/siteData";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <p className="mantra hindi">॥ हर हर महादेव ॥</p>
          <h1>Welcome to Shiv Mandir, Toongabbie</h1>
          <p>
            Australian Sanatan Dharma Association INC — a sacred home for devotees of Bhagwan Shiva and for all
            who follow the eternal path of Sanatan Dharma in Sydney.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn btn-primary">Poojas &amp; Services</Link>
            <Link to="/contact" className="btn btn-outline">Plan Your Visit</Link>
          </div>
        </div>
      </section>

      {/* About intro */}
      <section className="section">
        <div className="container grid grid-2">
          <div className="about-img reveal">
            <img src={images.shringar} alt="Shivling adorned with flowers and garlands at Shiv Mandir Toongabbie" />
          </div>
          <div className="about-text reveal">
            <span className="eyebrow">About the Mandir</span>
            <h2>A Spiritual Home for the Community</h2>
            <p>
              The Australian Sanatan Dharma Association INC (Shiv Mandir) is a not-for-profit, community-run Hindu
              temple in Toongabbie, Western Sydney. Our mandir is devoted to Bhagwan Shiva, with daily worship of
              Maa Parvati, Shri Ganesh and other deities.
            </p>
            <p>
              Our purpose is simple: to preserve and share the timeless values of Sanatan Dharma — devotion,
              service, truth and compassion — and to pass this heritage on to the next generation growing up in
              Australia.
            </p>
            <ul className="check-list">
              <li>Daily puja, abhishek and aarti</li>
              <li>Festivals celebrated together as one family</li>
              <li>Sanskaar poojas performed by experienced Pandit ji</li>
              <li>Open to everyone — all are welcome</li>
            </ul>
            <br />
            <Link to="/about" className="btn btn-primary">Read More</Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle
            eyebrow="What We Offer"
            title="Temple Services"
            text="From daily worship to life's most important ceremonies, the mandir is here to serve you and your family."
          />
          <div className="grid grid-4">
            {homeServices.map((s) => <InfoCard key={s.title} {...s} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link to="/services" className="btn btn-primary">View All Poojas</Link>
          </div>
        </div>
      </section>

      {/* Timings */}
      <section className="section section-dark">
        <div className="container">
          <SectionTitle eyebrow="Darshan" title="Mandir Timings" light />
          <div className="timings reveal">
            {timings.map((t) => (
              <div className="timing-row" key={t.day}>
                <strong>{t.day}</strong>
                <span>{t.time}</span>
              </div>
            ))}
            <p className="timings-note">Timings may change on festival days. Please call us before visiting.</p>
          </div>
        </div>
      </section>

      {/* Festivals */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Celebrations"
            title="Major Festivals"
            text="Every festival at the mandir is a celebration of faith, culture and community. Come with family and friends."
          />
          <div className="grid grid-3">
            {homeFestivals.map((f) => <FestivalCard key={f.title} {...f} />)}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle eyebrow="Darshan" title="Divine Glimpses" />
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

      {/* Quote */}
      <section className="section section-dark">
        <div className="container quote reveal">
          <p className="hindi">
            ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् ।<br />
            उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात् ॥
          </p>
          <p>
            We worship the three-eyed Lord Shiva, who nourishes all beings. May He free us from the bondage of death
            and lead us to immortality. — Maha Mrityunjaya Mantra
          </p>
        </div>
      </section>

      <CTA
        title="Support Your Mandir"
        text="The mandir runs entirely on the generosity of devotees. Your daan helps with daily puja, festivals, maintenance and community programs."
        buttonText="Donate / Seva"
        to="/contact#donate"
      />
    </>
  );
}
