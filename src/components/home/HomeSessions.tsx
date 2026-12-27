// The screening room: pick a day, press play, watch it here.
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Pill, Title } from "../ui/Motion";
import day1 from "../../assets/event/auditorium.webp";
import day2 from "../../assets/event/delegates-listening.webp";
import day3 from "../../assets/event/hero-dancing.webp";
import { PATHS } from "../../data/paths";

// Same main hall links as pages/LiveStreamPage.tsx.
const days = [
  {
    day: "Day 1",
    date: "Tuesday 17 November",
    theme: "Opening conversations, farmer-led advocacy and seed conservation",
    topics: [
      "Farmer-led advocacy for seed sovereignty",
      "Conservation through field genebanks",
      "From the courtroom to the shamba: the landmark seed law victory",
    ],
    video: "H72exMvIrKY",
    photo: day1,
  },
  {
    day: "Day 2",
    date: "Wednesday 18 November",
    theme: "Indigenous knowledge, farmer seed enterprises and inclusive policy",
    topics: [
      "The role of indigenous knowledge",
      "Participatory plant breeding",
      "Open source for seed sovereignty, biodiversity and food security",
    ],
    video: "PD4A08wMB8E",
    photo: day2,
  },
  {
    day: "Day 3",
    date: "Thursday 19 November",
    theme: "Data sovereignty, climate resilience and collective action",
    topics: [
      "Data sovereignty and trends in farmers' seed",
      "Climate change and resilience",
      "Whose seeds count? Recognising farmer varieties",
    ],
    video: "yM2hbwxlzCY",
    photo: day3,
  },
];

const HomeSessions = () => {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const d = days[index];
  const screen = useRef<HTMLDivElement>(null);
  // The screen grows to its full size as it scrolls into view.
  const { scrollYProgress } = useScroll({ target: screen, offset: ["start end", "start 0.25"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.72, 1]);

  const choose = (i: number) => {
    setIndex(i);
    setPlaying(false);
  };

  return (
    <section className="watch" id="watch">
      <div className="watch__room">
        <div className="wrap head">
          <Title text="Missed a session?" soft="Watch it here" />
          <div className="tabs" role="group" aria-label="Choose a day">
            {days.map((x, i) => (
              <button key={x.day} type="button" aria-pressed={i === index} onClick={() => choose(i)}>
                {i === index && <motion.i layoutId="day" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span>{x.day}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div className="watch__screen" ref={screen} style={{ scale }}>
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${d.video}?autoplay=1`}
              title={`${d.day} main hall recording`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)}>
              <AnimatePresence initial={false}>
                <motion.img
                  key={d.day}
                  src={d.photo}
                  alt=""
                  initial={{ clipPath: "inset(0 0 0 100%)", scale: 1.15 }}
                  animate={{ clipPath: "inset(0 0 0 0%)", scale: 1 }}
                  exit={{ opacity: 0.999 }}
                  transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
                />
              </AnimatePresence>
              <span className="watch__play">
                <i />
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5L19 12L8 19Z" /></svg>
              </span>
              <span className="watch__label">Play {d.day} main hall</span>
            </button>
          )}
        </motion.div>

        <div className="wrap watch__notes" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={d.day} className="watch__day" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}>
              <div>
                <p>{d.date}</p>
                <h3>{d.theme}</h3>
              </div>
              <ul>
                {d.topics.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
          <div className="watch__links">
            <p>Four halls were streamed over three days of talks and side events.</p>
            <Pill to={PATHS.programme}>Find a session</Pill>
            <a href={`https://www.youtube.com/live/${d.video}`} target="_blank" rel="noopener noreferrer">
              Open {d.day} on YouTube
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeSessions;
