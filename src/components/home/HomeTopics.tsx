// Six photo cards in a row. The one you choose opens wide.
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Title } from "../ui/Motion";
import c1 from "../../assets/event/card-1.webp";
import c2 from "../../assets/event/card-2.webp";
import c3 from "../../assets/event/card-3.webp";
import c4 from "../../assets/event/card-4.webp";
import c5 from "../../assets/event/card-5.webp";
import c6 from "../../assets/event/card-6.webp";

const topics = [
  { title: "Farmer-managed seed systems", photo: c1, text: "How farmers conserve, select, produce and share seed: community seed banks, seed fairs, seed networks, and farmers learning from farmers." },
  { title: "Climate change and resilience", photo: c2, text: "The role of indigenous and local varieties in climate adaptation, emergency seed response, and keeping farmers' livelihoods going as conditions change." },
  { title: "Gender equity and inclusion", photo: c3, text: "The central role of women and youth in conserving, selecting and exchanging seed, and ways to strengthen the initiatives and networks they lead." },
  { title: "Market innovations", photo: c4, text: "Farmer-led and community seed enterprises, the opportunities and barriers in local seed markets, and business models that protect seed sovereignty." },
  { title: "Data sovereignty", photo: c5, text: "The risks around digital sequence information, gene mapping and genome editing, and how farmers keep power over data on their seeds and knowledge." },
  { title: "Policy and farmers' rights", photo: c6, text: "The laws and policies that shape farmers' seed, and advocacy for Farmers' Rights at local, national and regional level." },
];

const HomeTopics = () => {
  const [open, setOpen] = useState(0);
  const row = useRef<HTMLUListElement>(null);

  const step = (by: number) => {
    const next = (open + by + topics.length) % topics.length;
    setOpen(next);
    const card = row.current?.children[next] as HTMLElement | undefined;
    if (row.current && card) row.current.scrollTo({ left: card.offsetLeft - 20, behavior: "smooth" });
  };

  return (
    <section className="topics wrap">
      <div className="head">
        <Title text="Six conversations" soft="about seed" />
        <div className="arrows">
          <button type="button" onClick={() => step(-1)} aria-label="Previous topic">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5L8 12L15 19" /></svg>
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next topic">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5L16 12L9 19" /></svg>
          </button>
        </div>
      </div>
      <ul className="topics__row" ref={row}>
        {topics.map((t, i) => (
          <motion.li
            key={t.title}
            className={i === open ? "is-open" : ""}
            initial={{ opacity: 0, y: 90 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: [0.2, 0.75, 0.2, 1] }}
            onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
          >
            <button type="button" aria-expanded={i === open} aria-controls={`topic-${i}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>
              <img src={t.photo} alt="" loading="lazy" width="900" height="1100" />
              <span className="topics__name">{t.title}</span>
            </button>
            <div id={`topic-${i}`} className="topics__panel" aria-hidden={i !== open}>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default HomeTopics;
