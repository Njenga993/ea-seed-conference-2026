// pages/AboutPage.tsx
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageSeo, { conferenceEvent } from "../components/page/PageSeo";
import { Closing, Head, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Drift, Pill, Rise, ScrollText, Title } from "../components/ui/Motion";
import { themes } from "../data/themes";
import { EVENT_HELD } from "../data/edition";
import hall from "../assets/pages/hall.webp";
import custodian from "../assets/event/seed-custodian.webp";
import greeting from "../assets/event/holding-hands.webp";
import cowpeas from "../assets/event/cowpeas-calabash.webp";
import dancing from "../assets/event/dancing-delegates.webp";
import t1 from "../assets/event/card-1.webp";
import t2 from "../assets/event/card-2.webp";
import t3 from "../assets/event/card-3.webp";
import t4 from "../assets/event/card-4.webp";
import t5 from "../assets/event/card-5.webp";
import t6 from "../assets/event/card-6.webp";

const themePhotos = [t1, t2, t3, t4, t5, t6];

const story = [
  {
    tab: "History",
    title: "A movement takes root",
    photo: greeting,
    alt: "Two delegates greet each other, holding hands",
    text: [
      "The Eastern Africa Indigenous Seed Conference emerged from years of advocacy by farmers, civil society organizations, and researchers concerned about the erosion of agricultural biodiversity. Informal gatherings of seed keepers across Kenya, Uganda, Tanzania, and Ethiopia revealed a shared challenge: indigenous seed systems were increasingly marginalized by policies favoring commercial varieties.",
      "In 2024, a coalition of 15 organizations came together to envision a regional platform that would amplify farmer voices, document indigenous knowledge, and advocate for policy change. The result is this inaugural conference, designed to catalyze a movement for seed sovereignty across Eastern Africa.",
    ],
  },
  {
    tab: "Vision",
    title: "Our vision",
    photo: cowpeas,
    alt: "Speckled cowpeas in a calabash",
    text: [
      "We envision an Eastern Africa where indigenous seed systems are recognized, protected, and strengthened as the foundation of food sovereignty, climate resilience, and cultural continuity. Farmers' rights to save, exchange, and sell indigenous seeds are enshrined in policy and practice.",
      "By 2030, we aim to establish a robust regional network of farmer-managed seed banks, influence seed policy across at least five countries, and ensure that indigenous varieties comprise a significant portion of the region's cultivated agricultural biodiversity.",
    ],
  },
  {
    tab: "Values",
    title: "Guiding principles",
    photo: dancing,
    alt: "Delegates dancing together in the auditorium",
    points: [
      ["Farmer-centered", "Farmers' knowledge and priorities guide all aspects of our work. We recognize farmers as the primary custodians of seed diversity."],
      ["Biodiversity", "We celebrate agricultural biodiversity as essential for nutrition, adaptation, and resilience in the face of environmental change."],
      ["Sovereignty", "We affirm the right of communities to control their seed systems free from restrictive intellectual property regimes."],
      ["Solidarity", "We build bridges across communities, disciplines, and sectors, recognizing that seed sovereignty requires collective action."],
    ],
  },
];

const reasons = [
  { title: "Climate resilience", text: "Indigenous varieties have adapted over centuries to local conditions, offering drought tolerance, pest resistance, and reliable yields under stress." },
  { title: "Nutritional diversity", text: "Indigenous seeds provide diverse, nutrient-dense foods that industrial monocultures cannot match, contributing to food security and public health." },
  { title: "Farmer independence", text: "Farmer-managed seed systems reduce dependence on commercial seed companies, keeping control in the hands of those who feed communities." },
  { title: "Cultural heritage", text: "Seeds carry stories, traditions, and knowledge. Protecting indigenous seeds means protecting cultural identity and intergenerational wisdom." },
];

const people = [
  ["Farmers and seed custodians", "Share knowledge, connect with peers, and strengthen farmer-managed seed systems"],
  ["Researchers", "Present findings, learn from farmer knowledge, and identify research priorities"],
  ["Policy makers", "Engage with evidence and farmer perspectives to inform seed policy development"],
  ["Civil society", "Build alliances and develop advocacy strategies for seed sovereignty"],
  ["Development partners", "Understand community priorities and align support with farmer-led initiatives"],
  ["Students and youth", "Learn from elders, build networks, and contribute to the next generation of seed advocacy"],
];

const AboutPage = () => {
  const [theme, setTheme] = useState(0);
  const [tab, setTab] = useState(0);
  const now = themes[theme];
  const chapter = story[tab];

  return (
    <>
      <PageSeo
        title="About"
        description="Why the 1st Eastern Africa Indigenous Seed Conference was called, its six themes, its story and the people it brings together."
        keywords="about, Eastern Africa Indigenous Seed Conference, seed sovereignty, farmer-managed seed systems, conference themes"
        path="/about"
        data={conferenceEvent}
      />
      <Page>
        <PageHero
          name="About"
          tall
          photo={hall}
          alt="The conference auditorium, with delegates standing among red seats"
          focus="50% 62%"
          title="One hall, a whole"
          soft="region of seed"
          tag="Nairobi, 17–20 November 2026"
          lead="A landmark gathering of farmers, policymakers, researchers and seed advocates from across Eastern Africa, called to champion seed sovereignty and strengthen farmer-managed seed systems."
        >
          <Pill to="/livestream">Watch the sessions</Pill>
          <Pill tone="clear" href="#themes">See the six themes</Pill>
        </PageHero>

        <section className="wrap sec intro">
          <Drift className="intro__photo" src={custodian} alt="A seed custodian at her exhibition stand" />
          <div>
            <Title text="Why we" soft="came together" />
            <ScrollText text="The 1st Eastern Africa Indigenous Seed Conference represents a historic convening of diverse stakeholders committed to preserving and strengthening indigenous seed systems across the region." />
            <Rise>
              <p>
                Organized by the Eastern Africa Indigenous Seed Council (EA-ISC), the conference responds to the urgent need to protect
                farmer-managed seed systems that have sustained communities for generations. As climate change, industrial agriculture, and
                restrictive policies threaten agricultural biodiversity, indigenous seeds offer resilience, nutrition, and cultural continuity.
              </p>
              <p>
                {EVENT_HELD
                  ? "Over four days, participants engaged in dialogue, shared knowledge, and developed collaborative strategies to advance seed sovereignty. The aim: to amplify farmer voices, influence policy, and strengthen networks across Eastern Africa."
                  : "Over four days, participants will engage in dialogue, share knowledge, and develop collaborative strategies to advance seed sovereignty. The conference aims to amplify farmer voices, influence policy, and strengthen networks across Eastern Africa."}
              </p>
            </Rise>
          </div>
        </section>

        <section className="themes" id="themes">
          <div className="themes__room">
            <div className="wrap">
              <Head text="Six themes," soft="one seed">
                They guide the paper presentations, plenary discussions, panel sessions, posters and exhibitions. Choose one to open it.
              </Head>
              <div className="themes__in">
                <ul className="themes__list">
                  {themes.map((t, i) => (
                    <li key={t.id}>
                      <button type="button" aria-pressed={i === theme} aria-controls="theme-panel" onClick={() => setTheme(i)}>
                        {i === theme && <motion.i layoutId="theme" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                        <span>{t.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="themes__panel" id="theme-panel" aria-live="polite">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={now.id} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                      <div className="themes__photo">
                        <motion.img src={themePhotos[theme]} alt="" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease: [0.2, 0.75, 0.2, 1] }} />
                      </div>
                      <div className="themes__text">
                        <h3>{now.title}</h3>
                        <p>{now.description}</p>
                        <div className="themes__lists">
                          <div>
                            <h4>Key topics</h4>
                            <Ticks items={now.keyTopics} />
                          </div>
                          <div>
                            <h4>Sub-themes</h4>
                            <Ticks items={now.subThemes} />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <p className="themes__call">
                {EVENT_HELD
                  ? "Abstracts, papers and posters were invited under every theme, with selected contributions featured in the conference proceedings."
                  : "We invite abstracts, papers, and poster presentations aligned with each theme. Selected contributions will be featured in the conference proceedings."}
              </p>
            </div>
          </div>
        </section>

        <section className="wrap sec">
          <div className="head">
            <Title text="Our" soft="story" />
            <div className="tabs" role="group" aria-label="Our story">
              {story.map((s, i) => (
                <button key={s.tab} type="button" aria-pressed={i === tab} onClick={() => setTab(i)}>
                  {i === tab && <motion.i layoutId="story" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span>{s.tab}</span>
                </button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} className="chapter" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }}>
              <div className="chapter__text">
                <h3>{chapter.title}</h3>
                {chapter.text?.map((p) => <p key={p}>{p}</p>)}
                {chapter.points && (
                  <dl>
                    {chapter.points.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                )}
              </div>
              <img src={chapter.photo} alt={chapter.alt} />
            </motion.div>
          </AnimatePresence>
        </section>

        <section className="wrap sec sec--tight">
          <Head text="Why seed sovereignty" soft="matters">
            Indigenous seeds are not just genetic resources. They embody generations of farmer knowledge, cultural identity, and adaptation to local conditions.
          </Head>
          <div className="quad">
            {reasons.map((r, i) => (
              <Rise key={r.title} delay={i * 0.08}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Rise>
            ))}
          </div>
        </section>

        <section className="wrap sec sec--tight">
          <Head text={EVENT_HELD ? "Who the hall" : "Who should"} soft={EVENT_HELD ? "was for" : "attend"} />
          <ul className="rows">
            {people.map(([who, why], i) => (
              <li key={who}>
                <Rise delay={(i % 2) * 0.08}>
                  <h3>{who}</h3>
                  <p>{why}</p>
                </Rise>
              </li>
            ))}
          </ul>
        </section>

        <Closing
          text="Join"
          soft="the movement"
          actions={
            EVENT_HELD ? (
              <>
                <Pill to="/contact">Get in touch</Pill>
                <Pill tone="clear" to="/livestream">Watch the 2026 sessions</Pill>
              </>
            ) : (
              <>
                <Pill to="/registration-abstract">Register now</Pill>
                <Pill tone="clear" to="/how-to-submit-abstract">Submit an abstract</Pill>
              </>
            )
          }
        >
          {EVENT_HELD
            ? "This was the first gathering dedicated to seed sovereignty in Eastern Africa. Together, we can protect indigenous seeds for generations to come."
            : "Be part of the first gathering dedicated to seed sovereignty in Eastern Africa. Together, we can protect indigenous seeds for generations to come."}
        </Closing>
      </Page>
    </>
  );
};

export default AboutPage;
