// pages/HowToSubmitAbstractPage.tsx
import PageSeo from "../components/page/PageSeo";
import { Closing, Head, HeldNote, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Pill, Rise } from "../components/ui/Motion";
import { EVENT_HELD } from "../data/edition";
import photo from "../assets/pages/seed-boxes.webp";

const FARMER_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSc33-NGOCKxuN1AOT99gOs4wfsy3EKLuIP8TINPM7r-ZMorHg/viewform";
const ACADEMIA_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdurrPpJVew14dZJNb23D90XSA5r_BzJiU3PUmT8kAx848aqQ/viewform?usp=publish-editor";
const EMAIL = "abstracts@eaindigenousseedconference.org";

// Flip this back to false if a submission window opens again.
const SUBMISSIONS_CLOSED = true;

const paths = [
  { title: "Academia, students, practitioners and researchers", text: "For researchers, academics, students, and practitioners submitting formal abstracts aligned with conference themes.", form: ACADEMIA_FORM, tone: "green" },
  { title: "Farmers and seed custodians", text: "For farmers and seed custodians sharing practical experiences, traditional knowledge, and on-the-ground insights.", form: FARMER_FORM, tone: "gold" },
];

const rules = [
  { title: "Structure", items: ["Title (maximum 200 characters)", "Background and objectives", "Methods", "Results and findings", "Conclusions and recommendations", "Keywords (3–5)"] },
  { title: "Word count", items: ["Minimum: 50 words", "Maximum: 500 words", "Recommended: 300–400 words", "Title: separate field (max 200 characters)", "Co-authors listed separately"] },
  { title: "Selection criteria", items: ["Relevance to conference themes", "Originality and significance", "Methodological rigor", "Clarity of presentation", "Contribution to seed sovereignty"] },
];

const themes = [
  { title: "Farmer-Managed Seed Systems in Practice", text: "Indigenous practices, community seed banking, participatory research, and livestock conservation" },
  { title: "Seeds, Climate Change and Resilience", text: "Climate adaptation, emergency seed response, and resilient livelihoods" },
  { title: "Gender Equity and Social Inclusion", text: "Women and youth leadership, intergenerational knowledge, and seed literacy" },
  { title: "Market Innovations", text: "Seed enterprises, local markets, indigenous foods, and value addition" },
  { title: "Data Sovereignty and Trends", text: "Digital rights, traditional knowledge protection, and biopiracy prevention" },
  { title: "Policy Solutions for Seed Sovereignty", text: "Farmers' rights, policy frameworks, and regional advocacy" },
];

const howTo = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to submit an abstract for the 1st Eastern Africa Indigenous Seed Conference 2026",
  description: "What an EA-ISC 2026 abstract needed: structure, word count, selection criteria and themes.",
  totalTime: "PT20M",
};

const HowToSubmitAbstractPage = () => (
  <>
    <PageSeo
      title="Abstracts"
      description="Abstract submission for EA-ISC 2026: the two submission paths, structure, word count, selection criteria and conference themes."
      keywords="abstracts, call for papers, indigenous seeds research, seed sovereignty, EA-ISC 2026"
      path="/how-to-submit-abstract"
      data={howTo}
    />
    <Page>
      <PageHero
        name="Abstracts"
        photo={photo}
        alt="Boxes of seed laid out in rows, beside maize and jars of moringa"
        focus="50% 70%"
        title="What the hall"
        soft="wanted to know"
        tag={SUBMISSIONS_CLOSED ? "Closed on 31 August 2026" : "Deadline: 31 August 2026"}
        lead={
          SUBMISSIONS_CLOSED
            ? "Abstract submissions for EA-ISC 2026 are now closed. Thank you to everyone who submitted."
            : "Choose your submission path below. We welcome contributions from academia, researchers, practitioners, and farmers."
        }
      >
        <Pill href="#requirements">See what an abstract needs</Pill>
      </PageHero>
      <HeldNote>The guidelines below are those of the 2026 call.</HeldNote>

      <section className="wrap sec">
        <Head text="Two ways" soft="in">
          {SUBMISSIONS_CLOSED
            ? "Formal papers and lived experience were given a path each. If you have a question about an abstract you already sent, write to the abstracts team."
            : "Choose the option that best describes you. Each opens a Google Form."}
        </Head>
        <div className="paths">
          {paths.map((p, i) => (
            <Rise key={p.title} className={`path path--${p.tone}`} delay={i * 0.1}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              {SUBMISSIONS_CLOSED ? <span className="shut">Closed</span> : <Pill tone={p.tone === "green" ? "gold" : "green"} href={p.form} blank>Submit an abstract</Pill>}
            </Rise>
          ))}
        </div>
      </section>

      <section className="wrap sec sec--tight" id="requirements">
        <Head text="What an abstract" soft="needs" />
        <div className="trio">
          {rules.map((r, i) => (
            <Rise key={r.title} delay={i * 0.1}>
              <h3>{r.title}</h3>
              <Ticks items={r.items} />
            </Rise>
          ))}
        </div>
      </section>

      <section className="wrap sec sec--tight">
        <Head text="Conference" soft="themes">Each abstract was matched to the theme it fits best.</Head>
        <ul className="rows">
          {themes.map((t, i) => (
            <li key={t.title}>
              <Rise delay={(i % 2) * 0.08}>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </Rise>
            </li>
          ))}
        </ul>
      </section>

      <Closing
        text="Need"
        soft="assistance?"
        actions={
          <>
            <Pill href={`mailto:${EMAIL}`}>Email the abstracts team</Pill>
            {EVENT_HELD && <Pill tone="clear" to="/livestream">Watch the presentations</Pill>}
          </>
        }
      >
        {SUBMISSIONS_CLOSED
          ? "If you have questions about a submission you already made, please contact our abstracts team."
          : "If you have questions about the submission process, please contact our abstracts team."}
      </Closing>
    </Page>
  </>
);

export default HowToSubmitAbstractPage;
