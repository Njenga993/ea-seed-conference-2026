// Full-screen photo viewer. Arrow keys move, Escape closes.
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { VisitPhoto } from "../../data/visits";

interface Props {
  photos: VisitPhoto[];
  at: number | null;
  onMove: (at: number | null) => void;
}

const PhotoViewer = ({ photos, at, onMove }: Props) => {
  const box = useRef<HTMLDialogElement>(null);
  const step = (by: number) => at !== null && onMove((at + by + photos.length) % photos.length);

  useEffect(() => {
    if (at !== null && !box.current?.open) box.current?.showModal();
  }, [at]);

  return (
    <dialog
      ref={box}
      className="ea viewer"
      aria-label="Photo viewer"
      onClose={() => onMove(null)}
      onClick={(e) => e.target === e.currentTarget && box.current?.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      {at !== null && photos[at] && (
        <>
          <AnimatePresence mode="wait">
            <motion.figure key={photos[at].src} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <img src={photos[at].src} alt={photos[at].caption} />
              <figcaption>{photos[at].caption}</figcaption>
            </motion.figure>
          </AnimatePresence>
          <div>
            <button type="button" onClick={() => step(-1)}>Previous</button>
            <button type="button" onClick={() => step(1)}>Next</button>
            <button type="button" onClick={() => box.current?.close()}>Close</button>
          </div>
        </>
      )}
    </dialog>
  );
};

export default PhotoViewer;
