// pages/CallForExhibitorsPage.tsx
import { useState } from "react";
import PageSeo, { conferenceEvent } from "../components/page/PageSeo";
import { Closing, Fold, Head, HeldNote, Numbers, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Drift, Pill, Rise, ScrollText } from "../components/ui/Motion";
import { EVENT_HELD } from "../data/edition";
import photo from "../assets/pages/custodian-wide.webp";
import kunde from "../assets/event/white-kunde.webp";
import visitors from "../assets/event/exhibition-visitors.webp";

const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSeDE4fsJ0gYg0fTU2DTacRym98RoceBscTIc_i3wWweUT03CA/viewform";
const EMAIL = "exhibits@eaindigenousseedconference.org";

const benefits = [
  { title: "Pan-African visibility", text: "Showcase your products, services, or innovations to a curated audience of farmers, researchers, policy-makers, NGOs, and seed custodians drawn from across Eastern Africa and beyond." },
  { title: "Direct networking", text: "Engage face-to-face with decision-makers, agricultural experts, community leaders, and development partners over four immersive conference days." },
  { title: "Brand exposure", text: "Your organisation's logo and profile will appear in the official conference programme, on digital signage, and across our website and social media channels." },
  { title: "Association with seed sovereignty", text: "Align your brand with one of the most important conversations in African agriculture: indigenous seed systems, food security, and climate resilience." },
  { title: "Speaking opportunities", text: "Exhibitors may be invited to host a demo session, participate in a panel, or deliver a short talk to the full conference audience." },
  { title: "Market intelligence", text: "Gain real-time insight into farmer needs, policy developments, and emerging innovations that are shaping the seed sector across the region." },
  { title: "Exhibition awards", text: "Stand out with the chance to be recognised in the EA-ISC 2026 Exhibition Awards, celebrating the most impactful and innovative exhibits." },
  { title: "Media coverage", text: "Benefit from dedicated media coverage, photography, and video documentation of the exhibition, extending your reach long after the event." },
];

const included = [
  "Dedicated booth space for all 4 conference days",
  "Table, chairs, and access to power",
  "2 exhibitor passes with full conference access",
  "Organisation listing in the official conference programme",
  "Logo displayed on conference digital signage",
  "Access to all plenary and thematic sessions",
  "Networking with 500+ attendees from 20+ countries",
  "Eligibility for the EA-ISC 2026 Exhibition Award",
];

const who = [
  "Research institutions and universities",
  "Government agencies and ministries",
  "NGOs and development organisations",
  "AgriTech and digital innovation firms",
  "Farmer cooperatives and associations",
  "Organic and agroecology enterprises",
  "Publishers and knowledge platforms",
];

const what = [
  { title: "Seed varieties and germplasm", text: "Display indigenous, open-pollinated, and improved seed varieties alongside educational materials about their heritage, uses, and conservation methods." },
  { title: "Tools and technologies", text: "Showcase seed-processing equipment, storage innovations, digital platforms, and precision agriculture tools tailored to smallholder farmers." },
  { title: "Research and publications", text: "Share findings, reports, policy briefs, and books that advance knowledge about farmer-managed seed systems and food sovereignty." },
  { title: "Products and value chains", text: "Present food products, artisanal goods, and market innovations built on indigenous seed varieties and local agricultural knowledge." },
  { title: "Community stories and art", text: "Bring cultural expressions, from photography and craft to oral history displays, that honour the farmers and communities who have stewarded seeds for generations." },
  { title: "Programmes and services", text: "Highlight training programmes, certification schemes, financial services, and support networks that empower seed custodians and farming households." },
];

const faqs = [
  { q: "When is the deadline to register as an exhibitor?", a: "Applications are accepted on a rolling basis. We recommend registering before 31 August 2026 to secure your preferred booth location and ensure inclusion in the printed conference programme." },
  { q: "What does the exhibition space include?", a: "Every booth includes a table, chairs, and access to power. Exhibitors are responsible for their own display materials, roll-ups, banners, and product samples." },
  { q: "Can I exhibit without being a conference sponsor?", a: "Yes. Exhibition and sponsorship are separate tracks. You are welcome to exhibit as a standalone participant. Contact us if you are interested in combining exhibition with a sponsorship package." },
  { q: "Is there a reduced rate for community-based organisations?", a: "Community and farmer groups are encouraged to apply. Reach out to our exhibition team directly to discuss any support options that may be available." },
  { q: "What happens after I submit the registration form?", a: "Our exhibition team will review your application and contact you within 5 working days with confirmation, booth allocation details, and payment instructions." },
];

const CallForExhibitorsPage = () => {
  const [open, setOpen] = useState<string | null>(faqs[0].q);
  return (
    <>
      <PageSeo
        title="Exhibitors"
        description="Exhibiting at the 1st Eastern Africa Indigenous Seed Conference: who exhibits, what a booth includes, the fee and what exhibitors gain."
        keywords="exhibitors, exhibition booth, EA-ISC 2026, indigenous seeds, seed fair, Nairobi"
        path="/call-for-exhibitors"
        data={conferenceEvent}
      />
      <Page>
        <PageHero
          name="Exhibitors"
          tall
          photo={photo}
          alt="A seed custodian in a feathered headdress at her stand, calabashes and brooms hanging behind her"
          focus="50% 40%"
          narrow
          title="Every stand"
          soft="tells a story"
          tag="Nairobi, 17–20 November 2026"
          lead={
            EVENT_HELD
              ? "Seeds, tools, food and craft filled the exhibition stands of the 1st Eastern Africa Indigenous Seed Conference."
              : "Showcase your products, innovations, and services to a diverse regional and international audience passionate about indigenous seeds, biodiversity, climate resilience, and sustainable agriculture."
          }
        >
          {EVENT_HELD ? <Pill href="#booth">See what a booth includes</Pill> : <Pill href={FORM} blank>Register as an exhibitor</Pill>}
        </PageHero>
        <HeldNote />

        <section className="wrap sec">
          <Head text="An invitation" soft="to exhibit" />
          <div className="split">
            <ScrollText text="Whether you are a research institution, agri-tech firm, cooperative, or civil society organisation, the exhibition floor is your platform to demonstrate impact, build lasting relationships, and help shape the regional conversation on indigenous seed systems." />
            <Rise>
              <p>
                Organisations, innovators, seed custodians, researchers, farmers, development partners, and agribusiness stakeholders were invited to exhibit
                at this landmark event, held at the Catholic University of Eastern Africa, Nairobi, Kenya, from 17th to 20th November 2026.
              </p>
            </Rise>
          </div>
          <Numbers
            items={[
              { to: 500, suffix: "+", label: "Expected attendees" },
              { to: 20, suffix: "+", label: "Countries represented" },
              { to: 4, label: "Conference days" },
              { to: 6, label: "Thematic tracks" },
            ]}
          />
        </section>

        <section className="wrap sec sec--tight" id="booth">
          <div className="price price--photo">
            <div className="price__tag">
              <p>Exhibition fee</p>
              <strong><small>USD</small> 500</strong>
              <p>Per exhibitor, all 4 conference days. One simple, all-inclusive rate for all exhibitors.</p>
              {EVENT_HELD ? <Pill tone="green" to="/contact">Ask about the next one</Pill> : <Pill tone="green" href={FORM} blank>Register now</Pill>}
            </div>
            <div className="price__list">
              <h2>What a booth includes</h2>
              <Ticks items={included} />
            </div>
            <Drift className="price__photo" src={kunde} alt="White kunde seeds in a clay bowl, labelled by hand" />
          </div>
        </section>

        <section className="wrap sec sec--tight">
          <Head text="What you" soft="can show">Creative, interactive, and educational displays are encouraged.</Head>
          <ul className="rows">
            {what.map((k, i) => (
              <li key={k.title}>
                <Rise delay={(i % 2) * 0.08}>
                  <h3>{k.title}</h3>
                  <p>{k.text}</p>
                </Rise>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap sec sec--tight">
          <div className="beside">
            <Drift src={visitors} alt="Visitors look closely at products on an exhibition stand" />
            <div>
              <Head text="Who should" soft="exhibit" />
              <p>Exhibitors are welcome from every part of the seed and agriculture ecosystem, from grassroots farmer groups to international research institutions.</p>
              <Ticks items={who} />
            </div>
          </div>
        </section>

        <section className="wrap sec sec--tight">
          <Head text="What you" soft="gain" />
          <div className="quad quad--eight">
            {benefits.map((b, i) => (
              <Rise key={b.title} delay={(i % 4) * 0.07}>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Rise>
            ))}
          </div>
        </section>

        <section className="wrap sec sec--tight split split--top">
          <Head text="Exhibitor" soft="questions" />
          <div>
            {faqs.map((f) => (
              <Fold key={f.q} title={f.q} open={open === f.q} onToggle={() => setOpen(open === f.q ? null : f.q)}>
                <p>{f.a}</p>
              </Fold>
            ))}
          </div>
        </section>

        <Closing
          text="Bring your"
          soft="seeds"
          actions={
            <>
              {EVENT_HELD ? <Pill to="/contact">Ask about the next one</Pill> : <Pill href={FORM} blank>Register now</Pill>}
              <Pill tone="clear" href={`mailto:${EMAIL}`}>Email the exhibition team</Pill>
            </>
          }
        >
          {EVENT_HELD
            ? "Would you like a stand next time? Tell the exhibition team what you would show."
            : "Secure your space at EA-ISC 2026 and join organisations from across the region committed to advancing indigenous seed systems and sustainable agriculture in Eastern Africa."}
        </Closing>
      </Page>
    </>
  );
};

export default CallForExhibitorsPage;
