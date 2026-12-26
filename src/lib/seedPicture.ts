// Draws a photo out of seeds.
// The seeds are planted in rings, like the conference logo. Dark parts of the photo get
// big seeds, light parts get small ones. Where the pointer goes, the seeds swell, take
// on the photo's colours and close up until the real photo shows.
//
// Everything is one WebGL triangle and one shader, so it costs very little to run.
// Each picture needs two files: the photo, and a small "-tone" file
// (red = how dark, green = 1 on the subject and 0 on the background).

export interface SeedImage {
  photo: string;
  tone: string;
  width: number;
  height: number;
  /** The point on the photo the rings are planted around, 0 to 1. */
  focus: [number, number];
}

export interface SeedOptions {
  images: SeedImage[];
  /** Where the focus sits on the canvas, 0 to 1. A function so it can follow the screen size. */
  target: (w: number, h: number) => {
    x: number;
    y: number;
    scale?: number;
    /** Stand the photo on the bottom edge and let it leave gaps. */
    stand?: boolean;
  };
  /** cover: photo fills the canvas. contain: whole photo fits inside it. */
  fit: "cover" | "contain";
  /** Distance between rings in CSS pixels. */
  spacing: (w: number) => number;
  /** Show the photo's subject on white instead of the whole photo. */
  cutout?: boolean;
  /** Radius of the clearing around the pointer, in CSS pixels. */
  lens: (w: number) => number;
  /** Where the clearing drifts when nobody is touching the picture, on the photo, 0 to 1. */
  idle?: [number, number][];
  /** Another photo to open into when setOpen() rises, always filling the canvas. */
  into?: Omit<SeedImage, "tone">;
  /** Size of the faint seeds outside the subject, 0 to 1. */
  ground?: number;
}

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uDpr;
uniform sampler2D uPhotoA, uToneA, uPhotoB, uToneB, uPhotoC;
uniform vec4 uRectA, uRectB, uRectC; uniform float uInto;         // x, y, w, h of each photo in CSS px
uniform vec2 uFocus, uPointer;
uniform float uStep, uLens, uSwap, uOpen, uSow, uCut, uGround;
uniform vec3 uInk, uGold;
const float TAU = 6.2831853;

vec2 at(vec2 p, vec4 r){ return (p - r.xy) / r.zw; }
float inside(vec2 t){ vec2 s = step(vec2(0.0), t) * step(t, vec2(1.0)); return s.x * s.y; }
vec2 tone(sampler2D s, vec2 t){ return texture2D(s, clamp(t, 0.0, 1.0)).rg * inside(t); }

void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 v = p - uFocus;
  float r = length(v), th = atan(v.x, -v.y);
  float reach = length(uRes / uDpr);

  // How open is this spot? 0 = seeds, 1 = photo.
  float near = 1.0 - smoothstep(uLens * 0.45, uLens, distance(p, uPointer));
  float wave = 1.0 - smoothstep(-0.16, 0.0, r / reach - uOpen * 1.16);
  float open = max(near, wave * step(0.001, uOpen));

  // Swapping pictures runs outward from the centre, ring by ring.
  float sw = clamp(uSwap * 1.6 - r / reach * 1.2, 0.0, 1.0);
  float which = step(0.5, sw);
  float dip = abs(sw * 2.0 - 1.0);

  vec2 ta = at(p, uRectA), tb = at(p, uRectB);
  vec3 photo = mix(texture2D(uPhotoA, clamp(ta, 0.0, 1.0)).rgb, texture2D(uPhotoB, clamp(tb, 0.0, 1.0)).rgb, which);
  float subj = mix(tone(uToneA, ta).g, tone(uToneB, tb).g, which);
  float have = mix(inside(ta), inside(tb), which) * mix(1.0, smoothstep(0.35, 0.65, subj), uCut);
  photo = mix(vec3(1.0), photo, have);
  // Opening into another photo: that one follows the wave.
  photo = mix(photo, texture2D(uPhotoC, clamp(at(p, uRectC), 0.0, 1.0)).rgb, uInto * smoothstep(0.0, 0.12, wave) * step(0.001, uOpen));

  vec3 col = vec3(1.0);
  float k0 = floor(r / uStep + 0.5);
  float cover = 0.0; float soft = 0.0;
  for (int j = -1; j <= 1; j++) {
    float k = k0 + float(j);
    if (k < 1.0) continue;
    float n = floor(9.2 * k);
    // On arrival each ring turns into place.
    float turn = k * 2.39996 + (1.0 - uSow) * (1.0 - uSow) * (2.2 - 0.012 * k);
    float a = (floor((th - turn) / TAU * n + 0.5)) / n * TAU + turn;
    for (int i = -1; i <= 1; i++) {
      float b = a + float(i) * TAU / n;
      vec2 dir = vec2(sin(b), -cos(b));
      vec2 c = uFocus + dir * k * uStep;
      vec2 A = tone(uToneA, at(c, uRectA)), B = tone(uToneB, at(c, uRectB));
      vec2 T = mix(A, B, which);
      float s = max(T.r * 0.84, uGround * (1.0 - T.g)) * dip;
      s *= smoothstep(0.0, 0.25, uSow * 1.35 - k * uStep / reach);
      float wv = wave * step(0.001, uOpen);
      float o = max(1.0 - smoothstep(uLens * 0.45, uLens, distance(c, uPointer)), wv);
      s = mix(s, 1.75, o * o * mix(1.0, T.g, uCut * (1.0 - uInto * step(0.001, wv))));
      if (s < 0.03) continue;
      vec2 q = p - c;
      float y = dot(q, dir) / (uStep * 0.62 * sqrt(s));            // along the seed, tip outward
      float x = dot(q, vec2(-dir.y, dir.x));
      if (abs(y) >= 1.0) continue;
      float half_ = uStep * 0.44 * sqrt(s) * pow(1.0 - y, 0.78) * pow(1.0 + y, 0.5);
      float hit = smoothstep(0.65, -0.65, (abs(x) - half_) * uDpr);
      if (hit > cover) { cover = hit; soft = 1.0 - max(T.g, o); }
    }
  }
  vec3 seed = mix(mix(uInk, vec3(0.70, 0.78, 0.72), soft), photo, smoothstep(0.05, 0.7, open));
  col = mix(col, seed, cover);
  col = mix(col, photo, smoothstep(0.72, 1.0, open));

  // The one gold seed, at the centre of everything.
  float gs = uStep * 1.55 * smoothstep(0.0, 0.4, uSow);
  float gy = -v.y / gs;
  if (abs(gy) < 1.0) {
    float gw = gs * 0.7 * pow(1.0 - gy, 0.78) * pow(1.0 + gy, 0.5);
    float g = smoothstep(0.7, -0.7, (abs(v.x) - gw) * uDpr) * (1.0 - smoothstep(0.3, 0.9, open));
    float halo = smoothstep(0.7, -0.7, (length(vec2(v.x * 1.15, v.y)) - gs * 1.35) * uDpr) * (1.0 - smoothstep(0.3, 0.9, open));
    col = mix(col, vec3(1.0), halo);
    col = mix(col, uGold, g);
  }
  gl_FragColor = vec4(col, 1.0);
}`;

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((ok, no) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = no;
    im.src = src;
  });

export class SeedPicture {
  private canvas: HTMLCanvasElement;
  private o: SeedOptions;
  private gl: WebGLRenderingContext;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private tex: { photo: WebGLTexture; tone: WebGLTexture }[] = [];
  private into: WebGLTexture | null = null;
  private raf = 0;
  private w = 1;
  private h = 1;
  private dpr = 1;
  private from = 0;
  private to = 0;
  private swap = 1;
  private sow = 0;
  private open = 0;
  private openTo = 0;
  private visible = false;
  private dead = false;
  private last = 0;
  private clock = 0; // seconds the clearing has been drifting
  private started = 0;
  private pointer: [number, number] = [-9999, -9999];
  private goal: [number, number] | null = null;
  private lens = 0;
  private still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  private io: IntersectionObserver;
  private ro: ResizeObserver;

  /** Throws when the browser has no WebGL, so the caller can show the plain photo. */
  constructor(canvas: HTMLCanvasElement, o: SeedOptions) {
    this.canvas = canvas;
    this.o = o;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: "low-power" });
    if (!gl) throw new Error("no webgl");
    this.gl = gl;
    const make = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(prog, 0, "p");
    gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
    for (const n of ["uRes", "uDpr", "uPhotoA", "uToneA", "uPhotoB", "uToneB", "uPhotoC", "uRectC", "uInto", "uRectA", "uRectB", "uFocus", "uPointer", "uStep", "uLens", "uSwap", "uOpen", "uSow", "uCut", "uGround", "uInk", "uGold"])
      this.u[n] = gl.getUniformLocation(prog, n);
    ["uPhotoA", "uToneA", "uPhotoB", "uToneB", "uPhotoC"].forEach((n, i) => gl.uniform1i(this.u[n], i));
    gl.uniform3f(this.u.uInk, 18 / 255, 64 / 255, 43 / 255);
    gl.uniform3f(this.u.uGold, 240 / 255, 173 / 255, 43 / 255);
    gl.uniform1f(this.u.uCut, o.cutout ? 1 : 0);
    gl.uniform1f(this.u.uGround, o.ground ?? 0);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.io = new IntersectionObserver(
      ([e]) => {
        this.visible = e.isIntersecting;
        if (this.visible) this.begin();
      },
      { rootMargin: "120px" },
    );
    this.io.observe(canvas);
  }

  private begin() {
    if (!this.started) {
      this.started = 1;
      this.load();
    }
    this.kick();
  }

  // The first picture loads first; the rest follow once it is on screen.
  private async load() {
    for (let i = 0; i < this.o.images.length; i++) {
      const im = this.o.images[i];
      try {
        const [photo, tone] = await Promise.all([loadImage(im.photo), loadImage(im.tone)]);
        if (this.dead) return;
        this.tex[i] = { photo: this.upload(photo), tone: this.upload(tone) };
      } catch {
        return;
      }
      if (i === 0) {
        this.last = 0;
        if (this.o.into)
          loadImage(this.o.into.photo).then((x) => {
            if (this.dead) return;
            this.into = this.upload(x);
            this.kick();
          }, () => {});
      }
      this.kick();
    }
  }

  private upload(im: HTMLImageElement) {
    const gl = this.gl;
    const t = gl.createTexture()!;
    const max = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
    let src: TexImageSource = im;
    if (im.width > max) {
      const c = document.createElement("canvas");
      c.width = max;
      c.height = Math.round((im.height * max) / im.width);
      c.getContext("2d")!.drawImage(im, 0, 0, c.width, c.height);
      src = c;
    }
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  }

  private resize() {
    const b = this.canvas.getBoundingClientRect();
    this.w = Math.max(1, b.width);
    this.h = Math.max(1, b.height);
    this.dpr = Math.min(window.devicePixelRatio || 1, this.w > 900 ? 1.5 : 2);
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.kick();
  }

  // Place a photo so its focus lands on the target without leaving a gap (cover).
  private rect(im: SeedImage): [number, number, number, number] {
    const t = this.o.target(this.w, this.h);
    const ar = im.width / im.height;
    const pick = this.o.fit === "cover" ? Math.max : Math.min;
    const w = pick(this.w, this.h * ar) * (t.scale ?? 1);
    const h = w / ar;
    let x = t.x * this.w - im.focus[0] * w;
    let y = t.y * this.h - im.focus[1] * h;
    if (t.stand) {
      y = this.h - h;
      return [x, y, w, h];
    }
    if (this.o.fit === "cover") {
      x = Math.min(0, Math.max(this.w - w, x));
      y = Math.min(0, Math.max(this.h - h, y));
    }
    return [x, y, w, h];
  }

  // The photo it opens into always covers the canvas.
  private coverRect(im: { width: number; height: number; focus: [number, number] }): [number, number, number, number] {
    const ar = im.width / im.height;
    const w = Math.max(this.w, this.h * ar);
    const h = w / ar;
    return [
      Math.min(0, Math.max(this.w - w, 0.5 * this.w - im.focus[0] * w)),
      Math.min(0, Math.max(this.h - h, 0.5 * this.h - im.focus[1] * h)),
      w,
      h,
    ];
  }

  /** Point at a spot, in CSS pixels from the canvas corner. null = let it drift. */
  point(p: [number, number] | null) {
    this.goal = p;
    this.kick();
  }
  /** 0 = all seeds, 1 = the whole photo. */
  setOpen(v: number, now = false) {
    this.openTo = v;
    if (now) this.open = v;
    this.kick();
  }
  show(i: number) {
    if (i === this.to) return;
    this.from = this.to;
    this.to = i;
    this.swap = this.still ? 1 : 0;
    this.kick();
  }
  destroy() {
    this.dead = true;
    if (this.into) this.gl.deleteTexture(this.into);
    cancelAnimationFrame(this.raf);
    this.io.disconnect();
    this.ro.disconnect();
    this.tex.forEach((t) => {
      this.gl.deleteTexture(t.photo);
      this.gl.deleteTexture(t.tone);
    });
  }

  private kick() {
    if (!this.raf && this.visible && !this.dead) this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number) => {
    this.raf = 0;
    const gl = this.gl;
    const b = this.tex[this.to];
    if (!this.tex[0]) return;
    const dt = this.last ? Math.min(0.05, (now - this.last) / 1000) : 0;
    this.last = now;
    let busy = false;
    if (!this.goal && this.sow > 0.75) this.clock += dt;

    this.sow = this.still ? 1 : Math.min(1, this.sow + dt / 1.9);
    if (this.sow < 1) busy = true;
    if (b && this.swap < 1) {
      this.swap = Math.min(1, this.swap + dt / 1.1);
      busy = true;
    } else if (!b) busy = true;
    this.open += (this.openTo - this.open) * (this.still ? 1 : Math.min(1, dt * 9));
    if (Math.abs(this.openTo - this.open) > 0.001) busy = true;
    else this.open = this.openTo;

    const ia = this.o.images[this.from];
    const ib = this.o.images[b ? this.to : this.from];
    const ra = this.rect(ia);
    const rb = this.rect(ib);
    const fx = rb[0] + ib.focus[0] * rb[2];
    const fy = rb[1] + ib.focus[1] * rb[3];

    // Clearing: follow the pointer, or drift along the idle path.
    let goal = this.goal;
    let size = this.o.lens(this.w);
    if (!goal) {
      const path = this.o.idle;
      if (path?.length) {
        const s = this.still ? 0 : (this.clock / 5.2) % path.length;
        const i = Math.floor(s);
        const f = s - i;
        const e = f * f * (3 - 2 * f);
        const p = path[i];
        const q = path[(i + 1) % path.length];
        goal = [rb[0] + (p[0] + (q[0] - p[0]) * e) * rb[2], rb[1] + (p[1] + (q[1] - p[1]) * e) * rb[3]];
        size *= 0.8;
        if (!this.still && path.length > 1) busy = true;
      } else size = 0;
    }
    if (this.sow < 0.75) size = 0;
    if (goal) {
      const ease = this.pointer[0] < -999 || this.lens < 2 ? 1 : Math.min(1, dt * 9);
      this.pointer = [this.pointer[0] + (goal[0] - this.pointer[0]) * ease, this.pointer[1] + (goal[1] - this.pointer[1]) * ease];
      if (Math.hypot(goal[0] - this.pointer[0], goal[1] - this.pointer[1]) > 0.3) busy = true;
    }
    this.lens += (size - this.lens) * (this.still ? 1 : Math.min(1, dt * 5));
    if (Math.abs(size - this.lens) > 0.3) busy = true;

    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    const A = this.tex[this.from] ?? this.tex[0];
    const B = b ?? A;
    const C = this.o.into && this.into;
    [A.photo, A.tone, B.photo, B.tone, C || A.photo].forEach((t, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
    });
    gl.uniform2f(this.u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(this.u.uDpr, this.dpr);
    gl.uniform4f(this.u.uRectA, ...ra);
    gl.uniform4f(this.u.uRectB, ...rb);
    gl.uniform4f(this.u.uRectC, ...(this.o.into ? this.coverRect(this.o.into) : ra));
    gl.uniform1f(this.u.uInto, C ? 1 : 0);
    gl.uniform2f(this.u.uFocus, fx, fy);
    gl.uniform2f(this.u.uPointer, ...this.pointer);
    gl.uniform1f(this.u.uStep, this.o.spacing(this.w));
    gl.uniform1f(this.u.uLens, Math.max(0.001, this.lens));
    gl.uniform1f(this.u.uSwap, b ? this.swap : 0);
    gl.uniform1f(this.u.uOpen, this.open);
    gl.uniform1f(this.u.uSow, this.sow);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (busy) this.kick();
    else this.last = 0;
  };
}
