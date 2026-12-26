// pages/FAQPage.tsx
import { useState } from "react";
import { motion } from "framer-motion";
import PageSeo from "../components/page/PageSeo";
import { Closing, Fold, HeldNote, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Pill } from "../components/ui/Motion";
import { categories, faqs } from "../data/faqs";
import type { Faq } from "../data/faqs";
import { EMAIL } from "../data/contact";
import { EVENT_HELD } from "../data/edition";
import photo from "../assets/event/hero-seeds-in-palm.webp";

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const Answer = ({ faq }: { faq: Faq }) => {
  const lines = faq.a.split("\n").filter((l) => l.trim());
  const bullets = lines.filter((l) => l.startsWith("•"));
  const first = lines.findIndex((l) => l.startsWith("•"));
  return (
    <>
      {lines.map((l, i) =>
        !l.startsWith("•") ? <p key={l}>{l}</p> : i === first ? <Ticks key={l} items={bullets.map((b) => b.slice(1).trim())} /> : null
      )}
      {faq.link && !EVENT_HELD && <Pill tone="green" href={faq.link.url} blank>{faq.link.label}</Pill>}
    </>
  );
};

const FAQPage = () => {
  const [topic, setTopic] = useState("All");
  const [open, setOpen] = useState<string | null>(faqs[0].q);
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();
  const found = faqs.filter((f) => (topic === "All" || f.category === topic) && (!q || `${f.q} ${f.a} ${f.category}`.toLowerCase().includes(q)));
  const groups = categories.map((c) => ({ c, items: found.filter((f) => f.category === c) })).filter((g) => g.items.length);

  const type = (v: string) => {
    setSearch(v);
    setTopic("All");
    setOpen(null);
  };
  const clear = () => {
    type("");
  };

  return (
    <>
      <PageSeo
        title="Frequently asked questions"
        description="Answers about registration, fees, farmers' participation, abstracts, side events, virtual participation and exhibiting at EA-ISC 2026."
        keywords="FAQ, EA-ISC 2026, registration fees, abstracts, side events, exhibition, virtual participation"
        path="/faqs"
        data={faqData}
      />
      <Page>
        <PageHero
          name="FAQs"
          photo={photo}
          alt="Farmers hold out red and white maize seeds in their palms"
          focus="60% 60%"
          title="Good questions,"
          soft="answered"
          lead={`${faqs.length} answers about attending, presenting, exhibiting and hosting a side event at the 1st Eastern Africa Indigenous Seed Conference.`}
          card={
            <form
              className="find"
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById("answers")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <h2>Find an answer</h2>
              <label className="field">
                <input type="search" placeholder=" " value={search} onChange={(e) => type(e.target.value)} autoComplete="off" />
                <span>Try “farmers” or “booth”</span>
              </label>
              <p aria-live="polite">{q ? `${found.length} ${found.length === 1 ? "answer" : "answers"} found` : "Results appear below as you type."}</p>
              <Pill tone="green" type="submit">Show answers</Pill>
            </form>
          }
        />
        <HeldNote>These answers were written for delegates of the 2026 edition, and its fees and deadlines have passed.</HeldNote>

        <section className="wrap sec faq" id="answers">
          <div className="faq__side" role="group" aria-label="Topics">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={topic === c}
                onClick={() => {
                  setTopic(c);
                  setSearch("");
                  setOpen(null);
                }}
              >
                {topic === c && <motion.i layoutId="faq" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                <span>{c === "All" ? "All questions" : c}</span>
              </button>
            ))}
          </div>
          <div className="faq__list">
            {groups.map((g) => (
              <div key={g.c}>
                <h2>{g.c}</h2>
                {g.items.map((f) => (
                  <Fold key={f.q} title={f.q} open={open === f.q} onToggle={() => setOpen(open === f.q ? null : f.q)}>
                    <Answer faq={f} />
                  </Fold>
                ))}
              </div>
            ))}
            {!found.length && (
              <div className="empty">
                <h2>Nothing matches “{search}”</h2>
                <p>Try a different word, or choose a topic from the list.</p>
                <Pill tone="green" onClick={clear}>Clear the search</Pill>
              </div>
            )}
          </div>
        </section>

        <Closing
          text="Still have"
          soft="a question?"
          actions={
            <>
              <Pill href={`mailto:${EMAIL}`}>Email the conference team</Pill>
              {!EVENT_HELD && <Pill tone="clear" to="/registration-abstract">Register now</Pill>}
            </>
          }
        >
          Can't find what you're looking for? Write to the team directly and we'll get back to you.
        </Closing>
      </Page>
    </>
  );
};

export default FAQPage;
