// The parts every inner page is built from: the photo opening, the record note,
// numbers, ticked lists, folding answers and the closing panel.
import { useId, useRef } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Count, GrowingMark, Rise, Title } from "../ui/Motion";
import { EVENT_HELD } from "../../data/edition";
import "../../styles/pages.css";
import { PATHS } from "../../data/paths";

const EASE = [0.2, 0.75, 0.2, 1] as const;
const SEED = "M0 -26.7C12.5 -19.1 17.1 -7.7 17.1 2.8C17.1 15.1 9.5 22.7 0 22.7C-9.5 22.7 -17.1 15.1 -17.1 2.8C-17.1 -7.7 -12.5 -19.1 0 -26.7Z";

export const Seed = () => (
  <svg className="seed" viewBox="-20 -30 40 56" aria-hidden="true"><path d={SEED} /></svg>
);

export const Page = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <main className={`ea page ${className}`}>
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </main>
);

interface HeroProps {
  name: string; // shown in the breadcrumb
  parent?: { to: string; label: string }; // the page above this one
  photo?: string;
  alt?: string;
  focus?: string; // object-position of the photo
  title: string;
  soft?: string;
  lead: ReactNode;
  tag?: string;
  tall?: boolean;
  narrow?: boolean; // keeps the text clear of people in the middle of the photo
  children?: ReactNode; // buttons under the text
  card?: ReactNode; // white card on the right
}

/** Full-width opening. The photo opens through a seed; without a photo it is a plain green panel. */
export const PageHero = ({ name, parent, photo, alt = "", focus = "50% 50%", title, soft, lead, tag, tall, narrow, children, card }: HeroProps) => {
  const root = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], still ? ["0%", "0%"] : ["0%", "16%"]);
  return (
    <section className={`phero ${tall ? "phero--tall" : ""} ${photo ? "" : "phero--plain"}`} ref={root}>
      {photo ? (
        <div className="phero__lens">
          <motion.img src={photo} alt={alt} style={{ y, objectPosition: focus }} fetchPriority="high" />
          <div className="phero__tint" />
        </div>
      ) : (
        <GrowingMark className="phero__mark" />
      )}
      <div className={`phero__in ${card ? "phero__in--card" : ""}`}>
        <div className={`phero__text ${narrow ? "phero__text--narrow" : ""}`}>
          <motion.nav aria-label="Breadcrumb" className="phero__crumbs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <Link to={PATHS.home}>Home</Link>
            {parent && (
              <>
                <Seed />
                <Link to={parent.to}>{parent.label}</Link>
              </>
            )}
            <Seed />
            <span aria-current="page">{name}</span>
          </motion.nav>
          {tag && (
            <motion.p className="phero__tag" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.7 }}>{tag}</motion.p>
          )}
          <Title as="h1" now text={title} soft={soft} />
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}>
            <p className="phero__lead">{lead}</p>
            {children && <div className="actions">{children}</div>}
          </motion.div>
        </div>
        {card && (
          <motion.div className="phero__card" initial={{ opacity: 0, y: 110 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1, ease: EASE }}>
            {card}
          </motion.div>
        )}
      </div>
    </section>
  );
};

/** Says plainly that a delegate page belongs to an event that has been held. */
export const HeldNote = ({ children }: { children?: ReactNode }) =>
  EVENT_HELD ? (
    <div className="held">
      <Seed />
      <p>
        <strong>The 2026 conference has taken place.</strong>{" "}
        {children ?? "This page is kept as its record, so the fees and dates below are those of 2026."}
      </p>
    </div>
  ) : null;

export interface Fact {
  label: string;
  value: ReactNode;
}

/** Label and value pairs, for the white hero card and for date tables. */
export const Facts = ({ items }: { items: Fact[] }) => (
  <dl className="facts">
    {items.map((f) => (
      <div key={f.label}>
        <dt>{f.label}</dt>
        <dd>{f.value}</dd>
      </div>
    ))}
  </dl>
);

export const Numbers = ({ items }: { items: { to: number; suffix?: string; label: string }[] }) => (
  <ul className="numbers">
    {items.map((n) => (
      <li key={n.label}>
        <strong><Count to={n.to} suffix={n.suffix} /></strong>
        <span>{n.label}</span>
      </li>
    ))}
  </ul>
);

/** A list ticked with seeds that drop in one after another. */
export const Ticks = ({ items, two }: { items: ReactNode[]; two?: boolean }) => (
  <motion.ul className={`ticks ${two ? "ticks--two" : ""}`} initial="out" whileInView="in" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.06 }}>
    {items.map((t, i) => (
      <motion.li key={i} variants={{ out: { opacity: 0, x: -18 }, in: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } } }}>
        <Seed />
        <span>{t}</span>
      </motion.li>
    ))}
  </motion.ul>
);

interface FoldProps {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}

/** A question that folds open. */
export const Fold = ({ title, open, onToggle, children }: FoldProps) => {
  const id = useId();
  return (
    <div className={`fold ${open ? "is-open" : ""}`}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span>{title}</span>
          <i aria-hidden="true" />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id={id} className="fold__body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: EASE }}>
            <div>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/** Section heading with an optional line of text beside it. */
export const Head = ({ text, soft, children }: { text: string; soft?: string; children?: ReactNode }) => (
  <div className="head">
    <Title text={text} soft={soft} />
    {children && <p>{children}</p>}
  </div>
);

/** Gold closing panel with the growing seed field. */
export const Closing = ({ text, soft, children, actions }: { text: string; soft?: string; children: ReactNode; actions: ReactNode }) => (
  <section className="wrap sec sec--last">
    <Rise className="closing">
      <div>
        <Title text={text} soft={soft} />
        <p>{children}</p>
        <div className="actions">{actions}</div>
      </div>
      <GrowingMark />
    </Rise>
  </section>
);
