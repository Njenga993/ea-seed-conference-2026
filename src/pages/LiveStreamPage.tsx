// pages/LiveStreamPage.tsx
// The programme. Choose a session and its hall's recording plays in the room at the top.
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SEO from "../components/SEO";
import { Closing, Page, PageHero } from "../components/page/PageParts";
import { Pill } from "../components/ui/Motion";
import { days, HALLS } from "../data/programme";
import type { Hall, Session } from "../data/programme";
import listening from "../assets/pages/listening.webp";
import poster1 from "../assets/event/auditorium.webp";
import poster2 from "../assets/event/woven-hats.webp";
import poster3 from "../assets/event/hero-dancing.webp";
import { PATHS } from "../data/paths";

const posters = [poster1, poster2, poster3];
const videoId = (url: string) => url.match(/live\/([\w-]+)/)?.[1] ?? "";

type Filter = "all" | Hall | "none";

// One recording per hall per day, described for video search.
const recordings = days.flatMap((d) => {
  const seen = new Map<string, Session>();
  d.slots.forEach((slot) => slot.sessions.forEach((s) => s.url && s.hall && !seen.has(s.url) && seen.set(s.url, s)));
  return [...seen.values()].map((s) => ({
    "@type": "VideoObject",
    name: `${d.tab}, ${s.hall}: Eastern Africa Indigenous Seed Conference 2026`,
    description: `Recording from ${s.hall === "Auditorium" ? "the auditorium" : `${s.hall} hall`} on ${d.date}. ${d.theme}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId(s.url)}/hqdefault.jpg`,
    uploadDate: d.slots[0].start,
    embedUrl: `https://www.youtube.com/embed/${videoId(s.url)}`,
  }));
});

const pageData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Recordings of the Eastern Africa Indigenous Seed Conference 2026",
  itemListElement: recordings.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
};

const LiveStreamPage = () => {
  const [dayAt, setDayAt] = useState(0);
  const [hall, setHall] = useState<Filter>("all");
  const [playing, setPlaying] = useState<Session | null>(null);
  const room = useRef<HTMLDivElement>(null);
  const day = days[dayAt];
  const main = day.slots.flatMap((s) => s.sessions).find((s) => s.hall === "Auditorium");

  const fits = (s: Session, f: Filter) => f === "all" || (f === "none" ? !s.hall : s.hall === f);
  const count = (f: Filter) => day.slots.reduce((n, slot) => n + slot.sessions.filter((s) => fits(s, f)).length, 0);
  const halls: { id: Filter; label: string }[] = [
    { id: "all" as Filter, label: "All halls" },
    ...HALLS.map((h) => ({ id: h as Filter, label: h as string })),
    { id: "none" as Filter, label: "Hall not listed" },
  ].filter((o) => count(o.id) > 0);
  const slots = day.slots.map((s) => ({ ...s, sessions: s.sessions.filter((x) => fits(x, hall)) })).filter((s) => s.sessions.length);

  const watch = (s: Session) => {
    setPlaying(s);
    room.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <SEO page="programme" data={pageData} />
      <Page>
        <PageHero
          name="Programme"
          photo={listening}
          alt="Rows of delegates listening in the auditorium"
          focus="50% 70%"
          narrow
          title="Take a seat"
          soft="in any hall"
          tag="17–19 November 2026"
          lead="Could not be in Nairobi, or could not be in four halls at once? Choose a day, find your session, and watch it here."
        >
          <Pill href="#programme">Browse the sessions</Pill>
        </PageHero>

        <section className="wrap sec prog" id="programme">
          <div className="prog__days" role="group" aria-label="Conference days">
            {days.map((d, i) => (
              <button
                key={d.id}
                type="button"
                aria-pressed={i === dayAt}
                onClick={() => {
                  setDayAt(i);
                  setHall("all");
                  setPlaying(null);
                }}
              >
                {i === dayAt && <motion.i layoutId="prog-day" transition={{ type: "spring", stiffness: 320, damping: 34 }} />}
                <strong>{d.tab}</strong>
                <span>{d.date.replace(" 2026", "")}</span>
              </button>
            ))}
          </div>

          <div className="prog__room" ref={room}>
            <div className="prog__screen">
              {playing ? (
                <iframe
                  key={playing.url}
                  src={`https://www.youtube-nocookie.com/embed/${videoId(playing.url)}?autoplay=1&rel=0`}
                  title={playing.topic}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <button type="button" onClick={() => main && setPlaying(main)} aria-label={`Play the ${day.tab} auditorium recording`}>
                  <AnimatePresence>
                    <motion.img key={dayAt} src={posters[dayAt]} alt="" initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} />
                  </AnimatePresence>
                  <span className="play"><i /><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5L19 12L8 19Z" /></svg></span>
                </button>
              )}
            </div>
            <div className="prog__now" aria-live="polite">
              <p>{playing ? `${day.tab}${playing.hall ? `, ${playing.hall}` : ""}` : day.date}</p>
              <h2>{playing ? playing.topic : day.theme.replace(/\.$/, "")}</h2>
              <p className="prog__hint">
                {playing
                  ? "Each hall was streamed as one recording per day, so skip forward to reach this session."
                  : "Press play for the auditorium, or pick any session below."}
              </p>
              {playing && <a href={playing.url} target="_blank" rel="noopener noreferrer">Open on YouTube</a>}
            </div>
          </div>

          <div className="chips" role="group" aria-label="Filter by hall">
            {halls.map((h) => (
              <button key={h.id} type="button" aria-pressed={hall === h.id} onClick={() => setHall(h.id)}>
                {h.label} <b>{count(h.id)}</b>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={`${dayAt}-${hall}`} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              {slots.map((slot) => (
                <article className="slot" key={slot.start}>
                  <header>
                    <h3>{slot.time}</h3>
                    <p>{slot.title}</p>
                  </header>
                  <ul>
                    {slot.sessions.map((s) => {
                      const on = playing === s;
                      const inner = (
                        <>
                          <span className="slot__what">
                            <span>{s.label}{s.hall ? `, ${s.hall}` : ""}</span>
                            <strong>{s.topic}</strong>
                          </span>
                          {s.url ? (
                            <span className="slot__go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5L19 12L8 19Z" /></svg>{on ? "Playing" : "Watch"}</span>
                          ) : (
                            <span className="slot__none">No recording link yet</span>
                          )}
                        </>
                      );
                      return (
                        <li key={s.label + s.topic} className={on ? "is-on" : ""}>
                          {s.url ? <button type="button" onClick={() => watch(s)}>{inner}</button> : <div>{inner}</div>}
                        </li>
                      );
                    })}
                  </ul>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
          <p className="fine">All times are East Africa Time (EAT, UTC+3).</p>
        </section>

        <Closing
          text="Looking for"
          soft="one voice?"
          actions={
            <>
              <Pill to={PATHS.contact}>Ask the team</Pill>
              <Pill tone="clear" to={PATHS.sideEvents}>Read about the side events</Pill>
            </>
          }
        >
          Tell us who spoke or what it was about, and the team will help you find the right recording.
        </Closing>
      </Page>
    </>
  );
};

export default LiveStreamPage;
