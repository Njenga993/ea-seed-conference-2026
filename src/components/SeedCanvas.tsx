// A photo made of seeds. See lib/seedPicture.ts for how it works.
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { Ref } from "react";
import { SeedPicture } from "../lib/seedPicture";
import type { SeedOptions } from "../lib/seedPicture";
import "../styles/seedCanvas.css";

export interface SeedHandle {
  setOpen: (v: number, now?: boolean) => void;
  show: (i: number) => void;
}

interface Props extends SeedOptions {
  alt: string;
  className?: string;
  /** Element that listens for the pointer. Defaults to the picture itself. */
  area?: React.RefObject<HTMLElement | null>;
  ref?: Ref<SeedHandle>;
}

const SeedCanvas = ({ alt, className = "", area, ref, ...options }: Props) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const picture = useRef<SeedPicture | null>(null);
  const [plain, setPlain] = useState(false); // no WebGL: show the photo itself
  const [shown, setShown] = useState(0);
  const opts = useRef(options);

  useImperativeHandle(ref, () => ({
    setOpen: (v, now) => picture.current?.setOpen(v, now),
    show: (i) => {
      setShown(i);
      picture.current?.show(i);
    },
  }));

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let pic: SeedPicture;
    try {
      pic = new SeedPicture(el, opts.current);
    } catch {
      setPlain(true);
      return;
    }
    picture.current = pic;
    const zone = area?.current ?? el;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      pic.point([e.clientX - b.left, e.clientY - b.top]);
    };
    const leave = () => pic.point(null);
    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerdown", move);
    zone.addEventListener("pointerleave", leave);
    zone.addEventListener("pointercancel", leave);
    return () => {
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerdown", move);
      zone.removeEventListener("pointerleave", leave);
      zone.removeEventListener("pointercancel", leave);
      pic.destroy();
      picture.current = null;
    };
  }, [area]);

  const im = options.images[Math.min(shown, options.images.length - 1)];
  return plain ? (
    <img
      className={`seed-canvas seed-canvas--${options.fit} ${className}`}
      src={im.photo}
      alt={alt}
      style={{ objectPosition: `${im.focus[0] * 100}% ${im.focus[1] * 100}%` }}
    />
  ) : (
    <canvas ref={canvas} className={`seed-canvas ${className}`} role="img" aria-label={alt} />
  );
};

export default SeedCanvas;
