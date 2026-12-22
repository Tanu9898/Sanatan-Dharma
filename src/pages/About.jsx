import PageBanner from "../components/PageBanner";
import SectionTitle from "../components/SectionTitle";
import { InfoCard, CTA } from "../components/Cards";
import { images, mission, deities, values } from "../data/siteData";

export default function About() {
  return (
    <>
      <PageBanner title="About Us" subtitle="सत्यम् शिवम् सुन्दरम्" hindi />

      {/* Our story */}
      <section className="section">
        <div className="container grid grid-2">
          <div className="about-text reveal">
            <span className="eyebrow">Our Story</span>
            <h2>Australian Sanatan Dharma Association INC</h2>
            <p>
              The Australian Sanatan Dharma Association INC was founded by a group of devoted families in Western
              Sydney who wished to create a place where Bhagwan Shiva could be worshipped in the traditional way, and
              where our children could grow up connected to their roots.
            </p>
            <p>
              What started as small satsangs and kirtans in family homes has grown into the Shiv Mandir at
              Toongabbie — a peaceful place of worship that welcomes devotees from all backgrounds, every day of the
              week.
            </p>
            <p>
              The Association is a registered not-for-profit incorporated body, run entirely by volunteers and
              supported by the donations and seva of the community.
            </p>
          </div>
          <div className="about-img reveal">
            <img src={images.garbhagriha} alt="Shivling in the garbhagriha of Shiv Mandir Toongabbie" />
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section section-alt">
        <div className="container">
          <SectionTitle eyebrow="Purpose" title="Our Mission & Vision" />
          <div className="grid grid-3">
            {mission.map((m) => <InfoCard key={m.title} {...m} />)}
          </div>
        </div>
      </section>

      {/* Deities */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Darshan"
            title="Deities of the Mandir"
            text="The presiding deity of the mandir is Bhagwan Shiva in the form of the sacred Shivling, accompanied by his divine family."
          />
          <div className="grid grid-2">
            <div className="about-img reveal">
              <img src={images.altar} alt="Deities of the mandir decorated with flowers" />
            </div>
            <div className="about-text reveal">
              <ul className="check-list">
                {deities.map((d) => (
                  <li key={d.name}>
                    <strong>{d.name}</strong> — {d.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-dark">
        <div className="container">
          <SectionTitle eyebrow="What We Stand For" title="Our Core Values" light />
          <div className="grid grid-4">
            {values.map((v) => <InfoCard key={v.title} {...v} className="value" />)}
          </div>
        </div>
      </section>

      <CTA
        title="Become a Volunteer"
        text="Help with festivals, kitchen seva, cleaning, decoration or children's classes. Every hand makes a difference."
        buttonText="Get Involved"
        to="/contact"
      />
    </>
  );
}
