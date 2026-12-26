// Cinematic opening: four full-width event photos. Each new one opens through a seed.
import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Pill, Title } from "../ui/Motion";
import welcome from "../../assets/event/hero-karibu.webp";
import seed from "../../assets/event/hero-seeds-in-palm.webp";
import dance from "../../assets/event/hero-dancing.webp";
import song from "../../assets/event/hero-singing.webp";

const scenes = [
  { photo: welcome, name: "The welcome", focus: "62% 40%", alt: "A delegate opens her arms wide in the conference hall" },
  { photo: seed, name: "The seed", focus: "64% 60%", alt: "Farmers hold out red and white maize seeds in their palms" },
  { photo: dance, name: "The dance", focus: "50% 40%", alt: "Delegates dancing together in the auditorium" },
  { photo: song, name: "The song", focus: "50% 50%", alt: "Four women sing and clap in the auditorium" },
];

const HomeHero = () => {
  const [now, setNow] = useState(0);
  const [last, setLast] = useState(0);
  const still = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const root = useRef<HTMLElement>(null);

  const go = (i: number) => {
    if (i === now) return;
    setLast(now);
    setNow(i);
  };

  // The photo leans gently towards the pointer.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 50, damping: 18 });
  const y = useSpring(my, { stiffness: 50, damping: 18 });
  const lean = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || still) return;
    mx.set((0.5 - e.clientX / window.innerWidth) * 36);
    my.set((0.5 - e.clientY / window.innerHeight) * 24);
  };

  // Scrolling away draws the frame in and leaves the words behind.
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const rise = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section className="hero" ref={root} onPointerMove={lean}>
      <motion.div className="hero__frame" style={{ scale }}>
        <motion.div className="hero__lens" style={{ x, y }}>
          {scenes.map((s, i) => (
            <div
              key={s.name}
              className={`hero__scene ${i === now ? "is-on" : i === last ? "is-under" : ""}`}
              role="img"
              aria-label={s.alt}
              aria-hidden={i !== now}
            >
              <img src={s.photo} alt="" style={{ objectPosition: s.focus }} fetchPriority={i === 0 ? "high" : "low"} />
            </div>
          ))}
        </motion.div>
        <div className="hero__tint" />

        <motion.div className="hero__text" style={{ y: rise, opacity: fade }}>
          <motion.p className="hero__when" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.7 }}>
            Nairobi, 17–20 November 2026
          </motion.p>
          <Title as="h1" now text="The right to food" soft="starts with seed" />
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
            <p className="hero__lead">
              The 1st Eastern Africa Indigenous Seed Conference brought farmers,
              seed custodians, researchers and policymakers together for four days.
            </p>
            <div className="hero__actions">
              <Pill href="#watch">Watch the sessions</Pill>
              <Pill tone="clear" href="#photos">See the photos</Pill>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="hero__scenes" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }}>
          {scenes.map((s, i) => (
            <button key={s.name} type="button" aria-pressed={i === now} onClick={() => go(i)}>
              <img src={s.photo} alt="" style={{ objectPosition: s.focus }} />
              <span>{s.name}</span>
              {i === now && !still && (
                <i style={{ animationPlayState: paused ? "paused" : "running" }} onAnimationEnd={() => go((i + 1) % scenes.length)} />
              )}
            </button>
          ))}
          {!still && (
            <button type="button" className="hero__pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play the photos" : "Pause the photos"}>
              <svg viewBox="0 0 24 24" aria-hidden="true">{paused ? <path d="M8 5L19 12L8 19Z" /> : <path d="M7 5H10V19H7ZM14 5H17V19H14Z" />}</svg>
            </button>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HomeHero;
