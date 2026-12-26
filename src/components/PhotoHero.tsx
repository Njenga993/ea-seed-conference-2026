// The opening screen used on every page: one photo across the full width, tinted green,
// with the logo's ring of seeds drawn around the part of the photo that matters.
import type { CSSProperties, ReactNode } from "react";
import { RING } from "../data/fieldMark";
import "../styles/photoHero.css";

interface PhotoHeroProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Centre of the ring on the photo, from 0 to 1 across and down. */
  focus: [number, number];
  /** Radius of the clear circle, as a share of the photo's height. */
  radius: number;
  children: ReactNode;
}

const PhotoHero = ({ src, alt, width, height, focus, radius, children }: PhotoHeroProps) => (
  <section
    className="ph"
    style={
      {
        "--ar": width / height,
        "--fx": focus[0],
        "--fy": focus[1],
        "--r": radius,
      } as CSSProperties
    }
  >
    <div className="ph__view">
      <div className="ph__stage">
        <img src={src} width={width} height={height} alt={alt} fetchPriority="high" />
        <span className="ph__clear" />
        <svg className="ph__ring" viewBox="-150 -150 300 300" aria-hidden="true">
          <path fill="#fff" d={RING} />
        </svg>
      </div>
    </div>
    <div className="ph__text">
      <div>{children}</div>
    </div>
  </section>
);

export default PhotoHero;
