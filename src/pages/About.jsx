import PageBanner from "../components/PageBanner";
import SectionTitle from "../components/SectionTitle";
import { TextColumn, CTA } from "../components/Cards";
import { images, mission, deities, values } from "../data/siteData";

export default function About() {
  return (
    <>
      <PageBanner title="About Us" />

      {/* Story */}
      <section className="section">
        <div className="container grid-2">
          <div className="prose reveal">
            <span className="kicker">Our Story</span>
            <h2>Australian Sanatan Dharma Association INC</h2>
            <p>
              The Association was started by a group of families in Western Sydney who wanted a place where Bhagwan
              Shiva could be worshipped in the traditional way, and where their children could stay connected to
              their culture.
            </p>
            <p>
              What began as satsangs and kirtans in family homes is now the Shiv Mandir at Toongabbie, open every day
              to devotees of all backgrounds.
            </p>
            <p>
              The Association is an incorporated not-for-profit body. It is run by volunteers and supported by the
              donations and seva of the community.
            </p>
          </div>
          <img className="photo reveal" src={images.garbhagriha} alt="Shivling in the garbhagriha" />
        </div>
      </section>

      {/* Mission */}
      <section className="section section-white">
        <div className="container">
          <SectionTitle kicker="Purpose" title="What We Work Towards" />
          <div className="grid-3">
            {mission.map((m) => <TextColumn key={m.title} {...m} />)}
          </div>
        </div>
      </section>

      {/* Deities */}
      <section className="section">
        <div className="container grid-2">
          <img className="photo reveal" src={images.altar} alt="Deities of the mandir decorated with flowers" />
          <div className="reveal">
            <SectionTitle kicker="Darshan" title="Deities of the Mandir" />
            <ul className="deity-list">
              {deities.map((d) => (
                <li key={d.name}>
                  <strong>{d.name}</strong>
                  <span>{d.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-tint">
        <div className="container">
          <SectionTitle kicker="Our Values" title="The Principles We Follow" />
          <div className="grid-4">
            {values.map((v) => <TextColumn key={v.title} {...v} />)}
          </div>
        </div>
      </section>

      <CTA
        title="Volunteer With Us"
        text="Volunteers help with festivals, the kitchen, cleaning, decoration and children's classes. If you would like to help, please get in touch."
        buttonText="Get in Touch"
        to="/contact"
      />
    </>
  );
}
