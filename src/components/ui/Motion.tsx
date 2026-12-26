// Small animated parts shared by every page.
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { GOLD_SEED, MARK } from "../../data/fieldMark";

const EASE = [0.2, 0.75, 0.2, 1] as const;

/** A heading whose words rise into place one after another. `soft` is set in the serif italic. */
export const Title = ({ as = "h2", text, soft, now = false, className }: { as?: "h1" | "h2"; text: string; soft?: string; now?: boolean; className?: string }) => {
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  const words = [...text.split(" ").map((w) => ({ w, s: false })), ...(soft ? soft.split(" ").map((w) => ({ w, s: true })) : [])];
  const play = now ? { animate: "in" } : { whileInView: "in", viewport: { once: true, amount: 0.5 } };
  return (
    <Tag className={className} initial="out" {...play} transition={{ staggerChildren: 0.07, delayChildren: now ? 0.35 : 0 }}>
      {words.map(({ w, s }, i) => (
        <span key={i}>
          <span className={`word ${s ? "word--soft" : ""}`}>
            <motion.span variants={{ out: { y: "130%", rotate: 5 }, in: { y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE } } }}>
              {w}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
};

/** Fades and lifts its content in when it scrolls into view. */
export const Rise = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8, delay, ease: EASE }}>
    {children}
  </motion.div>
);

const Word = ({ children, range, progress }: { children: string; range: [number, number]; progress: MotionValue<number> }) => {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

/** A paragraph that fills in word by word as you scroll. */
export const ScrollText = ({ text }: { text: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="scroll-text">
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
};

/** Counts up from zero the first time it is seen. */
export const Count = ({ to, suffix = "" }: { to: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const still = useReducedMotion();
  const show = (n: number) => `${Math.round(n).toLocaleString("en")}${suffix}`;
  useEffect(() => {
    if (!seen || !ref.current) return;
    const el = ref.current;
    const a = animate(still ? to : 0, to, { duration: still ? 0 : 2, ease: EASE, onUpdate: (v) => (el.textContent = show(v)) });
    return () => a.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, still, to]);
  return <span ref={ref}>{show(to)}</span>;
};

const Arrow = () => (
  <span className="pill__dot" aria-hidden="true">
    <svg viewBox="0 0 24 24"><path d="M7 17L17 7M8.5 7H17V15.5" /></svg>
    <svg viewBox="0 0 24 24"><path d="M7 17L17 7M8.5 7H17V15.5" /></svg>
  </span>
);

interface PillProps {
  children: ReactNode;
  tone?: "gold" | "green" | "white" | "clear";
  to?: string;
  href?: string;
  blank?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}

/** The site's button: a pill with an arrow that flies through when you point at it. */
export const Pill = ({ children, tone = "gold", to, href, blank, onClick, type = "button" }: PillProps) => {
  const cls = `pill pill--${tone}`;
  const inner = (
    <>
      <span>{children}</span>
      <Arrow />
    </>
  );
  if (to) return <Link className={cls} to={to} onClick={onClick}>{inner}</Link>;
  if (href)
    return (
      <a className={cls} href={href} onClick={onClick} {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  return <button className={cls} type={type} onClick={onClick}>{inner}</button>;
};

const seeds = MARK.split(/(?=M)/);

/** The logo, planted seed by seed. */
export const GrowingMark = ({ className }: { className?: string }) => (
  <motion.svg className={className} viewBox="-148 -152 296 296" aria-hidden="true" initial="out" whileInView="in" viewport={{ once: true, amount: 0.4 }} transition={{ staggerChildren: 0.035 }}>
    {seeds.map((d, i) => (
      <motion.path key={i} d={d} fill="currentColor" style={{ transformBox: "fill-box", transformOrigin: "center" }} variants={{ out: { scale: 0, opacity: 0 }, in: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 260, damping: 16 } } }} />
    ))}
    <motion.path d={GOLD_SEED} className="gold-seed" style={{ transformBox: "fill-box", transformOrigin: "center" }} variants={{ out: { scale: 0 }, in: { scale: [0, 1.5, 1], transition: { duration: 0.9 } } }} />
  </motion.svg>
);

/** A photo that drifts slower than the page inside its frame. */
export const Drift = ({ src, alt, className }: { src: string; alt: string; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return (
    <div ref={ref} className={`drift ${className ?? ""}`}>
      <motion.img src={src} alt={alt} style={{ y }} loading="lazy" />
    </div>
  );
};
