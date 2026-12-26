// pages/RegistrationAbstractPage.tsx
import PageSeo, { conferenceEvent } from "../components/page/PageSeo";
import { Closing, Facts, Head, HeldNote, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Pill, Rise } from "../components/ui/Motion";
import { EVENT_HELD } from "../data/edition";
import photo from "../assets/event/auditorium.webp";

const EMAIL = "registration@eaindigenousseedconference.org";

const fees = [
  { name: "African and international delegates", price: 200, tone: "green", items: ["Access to all conference sessions", "Conference materials and resources", "Lunch and refreshments", "Networking opportunities"] },
  { name: "Farmers", price: 150, tone: "gold", items: ["Access to all conference sessions", "Farm-focused workshops", "Conference materials", "Lunch and refreshments"] },
  { name: "Virtual participants", price: 100, tone: "mist", items: ["Live streaming of all sessions", "Virtual networking rooms", "Digital conference materials", "Q&A participation"] },
];

const data = {
  ...conferenceEvent,
  offers: fees.map((f) => ({
    "@type": "Offer",
    name: f.name,
    price: String(f.price),
    priceCurrency: "USD",
    availability: EVENT_HELD ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    url: "https://eaindigenousseedconference.org/registration-abstract",
  })),
};

const RegistrationPage = () => (
  <>
    <PageSeo
      title="Registration"
      description="Registration options for the 1st Eastern Africa Indigenous Seed Conference 2026: delegates, farmers and virtual participants, with optional field excursion and gala dinner."
      keywords="registration, conference fees, delegates, farmers, virtual participation, EA-ISC 2026"
      path="/registration-abstract"
      data={data}
    />
    <Page>
      <PageHero
        name="Registration"
        photo={photo}
        alt="The whole auditorium on its feet between rows of red seats"
        focus="50% 60%"
        title="A seat"
        soft="for everyone"
        tag="Nairobi, 17–20 November 2026"
        lead={
          EVENT_HELD
            ? "In person or online, as a farmer or as a delegate: these were the ways to take part in the region's first gathering on seed sovereignty and farmer-managed seed systems."
            : "Secure your place at the region's premier gathering on seed sovereignty and farmer-managed seed systems."
        }
      >
        {EVENT_HELD ? <Pill to="/livestream">Watch the sessions</Pill> : <Pill to="/register">Register now</Pill>}
      </PageHero>
      <HeldNote>Registration is closed. The options below are those of the 2026 edition.</HeldNote>

      <section className="wrap sec">
        <Head text="Choose how" soft="you take part">
          {EVENT_HELD ? "One fee for each way of joining." : "Select the registration type that best suits your needs. Early registration is encouraged due to limited capacity."}
        </Head>
        <div className="fees">
          {fees.map((f, i) => (
            <Rise key={f.name} className={`fee fee--${f.tone}`} delay={i * 0.1}>
              <h3>{f.name}</h3>
              <strong><small>USD</small> {f.price}</strong>
              <Ticks items={f.items} />
              {!EVENT_HELD && <Pill tone={f.tone === "green" ? "gold" : "green"} to="/register">Register</Pill>}
            </Rise>
          ))}
        </div>
        <Rise className="addons">
          <h3>Optional add-ons</h3>
          <Facts
            items={[
              { label: "Field excursion: visit local agricultural projects", value: "USD 50" },
              { label: "Gala dinner: formal networking dinner event", value: "USD 100" },
            ]}
          />
          <p>Add-ons can only be purchased with a main registration type.</p>
        </Rise>
      </section>

      <Closing
        text="Need help with"
        soft="registration?"
        actions={
          <>
            <Pill href={`mailto:${EMAIL}`}>Email the registration team</Pill>
            <Pill tone="clear" to="/faqs">Read the FAQs</Pill>
          </>
        }
      >
        {EVENT_HELD
          ? "Questions about a 2026 registration? Write to the registration team."
          : "Write to the registration team with any question about fees, groups or payment."}
      </Closing>
    </Page>
  </>
);

export default RegistrationPage;
