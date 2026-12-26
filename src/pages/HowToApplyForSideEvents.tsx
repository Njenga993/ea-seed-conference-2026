// pages/HowToApplyForSideEvents.tsx
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import PageSeo from "../components/page/PageSeo";
import { Closing, Facts, Head, HeldNote, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Pill, Rise } from "../components/ui/Motion";
import { EVENT_HELD } from "../data/edition";
import photo from "../assets/pages/dark-bowl.webp";

const EMAIL = "sideevents@eaindigenousseedconference.org";

const steps: { title: string; content: string; subItems?: string[] }[] = [
  {
    title: "Log into the Submission System",
    content:
      "Access the Ex Ordo submission portal. Enter your email address, first and last name, and a secure password. After successful login, you will be directed to your dashboard.",
  },
  {
    title: "Start Your Application",
    content:
      "On your dashboard, locate the 'Submit' card and select 'Submit Your Abstract Now' to begin. Note: The application process for side events follows the same workflow as abstract submissions.",
  },
  {
    title: "Review Guide for Organizers",
    content:
      "Read the side event guidelines carefully. Ensure your event aligns with the conference objectives and one of the six thematic areas. If you have questions, contact the conference secretariat at info@eaindigenousseedconference.org. Once ready, click 'Skip: Start Workflow' to proceed.",
  },
  {
    title: "Select Track and Format",
    content:
      "In the Tracks step, select 'Side Events' as your submission type. In the Format step, again choose 'Side Events' to confirm your application type. Click 'Done: Go to Next Step' to continue.",
  },
  {
    title: "Side Event Details",
    content:
      "Enter the title of your side event. In the introduction box, provide a detailed description including: all organizing partners, the thematic focus, confirmed or invited speakers, and the expected contribution to seed sovereignty discussions. For any abstract fields not applicable, enter 'N/A'. Click 'Done: Go to Next Step' when complete.",
  },
  {
    title: "Speaker and Organizer Information",
    content:
      "Add details for all speakers and organizers. For each person, include: prefix, first name, surname, email address, organization, and country. You can add multiple entries and reorder them as needed. For the question 'Is this a student submission?', select 'No'. After completing speaker details and organization biography, click 'Done: Go to Next Step'.",
  },
  {
    title: "Select Conference Theme",
    content:
      "Choose the conference theme that best relates to your side event. Select at least one from the six thematic areas: Farmer-Managed Seed Systems in Practice; Seeds, Climate Change and Resilience; Gender Equity and Social Inclusion; Market Innovations; Data Sovereignty and Trends; or Policy Solutions for Seed Sovereignty. Click 'Done: Go to Next Step'.",
  },
  {
    title: "Side Event Logistics",
    content: "Complete the side-event specific questions:",
    subItems: [
      "Room capacity required",
      "Preferred date and time (choose from available options during the conference days: November 17-20, 2026)",
      "Equipment and services needed (projector, screen, sound system, flip charts, etc.)",
      "Upload your e-signature in PDF format as confirmation of commitment",
    ],
  },
  {
    title: "Submit Application",
    content:
      "Review all information for accuracy. Click 'Done: Save Submission' to finalize your application. You and all listed speakers will receive an email confirmation. Your dashboard will show a 'My Submissions' card where you can track the status of your application.",
  },
];

const requirements = [
  { title: "Room specifications", items: ["Standard room capacity: 50-200 participants", "Flexible seating arrangements available", "AV equipment available upon request", "Wi-Fi connectivity included"] },
  { title: "Equipment available", items: ["LCD projector and screen", "Sound system with microphones", "Flip charts and markers", "Laser pointer"] },
  { title: "Additional services", items: ["Catering available upon request (additional cost)", "Technical support staff", "Registration desk assistance", "Virtual participation setup (if hybrid)"] },
];

const criteria = [
  { title: "Relevance to conference themes", text: "Alignment with one or more of the six conference thematic areas and contribution to seed sovereignty discourse." },
  { title: "Quality of proposed content", text: "Clarity of objectives, strength of speakers, and potential for meaningful engagement." },
  { title: "Diversity and inclusion", text: "Representation of diverse voices including farmers, women, youth, and indigenous communities." },
  { title: "Practical arrangements", text: "Feasibility of proposed logistics and availability of required resources." },
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to apply for side events at the 1st Eastern Africa Indigenous Seed Conference 2026",
  description: "Step-by-step guide for organizations and individuals wishing to host side events at EA-ISC 2026.",
  totalTime: "PT25M",
  step: steps.map((s, i) => ({ "@type": "HowToStep", name: s.title, text: s.content, position: i + 1 })),
};

const HowToApplyForSideEvents = () => {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.7", "end 0.7"] });
  const grow = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <>
      <PageSeo
        title="How to apply for side events"
        description="The nine steps for organizations and individuals applying to host a side event at EA-ISC 2026, with logistics, criteria, payment and dates."
        keywords="side event application, EA-ISC 2026, host a side event, seed conference"
        path="/how-to-apply-for-side-events"
        data={howTo}
      />
      <Page>
        <PageHero
          name="How to apply for side events"
          photo={photo}
          alt="Dark seeds in a wide wooden bowl"
          focus="50% 60%"
          title="Nine steps"
          soft="to a side event"
          lead="A guide for organizations and individuals wishing to host side events at the 1st Eastern Africa Indigenous Seed Conference 2026."
          card={
            <>
              <h2>At a glance</h2>
              <Facts
                items={[
                  { label: "Apply through", value: "Ex Ordo" },
                  { label: "Deadline", value: "15 October 2026" },
                  { label: "Length", value: "90 minutes" },
                  { label: "Fee", value: "USD 10,000" },
                ]}
              />
            </>
          }
        >
          <Pill href="#steps">Read the steps</Pill>
        </PageHero>
        <HeldNote />

        <section className="wrap sec" id="steps">
          <Head text="Step" soft="by step">
            Side events let organizations, institutions, and networks host focused sessions that complement the main program. Each step must be completed before the next.
          </Head>
          <div className="steps">
            <div className="steps__stem" aria-hidden="true"><motion.i style={{ scaleY: grow }} /></div>
            <ol ref={list}>
              {steps.map((s, i) => (
                <motion.li key={s.title} initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.7, ease: [0.2, 0.75, 0.2, 1] }}>
                  <b>{i + 1}</b>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.content}</p>
                    {s.subItems && <Ticks items={s.subItems} />}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap sec sec--tight">
          <Head text="Logistics and" soft="requirements" />
          <div className="trio">
            {requirements.map((r, i) => (
              <Rise key={r.title} delay={i * 0.1}>
                <h3>{r.title}</h3>
                <Ticks items={r.items} />
              </Rise>
            ))}
          </div>
        </section>

        <section className="wrap sec sec--tight">
          <Head text="How applications" soft="are chosen" />
          <ul className="rows">
            {criteria.map((c, i) => (
              <li key={c.title}>
                <Rise delay={(i % 2) * 0.08}>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </Rise>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap sec sec--tight">
          <div className="pair">
            <Rise className="pair__gold">
              <h2>Payment</h2>
              <p>
                A fee of USD 10,000 is required for each approved side event to cover venue costs, basic equipment, and technical support. Payment details are
                provided upon acceptance of your application.
              </p>
              <Facts
                items={[
                  { label: "Methods", value: "Bank transfer, credit card, or mobile money" },
                  { label: "Deadline", value: "Upon acceptance and before 1 November 2026" },
                  { label: "Cancellation", value: "Full refund for cancellations received 30 days prior to the conference" },
                ]}
              />
            </Rise>
            <Rise className="pair__mist" delay={0.1}>
              <h2>Important dates</h2>
              <Facts
                items={[
                  { label: "Application deadline", value: "15 October 2026" },
                  { label: "Notification of acceptance", value: "25 October 2026" },
                  { label: "Payment deadline", value: "1 November 2026" },
                  { label: "Conference", value: "17–20 November 2026" },
                  { label: "Side event slots", value: "17–19 November 2026, afternoons" },
                ]}
              />
            </Rise>
          </div>
        </section>

        <Closing
          text="Questions about"
          soft="side events?"
          actions={
            <>
              <Pill href={`mailto:${EMAIL}`}>Email the side events team</Pill>
              <Pill tone="clear" to="/call-for-sideevents">{EVENT_HELD ? "See the 2026 side events" : "Apply to host"}</Pill>
            </>
          }
        >
          Our team is available to assist with any questions regarding side event applications, logistics, or requirements.
        </Closing>
      </Page>
    </>
  );
};

export default HowToApplyForSideEvents;
