// The network's numbers as real seeds: 1,200 seeds for the farmers, which gather into
// 125 seed banks. Seeds move out of the way of the pointer.
import { useEffect, useRef, useState } from "react";

const FARMERS = 1200; // one seed for every 100 farmers
const BANKS = 125;
const TURN = 2.399963; // the angle sunflower seeds grow at

type View = "farmers" | "banks";
const views: Record<View, { figure: string; label: string; key: string }> = {
  farmers: {
    figure: "120,000+",
    label: "farmers work with Seed Savers Network",
    key: "Each seed stands for 100 farmers.",
  },
  banks: {
    figure: "125",
    label: "community seed banks established",
    key: "Each seed stands for one community seed bank.",
  },
};

const SeedCount = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState<View>("farmers");
  const set = useRef<(v: View) => void>(() => {});

  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext("2d");
    if (!el || !c) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const x = new Float32Array(FARMERS);
    const y = new Float32Array(FARMERS);
    const s = new Float32Array(FARMERS);
    let now: View = "farmers";
    let size = 0;
    let raf = 0;
    let seen = false;
    let mx = -9999;
    let my = -9999;
    let sprite: HTMLCanvasElement;
    let gold: HTMLCanvasElement;

    const draw = (colour: string, px: number) => {
      const k = document.createElement("canvas");
      k.width = k.height = Math.ceil(px * 2);
      const g = k.getContext("2d")!;
      g.translate(px, px);
      g.fillStyle = colour;
      g.beginPath();
      g.moveTo(0, -px * 0.96);
      g.bezierCurveTo(px * 0.5, -px * 0.45, px * 0.66, px * 0.05, px * 0.6, px * 0.38);
      g.bezierCurveTo(px * 0.5, px * 1.1, -px * 0.5, px * 1.1, -px * 0.6, px * 0.38);
      g.bezierCurveTo(-px * 0.66, px * 0.05, -px * 0.5, -px * 0.45, 0, -px * 0.96);
      g.fill();
      return k;
    };
    const home = (i: number): [number, number, number] => {
      const R = size / 2;
      if (now === "farmers") {
        const r = R * 0.95 * Math.sqrt((i + 1.5) / FARMERS);
        return [R + r * Math.sin(i * TURN), R - r * Math.cos(i * TURN), R * 0.0215];
      }
      const j = i % BANKS;
      const r = R * 0.9 * Math.sqrt((j + 0.6) / BANKS);
      return [R + r * Math.sin(j * TURN), R - r * Math.cos(j * TURN), i < BANKS ? R * 0.064 : 0];
    };
    const frame = () => {
      raf = 0;
      c.clearRect(0, 0, el.width, el.height);
      const R = size / 2;
      const push = size * 0.13;
      let busy = false;
      for (let i = FARMERS - 1; i >= 0; i--) {
        let [hx, hy, hs] = home(i);
        const dx = hx - mx;
        const dy = hy - my;
        const d = Math.hypot(dx, dy);
        if (d < push && d > 0.01) {
          const f = ((push - d) / d) * 0.85;
          hx += dx * f;
          hy += dy * f;
        }
        const e = still ? 1 : 0.085 + (i % 7) * 0.008;
        x[i] += (hx - x[i]) * e;
        y[i] += (hy - y[i]) * e;
        s[i] += (hs - s[i]) * e;
        if (Math.abs(hx - x[i]) + Math.abs(hy - y[i]) > 0.15 || Math.abs(hs - s[i]) > 0.05) busy = true;
        if (s[i] < 0.4) continue;
        const a = Math.atan2(x[i] - R, R - y[i]);
        const w = s[i];
        const co = Math.cos(a);
        const si = Math.sin(a);
        c.setTransform(co, si, -si, co, x[i], y[i]);
        c.drawImage(i === 0 ? gold : sprite, -w, -w, w * 2, w * 2);
      }
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (busy && seen) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && seen) raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      const b = el.getBoundingClientRect().width;
      const first = !size;
      const old = size;
      size = Math.round(b * Math.min(window.devicePixelRatio || 1, 2));
      if (!size) return;
      el.width = el.height = size;
      sprite = draw("#12402b", size * 0.036);
      gold = draw("#f0ad2b", size * 0.036);
      for (let i = 0; i < FARMERS; i++) {
        if (first) {
          x[i] = y[i] = size / 2; // all sown from the middle
          s[i] = 0;
        } else {
          x[i] *= size / old;
          y[i] *= size / old;
          s[i] *= size / old;
        }
      }
      kick();
    };
    set.current = (v) => {
      now = v;
      kick();
    };
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      mx = ((e.clientX - b.left) / b.width) * size;
      my = ((e.clientY - b.top) / b.height) * size;
      kick();
    };
    const leave = () => {
      mx = my = -9999;
      kick();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        kick();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
    };
  }, []);

  const pick = (v: View) => {
    setView(v);
    set.current(v);
  };

  return (
    <div className="sc">
      <canvas ref={canvas} role="img" aria-label={`${views[view].figure} ${views[view].label}. ${views[view].key}`} />
      <div className="sc__views">
        {(Object.keys(views) as View[]).map((v) => (
          <button key={v} type="button" aria-pressed={v === view} onClick={() => pick(v)}>
            <strong>{views[v].figure}</strong>
            <span>{views[v].label}</span>
          </button>
        ))}
      </div>
      <p className="sc__key" aria-live="polite">{views[view].key}</p>
    </div>
  );
};

export default SeedCount;
