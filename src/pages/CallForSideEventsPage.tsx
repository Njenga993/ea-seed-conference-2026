// pages/CallForSideEventsPage.tsx
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import PageSeo, { conferenceEvent } from "../components/page/PageSeo";
import { Closing, Facts, Head, HeldNote, Numbers, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Pill, Rise, ScrollText } from "../components/ui/Motion";
import { confirmedSideEvents } from "../data/sideEvents";
import { EVENT_HELD } from "../data/edition";
import photo from "../assets/pages/tasting.webp";

const APPLY = "https://docs.google.com/forms/d/e/1FAIpQLSdUDLfN291bFxb4ybfMqzb1Lqvz0ywEpvO43rPr8ZbVGdHqiA/viewform";
const DELEGATES = "https://docs.google.com/forms/d/e/1FAIpQLScXE_pElTxbyW1ldeVHAetgplwecHxrdHHCSYzY3P_-Onrn4A/viewform";
const EMAIL = "sideevents@eaindigenousseedconference.org";

const included = [
  "Exclusive use of a 50-seat conference room",
  "Full audio-visual setup: projector, screen, microphones, PA",
  "20 full conference passes (access to all sessions)",
  "Complimentary exhibition booth, all 4 conference days",
  "Listing in the official conference programme",
  "Accommodation of delegates in standard accommodation facilities",
  "Logo displayed on conference digital signage and website",
  "Dedicated EA-ISC 2026 coordination team support",
];

const benefits = [
  { title: "50-seat dedicated venue", text: "Your side event takes place in a professionally set-up 50-seat conference room, fully equipped, staffed, and ready for your audience." },
  { title: "Free exhibition space", text: "Every side event organiser receives a complimentary exhibition booth for all 4 conference days, a USD 500 value included at no extra cost." },
  { title: "Programme listing", text: "Your side event is listed in the official EA-ISC 2026 conference programme, on digital signage, and on the conference website." },
  { title: "Dedicated promotion", text: "We promote your session to all registered attendees via email, social media, and the conference app ahead of the event." },
  { title: "Networking access", text: "Side event organisers receive 2 full conference passes, granting access to all plenary sessions, thematic tracks, and networking events." },
];

const organisers = [
  "Research institutions and universities",
  "International NGOs and development agencies",
  "Government ministries and agencies",
  "Seed companies and agri-businesses",
  "Farmer networks and cooperatives",
  "Civil society and advocacy groups",
  "AgriTech and digital innovation firms",
  "Foundations and philanthropic organisations",
];

const kinds = [
  { title: "Thematic workshops", text: "Run a focused, participatory workshop on a topic central to indigenous seed systems: policy, agronomy, gender, climate, or nutrition." },
  { title: "Roundtables and dialogues", text: "Convene a multi-stakeholder dialogue around a pressing issue, bringing together farmers, scientists, policymakers, and civil society." },
  { title: "Product or research launches", text: "Use the conference platform to launch a new publication, tool, dataset, product, or research initiative to a regional expert audience." },
  { title: "Training and capacity building", text: "Deliver a hands-on training session: seed identification, agro-ecological practices, digital tools, or organisational capacity." },
  { title: "Film screenings and showcases", text: "Screen a documentary, multimedia piece, or community-produced visual story related to seeds, food sovereignty, or farming traditions." },
  { title: "Network or coalition meetings", text: "Host a closed or open meeting of your network, project consortium, or regional coalition, with full AV and streaming support." },
];

const CallForSideEventsPage = () => {
  const [at, setAt] = useState<number | null>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const event = at === null ? null : confirmedSideEvents[at];

  useEffect(() => {
    if (at !== null && !sheet.current?.open) sheet.current?.showModal();
    sheet.current?.scrollTo(0, 0);
  }, [at]);

  return (
    <>
      <PageSeo
        title="Side events"
        description="The side events of the 1st Eastern Africa Indigenous Seed Conference: who organised them, what they were about, and what hosting one included."
        keywords="side events, EA-ISC 2026, seed sovereignty, farmer-managed seed systems, Nairobi"
        path="/call-for-sideevents"
        data={conferenceEvent}
      />
      <Page>
        <PageHero
          name="Side events"
          tall
          photo={photo}
          alt="Four people taste and compare products at an exhibition stand"
          focus="50% 40%"
          title="Smaller rooms,"
          soft="sharper talk"
          tag="Nairobi, 17–20 November 2026"
          lead={
            EVENT_HELD
              ? `Alongside the main programme, partners ran sessions of their own. ${confirmedSideEvents.length} are listed here, with what each one set out to do.`
              : "Host your own session at the 1st Eastern Africa Indigenous Seed Conference: a 50-seat venue with full audio-visual equipment, live streaming support and a complimentary exhibition booth."
          }
          card={
            <>
              <h2>Hosting in 2026</h2>
              <Facts items={[{ label: "Fee", value: "USD 10,000" }, { label: "Room", value: "50 seats" }, { label: "Booth", value: "Included, 4 days" }]} />
            </>
          }
        >
          <Pill href="#events">See the side events</Pill>
          {EVENT_HELD ? <Pill tone="clear" to="/livestream">Watch the recordings</Pill> : <Pill tone="clear" href="#package">Host one</Pill>}
        </PageHero>
        <HeldNote />

        <section className="wrap sec" id="events">
          <Head text="The side" soft="events">Choose one to read what it was about and who organised it.</Head>
          <ul className="posters">
            {confirmedSideEvents.map((e, i) => (
              <motion.li key={e.title} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.2, 0.75, 0.2, 1] }}>
                <button type="button" onClick={() => setAt(i)} aria-haspopup="dialog">
                  <span className="posters__img"><img src={e.poster} alt="" loading="lazy" width="1500" height="500" /></span>
                  <span className="posters__text">
                    <strong>{e.title}</strong>
                    <span>{e.organisers}</span>
                    <em>Read more</em>
                  </span>
                </button>
              </motion.li>
            ))}
          </ul>
        </section>

        <section className="wrap sec sec--tight" id="package">
          <Head text="An invitation to" soft="lead" />
          <div className="split">
            <ScrollText text="Side events offer a dedicated space, separate from the main conference programme, to convene your community, launch new work, run a focused workshop, or spark a regional dialogue." />
            <Rise>
              <p>
                The EA-ISC 2026 Organising Committee invited organisations, networks, and institutions to propose and host a side event during the 1st
                Eastern Africa Indigenous Seed Conference, from 17th to 20th November 2026 at the Catholic University of Eastern Africa, Nairobi, Kenya.
              </p>
              <p>With a 50-seat room, professional AV, and live streaming support, a session can reach both the conference floor and a global audience simultaneously.</p>
            </Rise>
          </div>
          <Numbers
            items={[
              { to: 50, label: "Seats per side event" },
              { to: 500, suffix: "+", label: "Conference attendees" },
              { to: 20, suffix: "+", label: "Countries represented" },
              { to: 4, label: "Conference days" },
            ]}
          />
        </section>

        <section className="wrap sec sec--tight">
          <div className="price">
            <div className="price__tag">
              <p>Side event fee</p>
              <strong><small>USD</small> 10,000</strong>
              <p>Per organiser, one side event slot. A free exhibition booth is included for all 4 conference days, a USD 500 value at no extra cost.</p>
              {EVENT_HELD ? <Pill tone="green" to="/contact">Ask about the next one</Pill> : <Pill tone="green" href={APPLY} blank>Apply to host</Pill>}
            </div>
            <div className="price__list">
              <h2>What was in the package</h2>
              <Ticks items={included} />
            </div>
          </div>
          {!EVENT_HELD && (
            <div className="strip">
              <div>
                <h3>Already a confirmed side event organiser?</h3>
                <p>Register the 20 delegates who will receive complimentary conference passes with your side event package. Please submit all names through the form so we can prepare their badges and access.</p>
              </div>
              <Pill tone="green" href={DELEGATES} blank>Register your 20 delegates</Pill>
            </div>
          )}
        </section>

        <section className="wrap sec sec--tight">
          <Head text="Why host" soft="a side event">Everything that comes with taking the lead.</Head>
          <div className="mosaic">
            {benefits.map((b, i) => (
              <Rise key={b.title} delay={(i % 3) * 0.08}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Rise>
            ))}
          </div>
        </section>

        <section className="wrap sec sec--tight split split--top">
          <div>
            <Head text="Who can" soft="host" />
            <p>Proposals are welcome from any organisation working in or alongside the seed, food, agriculture, or conservation sectors.</p>
          </div>
          <Ticks items={organisers} two />
        </section>

        <section className="wrap sec sec--tight">
          <Head text="What it" soft="can be">
            These are the most common formats, but creative and participatory proposals that go beyond the conventional session are encouraged.
          </Head>
          <ul className="rows">
            {kinds.map((k, i) => (
              <li key={k.title}>
                <Rise delay={(i % 2) * 0.08}>
                  <h3>{k.title}</h3>
                  <p>{k.text}</p>
                </Rise>
              </li>
            ))}
          </ul>
        </section>

        <Closing
          text="Ready to lead"
          soft="a conversation?"
          actions={
            <>
              {EVENT_HELD ? <Pill to="/contact">Ask about the next one</Pill> : <Pill href={APPLY} blank>Open the application form</Pill>}
              <Pill tone="clear" href={`mailto:${EMAIL}`}>Email the side events team</Pill>
            </>
          }
        >
          {EVENT_HELD
            ? "Tell us what you would like to convene next time, and we will keep you in mind when the next edition opens."
            : "Complete the online form with your organisation details, a description of your session, and any specific requirements. The team reviews every application and responds within 5 working days. Slots are limited, so apply early."}
        </Closing>

        <dialog ref={sheet} className="ea sheet" aria-labelledby="sheet-title" onClose={() => setAt(null)} onClick={(e) => e.target === e.currentTarget && sheet.current?.close()}>
          {event && at !== null && (
            <div className="sheet__in">
              <img src={event.poster} alt={`Poster for ${event.title}`} width="1500" height="500" />
              <div className="sheet__text">
                <h2 id="sheet-title">{event.title}</h2>
                <p className="sheet__by">{event.organisers}</p>
                {event.description.map((p) => <p key={p}>{p}</p>)}
              </div>
              <div className="sheet__bar">
                <button type="button" onClick={() => setAt((at + confirmedSideEvents.length - 1) % confirmedSideEvents.length)}>Previous</button>
                <button type="button" onClick={() => setAt((at + 1) % confirmedSideEvents.length)}>Next</button>
                <button type="button" onClick={() => sheet.current?.close()}>Close</button>
              </div>
            </div>
          )}
        </dialog>
      </Page>
    </>
  );
};

export default CallForSideEventsPage;
