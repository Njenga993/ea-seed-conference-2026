// Two rows of photos drifting in opposite directions. Point to pause, click to open.
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Title } from "../ui/Motion";
import custodian from "../../assets/event/seed-custodian.webp";
import cowpeas from "../../assets/event/cowpeas-calabash.webp";
import stage from "../../assets/event/stage-performance.webp";
import hats from "../../assets/event/delegates-hats-wide.webp";
import nuts from "../../assets/event/hero-hands.webp";
import dancing from "../../assets/event/hero-dancing.webp";
import visitors from "../../assets/event/exhibition-visitors.webp";
import singing from "../../assets/event/hero-singing.webp";
import kunde from "../../assets/event/white-kunde.webp";
import hall from "../../assets/event/auditorium.webp";

const photos = [
  { src: custodian, caption: "A seed custodian at her exhibition stand" },
  { src: stage, caption: "Performers on stage at the opening ceremony" },
  { src: cowpeas, caption: "Speckled cowpeas in a calabash" },
  { src: hats, caption: "Woven hats in the audience" },
  { src: singing, caption: "Singing together in the auditorium" },
  { src: nuts, caption: "Groundnuts, passed from hand to hand" },
  { src: dancing, caption: "Dancing in the auditorium" },
  { src: kunde, caption: "White kunde, labelled by hand" },
  { src: visitors, caption: "Visitors at the exhibition" },
  { src: hall, caption: "The whole hall on its feet" },
];
const rows = [photos.slice(0, 5), photos.slice(5)];

const HomePhotos = () => {
  const [open, setOpen] = useState<number | null>(null);
  const root = useRef<HTMLElement>(null);
  const back = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["0vw", "-16vw"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-16vw", "0vw"]);
  const viewer = useRef<HTMLDialogElement>(null);
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  useEffect(() => {
    if (open !== null && !viewer.current?.open) viewer.current?.showModal();
  }, [open]);

  return (
    <section className="photos" id="photos" ref={root}>
      <div className="wrap head">
        <Title text="The people" soft="and the seeds" />
        <p>From the opening ceremony, the hall and the exhibition stands. Choose a photo to see it large.</p>
      </div>
      {rows.map((row, r) => (
        <motion.div key={r} className="photos__row" style={{ x: r ? right : left }}>
          <div className={`photos__track ${r ? "photos__track--back" : ""}`}>
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1}>
                {row.map((p, i) => (
                  <li key={p.caption}>
                    <button
                      type="button"
                      tabIndex={copy ? -1 : 0}
                      onClick={(e) => {
                        back.current = e.currentTarget;
                        setOpen(r * 5 + i);
                      }}
                    >
                      <img src={p.src} alt={copy ? "" : p.caption} loading="lazy" />
                      <span>{p.caption}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </motion.div>
      ))}

      <dialog
        ref={viewer}
        className="ea viewer"
        aria-label="Photo viewer"
        onClose={() => {
          setOpen(null);
          back.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => e.target === e.currentTarget && viewer.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {open !== null && (
          <>
            <AnimatePresence mode="wait">
              <motion.figure key={open} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <img src={photos[open].src} alt={photos[open].caption} />
                <figcaption>{photos[open].caption}</figcaption>
              </motion.figure>
            </AnimatePresence>
            <div>
              <button type="button" onClick={() => step(-1)}>Previous</button>
              <button type="button" onClick={() => step(1)}>Next</button>
              <button type="button" onClick={() => viewer.current?.close()}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
};

export default HomePhotos;
