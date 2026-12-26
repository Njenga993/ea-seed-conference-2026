// pages/Sponsorship.tsx
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageSeo, { conferenceEvent } from "../components/page/PageSeo";
import { Closing, Head, HeldNote, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Pill, Rise } from "../components/ui/Motion";
import { PHONE, PHONE_HREF } from "../data/contact";
import { EVENT_HELD } from "../data/edition";
import photo from "../assets/event/hero-dancing.webp";

const EMAIL = "sponsorship@eaindigenousseedconference.org";
const INQUIRY = `mailto:${EMAIL}?subject=${encodeURIComponent("Sponsorship inquiry, EA-ISC")}`;

type Cell = boolean | string;
interface Row {
  benefit: string;
  platinum: Cell;
  gold: Cell;
  silver: Cell;
  bronze: Cell;
}
type Tier = "platinum" | "gold" | "silver" | "bronze";
const tiers: Tier[] = ["platinum", "gold", "silver", "bronze"];

const packages = [
  {
    tier: "Platinum",
    price: "USD 25,000",
    badge: "Limited to 3",
    benefits: [
      "Premium logo placement on all conference materials (website, program, banners)",
      "15-minute keynote speaking slot in main plenary",
      "Full-page advertisement in conference program",
      "Exclusive branded lounge with signage",
      "20 complimentary registrations",
      "VIP networking dinner with 4 seats",
      "Logo on attendee lanyards and conference bags",
      "Dedicated social media promotion (5 posts)",
      "Post-conference attendee list (opt-in)",
      "Recognition in opening and closing ceremonies",
      "Priority exhibition booth placement (prime location)",
      "Video testimonial featured on conference website",
    ],
  },
  {
    tier: "Gold",
    price: "USD 15,000",
    badge: "Limited to 5",
    benefits: [
      "Prominent logo placement on conference materials",
      "10-minute speaking slot in breakout session",
      "Half-page advertisement in conference program",
      "12 complimentary registrations",
      "VIP networking dinner with 2 seats",
      "Logo on conference bags",
      "Dedicated social media promotion (3 posts)",
      "Post-conference attendee list (opt-in)",
      "Recognition in opening ceremony",
      "Standard exhibition booth",
    ],
  },
  {
    tier: "Silver",
    price: "USD 10,000",
    badge: "Limited to 8",
    benefits: [
      "Logo placement on conference website and program",
      "Quarter-page advertisement in conference program",
      "8 complimentary registrations",
      "Networking dinner with 1 seat",
      "Social media promotion (2 posts)",
      "Post-conference attendee list (opt-in)",
      "Standard exhibition booth",
      "Name recognition in conference materials",
    ],
  },
  {
    tier: "Bronze",
    price: "USD 5,000",
    badge: "Open",
    benefits: [
      "Logo placement on conference website",
      "6 complimentary registrations",
      "Social media promotion (1 post)",
      "Name recognition in conference program",
      "Standard exhibition booth",
    ],
  },
];

const additionalOpportunities = [
  {
    title: "Gala Dinner Sponsor",
    price: "USD 8,000",
    description:
      "Sponsor the official conference gala dinner, including branding at the venue, speaking remarks, and recognition during the event.",
    benefits: [
      "Exclusive naming rights for the gala dinner",
      "5-minute speaking remarks",
      "Logo on all gala dinner materials",
      "Dedicated social media promotion",
      "8 complimentary tickets to the gala",
    ],
  },
  {
    title: "Coffee Break Sponsor",
    price: "USD 3,500",
    description:
      "Sponsor daily coffee breaks with branded napkins and signage at refreshment stations.",
    benefits: [
      "Signage at all coffee break stations",
      "Logo on refreshment napkins",
      "Recognition in conference program",
      "Social media acknowledgment",
      "2 complimentary registrations",
    ],
  },
  {
    title: "Conference Bag Sponsor",
    price: "USD 5,000",
    description:
      "Provide branded conference bags distributed to all attendees.",
    benefits: [
      "Logo on all conference bags",
      "Insert material (flyer/brochure) in each bag",
      "Recognition in conference program",
      "Social media promotion",
      "4 complimentary registrations",
    ],
  },
  {
    title: "Lanyard & Badge Sponsor",
    price: "USD 4,000",
    description:
      "Sponsor attendee lanyards and badges with prominent branding.",
    benefits: [
      "Logo on all attendee lanyards",
      "Logo on all name badges",
      "Recognition in conference program",
      "Social media acknowledgment",
      "4 complimentary registrations",
    ],
  },
  {
    title: "Wi-Fi Sponsor",
    price: "USD 3,000",
    description: "Sponsor conference Wi-Fi with branded login portal page.",
    benefits: [
      "Branded Wi-Fi login page",
      "Logo on all conference materials",
      "Social media acknowledgment",
      "2 complimentary registrations",
    ],
  },
  {
    title: "In-Kind Sponsor",
    price: "Custom",
    description:
      "Contribute goods or services (catering, printing, AV equipment, etc.) in exchange for sponsorship benefits.",
    benefits: [
      "Custom sponsorship package based on contribution value",
      "Logo placement on conference materials",
      "Recognition in program",
      "Complimentary registrations based on value",
    ],
  },
];

const whySponsor = [
  {
    title: "Network with Decision Makers",
    description:
      "Connect with over 500 attendees including policymakers, researchers, farmers' organizations, and development partners from across Eastern Africa.",
  },
  {
    title: "Global Visibility",
    description:
      "Showcase your brand to an international audience committed to seed sovereignty, agrobiodiversity, and sustainable agriculture.",
  },
  {
    title: "Thought Leadership",
    description:
      "Position your organization as a leader in indigenous seed systems and agricultural development.",
  },
  {
    title: "Partnership Opportunities",
    description:
      "Forge new partnerships with like-minded organizations and stakeholders in the seed sector.",
  },
  {
    title: "Market Exposure",
    description:
      "Reach key market players and potential clients in the agricultural development space.",
  },
  {
    title: "CSR Impact",
    description:
      "Demonstrate commitment to sustainable development and indigenous knowledge preservation.",
  },
];

const benefitMatrix: Row[] = [
  {
    benefit: "Logo on Conference Website",
    platinum: true,
    gold: true,
    silver: true,
    bronze: true,
  },
  {
    benefit: "Logo in Conference Program",
    platinum: true,
    gold: true,
    silver: true,
    bronze: false,
  },
  {
    benefit: "Logo on Conference Banners",
    platinum: true,
    gold: true,
    silver: false,
    bronze: false,
  },
  {
    benefit: "Speaking Opportunity",
    platinum: "Keynote (15 min)",
    gold: "Breakout (10 min)",
    silver: false,
    bronze: false,
  },
  {
    benefit: "Advertisement in Program",
    platinum: "Full Page",
    gold: "Half Page",
    silver: "Quarter Page",
    bronze: false,
  },
  {
    benefit: "Complimentary Registrations",
    platinum: "20",
    gold: "12",
    silver: "8",
    bronze: "6",
  },
  {
    benefit: "Exhibition Booth",
    platinum: "Premium",
    gold: "Standard",
    silver: "Standard",
    bronze: "Standard",
  },
  {
    benefit: "Social Media Promotion",
    platinum: "5 posts",
    gold: "3 posts",
    silver: "2 posts",
    bronze: "1 post",
  },
  {
    benefit: "VIP Networking Dinner",
    platinum: "4 seats",
    gold: "2 seats",
    silver: "1 seat",
    bronze: false,
  },
  {
    benefit: "Post-Conference Attendee List",
    platinum: true,
    gold: true,
    silver: true,
    bronze: false,
  },
];

const show = (c: Cell) => (c === true ? "Yes" : c === false ? <span className="no">No</span> : c);

const Sponsorship = () => {
  const [at, setAt] = useState(0);
  const pkg = packages[at];

  return (
    <>
      <PageSeo
        title="Sponsorship"
        description="Sponsorship packages of EA-ISC 2026 from Bronze to Platinum, compared side by side, with additional opportunities for partners."
        keywords="sponsorship, partners, EA-ISC 2026, seed sovereignty, conference sponsor, Nairobi"
        path="/sponsorship"
        data={conferenceEvent}
      />
      <Page>
        <PageHero
          name="Sponsorship"
          photo={photo}
          alt="Delegates dancing together in the auditorium"
          focus="50% 35%"
          title="Put your name"
          soft="behind the seed"
          tag="2026 deadline: 15 August"
          lead="Partner with us to advance seed sovereignty and indigenous knowledge across Eastern Africa, with a package tailored to your organization's goals."
        >
          <Pill href="#packages">Compare the packages</Pill>
          <Pill tone="clear" href={INQUIRY}>Email the sponsorship team</Pill>
        </PageHero>
        <HeldNote>The packages below are those of the 2026 edition.</HeldNote>

        <section className="wrap sec">
          <Head text="Why" soft="sponsor">
            Join the premier gathering of seed sector stakeholders in Eastern Africa and position your organization at the forefront of seed sovereignty discussions.
          </Head>
          <div className="mosaic mosaic--six">
            {whySponsor.map((w, i) => (
              <Rise key={w.title} delay={(i % 3) * 0.08}>
                <h3>{w.title}</h3>
                <p>{w.description}</p>
              </Rise>
            ))}
          </div>
        </section>

        <section className="wrap sec sec--tight" id="packages">
          <Head text="Four" soft="packages">Choose a level to see everything it includes.</Head>
          <div className="tiers">
            <div className="tiers__pick" role="group" aria-label="Sponsorship packages">
              {packages.map((p, i) => (
                <button key={p.tier} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
                  {i === at && <motion.i layoutId="tier" transition={{ type: "spring", stiffness: 320, damping: 34 }} />}
                  <span>{p.tier}</span>
                  <strong>{p.price}</strong>
                  <em>{p.badge}</em>
                </button>
              ))}
            </div>
            <div className="tiers__what" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={pkg.tier} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.28 }}>
                  <h3>{pkg.tier}</h3>
                  <Ticks items={pkg.benefits} two />
                  <Pill tone="green" href={INQUIRY}>Ask about {pkg.tier}</Pill>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section className="wrap sec sec--tight">
          <Head text="Side" soft="by side" />
          <Rise className="table">
            <table>
              <thead>
                <tr>
                  <th scope="col">Benefit</th>
                  {packages.map((p, i) => (
                    <th scope="col" key={p.tier} className={i === at ? "is-on" : ""}>
                      <button type="button" onClick={() => setAt(i)}>{p.tier}</button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {benefitMatrix.map((r) => (
                  <tr key={r.benefit}>
                    <th scope="row">{r.benefit}</th>
                    {tiers.map((t, i) => (
                      <td key={t} className={i === at ? "is-on" : ""}>{show(r[t])}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Rise>
        </section>

        <section className="sec sec--tight">
          <div className="wrap">
            <Head text="More ways" soft="to take part">Smaller sponsorships that can stand alone or be added to a package.</Head>
          </div>
          <ul className="reel" tabIndex={0} aria-label="Additional sponsorship opportunities">
            {additionalOpportunities.map((o) => (
              <li key={o.title}>
                <h3>{o.title}</h3>
                <strong>{o.price}</strong>
                <p>{o.description}</p>
                <Ticks items={o.benefits} />
              </li>
            ))}
          </ul>
        </section>

        <Closing
          text={EVENT_HELD ? "Sponsor" : "Become"}
          soft={EVENT_HELD ? "the next one" : "a sponsor"}
          actions={
            <>
              <Pill href={INQUIRY}>Send an inquiry</Pill>
              <Pill tone="clear" href={PHONE_HREF}>Call {PHONE}</Pill>
            </>
          }
        >
          Contact our sponsorship team to discuss customized packages, invoice requests, or any questions about sponsorship opportunities. We respond within 24 hours.
        </Closing>
      </Page>
    </>
  );
};

export default Sponsorship;
