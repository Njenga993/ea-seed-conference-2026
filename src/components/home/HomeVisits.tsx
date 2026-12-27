// Field visits as a stack of cards: each one slides over the last.
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { Pill, Title } from "../ui/Motion";
import forest from "../../assets/event/visit-forest.webp";
import ssn from "../../assets/event/visit-ssn.webp";
import kalro from "../../assets/event/visit-kalro.webp";
import worms from "../../assets/event/visit-worms.webp";
import tea from "../../assets/event/visit-tea.webp";
import { PATHS } from "../../data/paths";

const visits = [
  { place: "Seed Savers Network", about: "Seed saving and seed banking, a food forest, and vegetables dried to last.", photo: ssn, alt: "The earth-walled seed bank at Seed Savers Network", tone: "green" },
  { place: "KALRO Naivasha", about: "Indigenous livestock breeds, and why they cope with drought and disease.", photo: kalro, alt: "A brown bull standing in dry grass", tone: "gold" },
  { place: "Comfort Worms and Insects", about: "Worms and black soldier flies that feed chickens and enrich the soil.", photo: worms, alt: "Netted breeding cages inside an insect house", tone: "mist" },
  { place: "Tea and coffee farms, Kiambu", about: "Two model farms, from organic tea picking to small-scale coffee.", photo: tea, alt: "A person standing in a field of tea", tone: "green" },
  { place: "ICRAF and Karura Forest", about: "A gene bank of 248 tree species, then a walk through the city's forest.", photo: forest, alt: "A red earth path through Karura Forest", tone: "gold" },
];

const Card = ({ v, i, progress }: { v: (typeof visits)[number]; i: number; progress: MotionValue<number> }) => {
  const n = visits.length;
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.035]);
  return (
    <li style={{ top: `calc(104px + ${i * 14}px)` }}>
      <motion.article className={`visit visit--${v.tone}`} style={{ scale }}>
        <div>
          <h3>{v.place}</h3>
          <p>{v.about}</p>
        </div>
        <img src={v.photo} alt={v.alt} loading="lazy" />
      </motion.article>
    </li>
  );
};

const HomeVisits = () => {
  const list = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 0.2", "end end"] });
  return (
    <section className="visits wrap">
      <div className="head">
        <Title text="Then we went" soft="to the farms" />
        <Pill to={PATHS.fieldVisits} tone="green">See the field visits</Pill>
      </div>
      <ul ref={list}>
        {visits.map((v, i) => (
          <Card key={v.place} v={v} i={i} progress={scrollYProgress} />
        ))}
      </ul>
    </section>
  );
};

export default HomeVisits;
