// pages/LogisticsPage.tsx
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CloudSun, BedDouble, LifeBuoy, Plane, Plug, ShieldCheck, Smartphone, Sprout, Syringe } from "lucide-react";
import PageSeo from "../components/page/PageSeo";
import { Closing, Facts, Head, HeldNote, Page, PageHero } from "../components/page/PageParts";
import { Pill, Rise } from "../components/ui/Motion";
import { EMAIL, PHONE, PHONE_HREF } from "../data/contact";
import photo from "../assets/event/hero-karibu.webp";

// The PDF lives in the /public folder. Change the name here if the file is renamed.
const PDF = "/General Logistical Note for 1st EA Indigenous Seed Conference.docx.pdf";

const facts = [
  { Icon: ShieldCheck, title: "Kenya ETA required", text: "All visitors must apply for an Electronic Travel Authorisation at etakenya.go.ke, ideally at least 2 weeks before travel." },
  { Icon: Plane, title: "Airport and hotel transfers", text: "Uber, Little Cab and Bolt are available, plus airport taxis. The venue is about 23km from JKIA and 12km from Nairobi CBD." },
  { Icon: Plug, title: "Power and time zone", text: "Kenya uses plug type G at 240V / 50Hz, so bring a travel adapter. Time zone is GMT +3." },
  { Icon: Smartphone, title: "Connectivity and cash", text: "Buy a SIM at the JKIA arrivals hall with your passport. Forex bureaux and ATMs are available at the airport." },
];

const guide = [
  { Icon: Syringe, title: "Yellow fever certificate", text: "Health entry requirements to check before you travel." },
  { Icon: CloudSun, title: "Weather and clothing", text: "What to expect in Nairobi and what to pack." },
  { Icon: Sprout, title: "Field visits", text: "Practical notes for the conference field visits." },
  { Icon: BedDouble, title: "Accommodation near CUEA", text: "Places to stay close to the venue.", link: { to: "/accommodation", label: "See accommodation options" } },
  { Icon: LifeBuoy, title: "Help contacts", text: "Who to call if you need assistance during your stay." },
];

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const track = (action: "download" | "view") => window.gtag?.("event", `logistics_pdf_${action}`, { file_name: PDF });

const pageData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Logistical information | EA-ISC 2026",
  description: "Travel and logistics guide for the 1st Eastern Africa Indigenous Seed Conference 2026 at the Catholic University of Eastern Africa (CUEA), Nairobi, Kenya.",
  url: "https://eaindigenousseedconference.org/logistics",
};

const LogisticsPage = () => {
  useEffect(() => {
    window.gtag?.("event", "page_view", { page_title: "Logistics Page", page_location: window.location.href });
  }, []);

  return (
    <>
      <PageSeo
        title="Logistics"
        description="Getting to Nairobi and CUEA: Kenya ETA, airport transfers, power, SIM cards, money, weather and help contacts, with the full guide as a PDF."
        keywords="logistics, travel, Kenya ETA, JKIA, CUEA, Nairobi, EA-ISC 2026"
        path="/logistics"
        data={pageData}
      />
      <Page>
        <PageHero
          name="Logistics"
          photo={photo}
          alt="A delegate opens her arms wide in the conference hall"
          focus="62% 40%"
          title="Karibu"
          soft="Nairobi"
          lead="Everything needed to plan the journey to the Catholic University of Eastern Africa (CUEA), from visa and arrival to power, weather and who to call for help."
          card={
            <>
              <h2>Travel guide</h2>
              <Facts items={[{ label: "Venue", value: "CUEA, Lang'ata, Nairobi" }, { label: "Time zone", value: "GMT +3" }, { label: "Format", value: "PDF, 3 pages" }]} />
              <div className="actions">
                <a className="pill pill--green pill--short" href={PDF} download onClick={() => track("download")}><span>Download PDF</span></a>
                <Pill tone="gold" href={PDF} blank onClick={() => track("view")}>View online</Pill>
              </div>
            </>
          }
        />
        <HeldNote>The travel notes below were written for its delegates. Check entry rules with the official source before you travel.</HeldNote>

        <section className="wrap sec">
          <Head text="Before" soft="you travel">A quick look at what to sort out first. The full details are in the PDF guide.</Head>
          <div className="quad quad--icon">
            {facts.map(({ Icon, title, text }, i) => (
              <Rise key={title} delay={i * 0.08}>
                <Icon size={38} strokeWidth={1.7} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </Rise>
            ))}
          </div>
        </section>

        <section className="wrap sec sec--tight">
          <Head text="Also in" soft="the guide">Open the PDF for the complete notes on each of these topics.</Head>
          <ul className="rows rows--icon">
            {guide.map(({ Icon, title, text, link }, i) => (
              <li key={title}>
                <Rise delay={(i % 2) * 0.08}>
                  <Icon size={30} strokeWidth={1.7} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{text} {link && <Link to={link.to}>{link.label}</Link>}</p>
                </Rise>
              </li>
            ))}
          </ul>
        </section>

        <Closing
          text="Need help"
          soft="with your trip?"
          actions={
            <>
              <Pill href={PHONE_HREF}>Call {PHONE}</Pill>
              <Pill tone="clear" href={`mailto:${EMAIL}`}>Email the team</Pill>
            </>
          }
        >
          Our team can help with travel questions before you arrive and while you are in Nairobi.
        </Closing>
      </Page>
    </>
  );
};

export default LogisticsPage;
