// pages/EbolaUpdate.tsx
import PageSeo from "../components/page/PageSeo";
import { Head, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Count, Pill, Rise } from "../components/ui/Motion";

// Update this block whenever the Ministry of Health announces something new.
const UPDATED = "23 December 2026";
const UPDATED_ISO = "2026-12-23";

const VIDEO_ID = "lMFjQKsWc30";
const VIDEO_TITLE = "Five Ebola patients discharged from hospital after completing treatment";
const VIDEO_SOURCE = "Citizen TV Kenya, 3 November 2026";

const figures = [
  { n: 42, label: "Days without a new case", note: "The full countdown needed before an outbreak can be declared over." },
  { n: 9, label: "Confirmed cases in total", note: "All linked to one imported case, confirmed on 6 October 2026." },
  { n: 2, label: "Lives lost", note: "We remember them, and stand with their families." },
];

const timeline = [
  { date: "6 October", text: "The first case, brought in from abroad, is confirmed." },
  { date: "19 October", text: "The last new case is recorded." },
  { date: "26 October", text: "20 contacts are released after 21 days without symptoms." },
  { date: "3 November", text: "Five patients leave hospital and 46 more contacts are released. Two patients remain in care and 52 contacts are still monitored." },
  { date: "November", text: "The last patient leaves hospital, and the 42-day countdown begins." },
  { date: "23 December", text: "The Ministry of Health declares the outbreak over." },
];

const points = [
  { title: "People who have been released pose no risk to others", text: "Contacts are released only after 21 days without symptoms and a final health check. The Ministry of Health says they pose no risk of infection to anyone, and asks communities to welcome them home warmly and without stigma." },
  { title: "Kenya is open", text: "The Ministry reported no evidence of community transmission, and there were no restrictions on travel, trade or public gatherings within Kenya." },
  { title: "Watching continues", text: "The outbreak in the Democratic Republic of Congo is not over, so surveillance and screening in Kenya carry on. If you feel unwell, seek help straight away." },
];

const symptoms = ["Fever", "Unusual tiredness", "Muscle or joint pains", "Sore throat", "Vomiting", "Diarrhoea", "Unexplained bleeding"];

const pageData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Ebola update: Kenya",
  description: `Kenya's Ebola outbreak was declared over on ${UPDATED}, after 42 days without a new case.`,
  datePublished: "2026-10-22",
  dateModified: UPDATED_ISO,
};

const EbolaUpdate = () => (
  <>
    <PageSeo
      title="Health update"
      description={`Kenya's Ebola outbreak was declared over on ${UPDATED}, after 42 days without a new case. What happened, what it means, and how to reach help.`}
      keywords="Ebola update Kenya, Ministry of Health, outbreak over, travel to Kenya"
      path="/ebola-update"
      data={pageData}
    />
    <Page>
      <PageHero
        name="Health update"
        title="Kenya is declared"
        soft="free of Ebola"
        tag={`Updated ${UPDATED}`}
        lead="On 23 December 2026 the Ministry of Health declared the outbreak over, after 42 days without a new confirmed case."
      >
        <Pill href="https://www.health.go.ke" blank>Ministry of Health website</Pill>
        <Pill tone="clear" href="#help">How to reach help</Pill>
      </PageHero>

      <section className="wrap sec">
        <Head text="Where things" soft="stand">Always follow the Ministry of Health for the latest guidance.</Head>
        <div className="trio trio--count">
          {figures.map((f, i) => (
            <Rise key={f.label} delay={i * 0.1}>
              <strong><Count to={f.n} /></strong>
              <h3>{f.label}</h3>
              <p>{f.note}</p>
            </Rise>
          ))}
        </div>
      </section>

      <section className="wrap sec sec--tight split split--top" id="help">
        <div>
          <Head text="If you feel" soft="unwell" />
          <p>Seek help immediately if you have any of these. Go to the nearest health facility, or use the contacts here.</p>
          <Ticks items={symptoms} two />
        </div>
        <div className="calls">
          <a href="tel:719">
            <span>Toll-free hotline</span>
            <strong>719</strong>
            <span>Free of charge</span>
          </a>
          <a href="https://wa.me/254700719719" target="_blank" rel="noopener noreferrer">
            <span>Jali, WhatsApp chatbot</span>
            <strong>0700 719 719</strong>
            <span>Ministry of Health</span>
          </a>
        </div>
      </section>

      <section className="wrap sec sec--tight">
        <Head text="What this" soft="means" />
        <ul className="rows rows--three">
          {points.map((p, i) => (
            <li key={p.title}>
              <Rise delay={i * 0.08}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Rise>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec sec--tight split split--top">
        <Head text="How it" soft="unfolded" />
        <ol className="days">
          {timeline.map((t) => (
            <li key={t.date}>
              <Rise>
                <strong>{t.date}</strong>
                <p>{t.text}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap sec sec--tight sec--last">
        <Head text="From the" soft="ward" />
        <div className="film">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}`}
            title={VIDEO_TITLE}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <p className="fine">
          {VIDEO_SOURCE}: {VIDEO_TITLE}.{" "}
          <a href={`https://www.youtube.com/watch?v=${VIDEO_ID}`} target="_blank" rel="noopener noreferrer">Watch on YouTube</a>
        </p>
        <div className="aside">
          <p>
            <strong>Travelling to or from Kenya?</strong> Some countries introduced travel restrictions or quarantine rules for people who had recently been in
            Kenya, and some may still be in place. Check your own government's current guidance before you travel.
          </p>
          <p>Let us stand with our patients, contacts and health workers with compassion, not stigma.</p>
          <p>
            Source: Kenya Ministry of Health announcements of 26 October, 3 November and 23 December 2026. Latest updates are published on the{" "}
            <a href="https://www.health.go.ke" target="_blank" rel="noopener noreferrer">Ministry of Health website</a>.
          </p>
        </div>
      </section>
    </Page>
  </>
);

export default EbolaUpdate;
