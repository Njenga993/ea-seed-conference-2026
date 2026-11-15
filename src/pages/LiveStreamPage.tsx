// pages/LiveStreamPage.tsx
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Clock, ExternalLink, MapPin, Play } from "lucide-react";

import "../styles/liveStreamPage.css";

const SITE_URL = "https://eaindigenousseedconference.org";
const PAGE_URL = `${SITE_URL}/live-streams`;

// ── YouTube links, one per hall per day ──────────────────────────────────────
const LINKS = {
  day1: {
    auditorium: "https://www.youtube.com/live/H72exMvIrKY?si=TBt_4GE3qqT3bUAI",
    mogadishu: "https://youtube.com/live/PNKgMnSoTUo?feature=share",
    kampala: "https://youtube.com/live/oPoD_rACYiE?feature=share",
    dodoma: "https://youtube.com/live/YJ_2h3arWiY?feature=share",
  },
  day2: {
    auditorium: "https://www.youtube.com/live/PD4A08wMB8E?si=smjcDpUvzqo0ODVB",
    mogadishu: "https://www.youtube.com/live/FBBIwTA5t3s?si=xeJUYcLjsvz7CGJM",
    // No separate Kampala link was supplied for Day 2, so the Day 1 link is used.
    kampala: "https://youtube.com/live/oPoD_rACYiE?feature=share",
    dodoma: "https://youtube.com/live/lFwhAsTwFM4?feature=share",
    // Tree Seed Systems has its own link in the schedule.
    treeSeeds: "https://youtube.com/live/dQDT3zcXspg?feature=share",
  },
  day3: {
    auditorium: "https://www.youtube.com/live/yM2hbwxlzCY?si=qOqGRsHKtLsCyrA7",
    mogadishu: "https://www.youtube.com/live/k2Tfpjem_qI?si=sIpLoslhnsPsvyhb",
    kampala: "https://www.youtube.com/live/HYEkkxmWNjI?si=MXO_36EvJBncw5k-",
    dodoma: "https://www.youtube.com/live/9Dh3XsE6nWg?si=Xn7LjcDV0u-Z-yxd",
  },
};

// ── Data ─────────────────────────────────────────────────────────────────────
type Hall = "Auditorium" | "Mogadishu" | "Kampala" | "Dodoma";

interface Session {
  label: string; // "Breakout Session 1 – Part A", "Side Event 2" ...
  topic: string;
  hall?: Hall; // left out where the room is not confirmed yet
  url: string;
}

interface Slot {
  title: string; // "Breakout sessions" or "Side events"
  time: string; // shown on the page
  start: string; // ISO with Nairobi offset, used for the "Live now" badge
  end: string;
  sessions: Session[];
}

interface Day {
  id: string;
  tab: string;
  date: string;
  theme: string;
  slots: Slot[];
}

const HALLS: Hall[] = ["Auditorium", "Mogadishu", "Kampala", "Dodoma"];

const days: Day[] = [
  {
    id: "day-1",
    tab: "Day 1",
    date: "Tuesday, 17 November 2026",
    theme: "Opening conversations, farmer-led advocacy and seed conservation.",
    slots: [
      {
        title: "Breakout sessions",
        time: "11:00 AM – 1:00 PM",
        start: "2026-11-17T11:00:00+03:00",
        end: "2026-11-17T13:00:00+03:00",
        sessions: [
          { label: "Breakout Session 1 – Part A", topic: "Farmer-led Advocacy for Seed Sovereignty", hall: "Mogadishu", url: LINKS.day1.mogadishu },
          { label: "Breakout Session 1 – Part B", topic: "Incentivising Conservation", hall: "Mogadishu", url: LINKS.day1.mogadishu },
          { label: "Breakout Session 2 – Part A", topic: "Conservation and Use of Livestock Genetic Resources", hall: "Auditorium", url: LINKS.day1.auditorium },
          { label: "Breakout Session 2 – Part B", topic: "Conservation through Field Genebanks", hall: "Auditorium", url: LINKS.day1.auditorium },
          { label: "Breakout Session 3", topic: "Building a Regional Community of Practice for Farmer Managed Seed Systems in Eastern Africa", hall: "Kampala", url: LINKS.day1.kampala },
          { label: "Breakout Session 4", topic: "Artistic Expression on Seed", hall: "Dodoma", url: LINKS.day1.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "3:00 – 5:00 PM",
        start: "2026-11-17T15:00:00+03:00",
        end: "2026-11-17T17:00:00+03:00",
        sessions: [
          { label: "Side Event 1", topic: "Building a Community of Practice for Farmer Managed Seed Systems", hall: "Auditorium", url: LINKS.day1.auditorium },
          { label: "Side Event 2", topic: "From the Courtroom to the Shamba: Operationalizing the Landmark Seed Law Victory for Farmer-Managed Seed Systems", hall: "Mogadishu", url: LINKS.day1.mogadishu },
          { label: "Side Event 3", topic: "PELUM Uganda", hall: "Kampala", url: LINKS.day1.kampala },
          { label: "Side Event 4", topic: "Beyond Seeds: Transforming Gender and Power Relations for Women Leadership, Seed Sovereignty and the Right to Food", hall: "Dodoma", url: LINKS.day1.dodoma },
        ],
      },
    ],
  },
  {
    id: "day-2",
    tab: "Day 2",
    date: "Wednesday, 18 November 2026",
    theme: "Indigenous knowledge, farmer seed enterprises, policy and inclusive seed systems.",
    slots: [
      {
        title: "Breakout sessions",
        time: "9:00 – 10:30 AM",
        start: "2026-11-18T09:00:00+03:00",
        end: "2026-11-18T10:30:00+03:00",
        sessions: [
          { label: "Breakout Session 1", topic: "Role of Indigenous Knowledge in FMSS", hall: "Auditorium", url: LINKS.day2.auditorium },
          { label: "Breakout Session 2", topic: "Farmer Seed Enterprises", hall: "Mogadishu", url: LINKS.day2.mogadishu },
          { label: "Breakout Session 3", topic: "Tree Seed Systems", hall: "Mogadishu", url: LINKS.day2.treeSeeds },
          { label: "Breakout Session 4", topic: "Hands-on Work on Seed Bead Making / Seed Mosaic", hall: "Dodoma", url: LINKS.day2.dodoma },
        ],
      },
      {
        title: "Breakout sessions",
        time: "11:00 AM – 12:30 PM",
        start: "2026-11-18T11:00:00+03:00",
        end: "2026-11-18T12:30:00+03:00",
        sessions: [
          { label: "Breakout Session 1", topic: "Participatory Plant Breeding: Characterization and Documentation", hall: "Auditorium", url: LINKS.day2.auditorium },
          { label: "Breakout Session 2", topic: "Advancing Inclusive Seed Policy: Farmers' Seed Systems, Biodiversity, and Regional Frameworks", hall: "Mogadishu", url: LINKS.day2.mogadishu },
          { label: "Breakout Session 3", topic: "Gender Equity and Social Inclusion in Seed Initiatives", hall: "Kampala", url: LINKS.day2.kampala },
          { label: "Breakout Session 4 – Part A", topic: "Research Papers and Books (Poster Presentations)", hall: "Dodoma", url: LINKS.day2.dodoma },
          { label: "Breakout Session 4 – Part B", topic: "Zumba / Yoga", hall: "Dodoma", url: LINKS.day2.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "1:30 – 3:30 PM",
        start: "2026-11-18T13:30:00+03:00",
        end: "2026-11-18T15:30:00+03:00",
        // Rooms are not confirmed yet. Links follow the order used on Day 1:
        // 1st = Auditorium, 2nd = Mogadishu, 3rd = Kampala, 4th = Dodoma.
        sessions: [
          { label: "Side Event Session 1", topic: "Defining the Role of Farmers and Communities in Strengthening Tree Seed Systems for Inclusive Landscape Restoration", url: LINKS.day2.auditorium },
          { label: "Side Event Session 1", topic: "Building Collective Power on Food Sovereignty, Environmental Justice, and Farmers' Rights", url: LINKS.day2.mogadishu },
          { label: "Side Event Session 1", topic: "Scaling up Agroecology Initiatives for Soil Health, Climate Resilience, Economic Stability, and Sustainable Healthy Food Systems", url: LINKS.day2.kampala },
          { label: "Side Event Session 1", topic: "Indigenous Seed Conservation Practices", url: LINKS.day2.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "4:00 – 6:00 PM",
        start: "2026-11-18T16:00:00+03:00",
        end: "2026-11-18T18:00:00+03:00",
        sessions: [
          { label: "Side Event Session 2", topic: "Open-source for Seed Sovereignty, Biodiversity and Food Security", url: LINKS.day2.auditorium },
          { label: "Side Event Session 2", topic: "Increasing Space for Farmers' Seeds in Eastern Africa: Regional Experiences, Case Studies and Policy Lessons", url: LINKS.day2.mogadishu },
          { label: "Side Event Session 2", topic: "Efficient Governance and Coordination Structures for the Domestication of the African Union FMSS Framework", url: LINKS.day2.kampala },
          { label: "Side Event Session 2", topic: "Gender Equality and Social Inclusion in Farmer-Managed Seed Systems: Farmers' Experiences and Perspectives", url: LINKS.day2.dodoma },
        ],
      },
    ],
  },
  {
    id: "day-3",
    tab: "Day 3",
    date: "Thursday, 19 November 2026",
    theme: "Data sovereignty, climate resilience, conservation and collective action.",
    slots: [
      {
        title: "Breakout sessions",
        time: "9:00 – 10:30 AM",
        start: "2026-11-19T09:00:00+03:00",
        end: "2026-11-19T10:30:00+03:00",
        sessions: [
          { label: "Breakout Session 1", topic: "Data Sovereignty and Trends in FMSS", hall: "Auditorium", url: LINKS.day3.auditorium },
          { label: "Breakout Session 2", topic: "Climate Change and Resilience", hall: "Mogadishu", url: LINKS.day3.mogadishu },
          { label: "Breakout Session 3", topic: "Conservation through Utilization / Conservation and Use of NUS", hall: "Kampala", url: LINKS.day3.kampala },
          { label: "Breakout Session 4 – Part A", topic: "Bio Inputs in Seeds: Seed Coating and Seed Pelleting", hall: "Dodoma", url: LINKS.day3.dodoma },
          { label: "Breakout Session 4 – Part B", topic: "Meditation with Nature / Group Games", hall: "Dodoma", url: LINKS.day3.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "11:00 AM – 12:30 PM",
        start: "2026-11-19T11:00:00+03:00",
        end: "2026-11-19T12:30:00+03:00",
        sessions: [
          { label: "Side Event 1", topic: "Role of the Community Seed Bank in Addressing and Strengthening Emergency Seed Response and Climate Resilience in Eastern Africa", url: LINKS.day3.auditorium },
          { label: "Side Event 2", topic: "Power for Food Partnership", url: LINKS.day3.mogadishu },
          { label: "Side Event 3", topic: "African Women Collaborative for Healthy Food Systems", url: LINKS.day3.kampala },
          { label: "Side Event 4", topic: "Whose Seeds Count? Advancing Farmers' Seed Rights and Inclusive Recognition of Farmer Varieties in East Africa", url: LINKS.day3.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "1:30 – 3:00 PM",
        start: "2026-11-19T13:30:00+03:00",
        end: "2026-11-19T15:00:00+03:00",
        sessions: [
          { label: "Side Event 1", topic: "ISFAA & Greenpeace Africa", url: LINKS.day3.auditorium },
          { label: "Side Event 2", topic: "Facilitating Inter-generational Knowledge Sharing on Indigenous Seeds and Farm Diversity for a Climate Resilient and Food Secure Future", url: LINKS.day3.mogadishu },
          { label: "Side Event 3", topic: "INOFO Africa & Wing Farm", hall: "Kampala", url: LINKS.day3.kampala },
        ],
      },
    ],
  },
];

// ── Structured data ──────────────────────────────────────────────────────────
const pageData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Live Streams | EA-ISC 2026",
  description:
    "Watch the 1st Eastern Africa Indigenous Seed Conference 2026 live on YouTube. Find the stream for every session by day, time and hall.",
  url: PAGE_URL,
};

const breadcrumbData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Live Streams", item: PAGE_URL },
  ],
};

// ── Helpers ──────────────────────────────────────────────────────────────────
const useNow = (intervalMs = 30000) => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
};

// Open on today's programme day while the conference is running.
const pickInitialDay = (now: number): string => {
  const current = days.find((day) => {
    const last = day.slots[day.slots.length - 1];
    return now <= new Date(last.end).getTime();
  });
  return (current ?? days[days.length - 1]).id;
};

type HallFilter = "all" | Hall | "tbc";

// ── Component ────────────────────────────────────────────────────────────────
const LiveStreamPage = () => {
  const now = useNow();
  const [activeDayId, setActiveDayId] = useState<string>(() =>
    pickInitialDay(Date.now())
  );
  const [hall, setHall] = useState<HallFilter>("all");

  const day = days.find((d) => d.id === activeDayId) ?? days[0];

  const matches = (s: Session) =>
    hall === "all" ? true : hall === "tbc" ? !s.hall : s.hall === hall;

  const visibleSlots = useMemo(
    () =>
      day.slots
        .map((slot) => ({ ...slot, sessions: slot.sessions.filter(matches) }))
        .filter((slot) => slot.sessions.length > 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [day, hall]
  );

  const isLive = (slot: Slot) =>
    now >= new Date(slot.start).getTime() && now < new Date(slot.end).getTime();

  const liveCount = (d: Day) => d.slots.filter(isLive).length;

  const hallCount = (h: HallFilter) =>
    day.slots.reduce(
      (n, slot) =>
        n +
        slot.sessions.filter((s) =>
          h === "all" ? true : h === "tbc" ? !s.hall : s.hall === h
        ).length,
      0
    );

  const allOptions: { id: HallFilter; label: string }[] = [
    { id: "all", label: "All halls" },
    ...HALLS.map((h) => ({ id: h as HallFilter, label: h as string })),
    { id: "tbc", label: "Hall to be confirmed" },
  ];
  const hallOptions = allOptions.filter(
    (o) => o.id === "all" || hallCount(o.id) > 0
  );

  return (
    <>
      <Helmet>
        <title>Live Streams | EA-ISC 2026</title>
        <meta
          name="description"
          content="Watch EA-ISC 2026 live on YouTube. Find the stream for every breakout session and side event by day, time and hall."
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content="Live Streams | EA-ISC 2026" />
        <meta
          property="og:description"
          content="Follow the 1st Eastern Africa Indigenous Seed Conference live on YouTube, hall by hall."
        />
        <meta property="og:site_name" content="EA-ISC 2026" />
        <script type="application/ld+json">{JSON.stringify(pageData)}</script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbData)}
        </script>
      </Helmet>

      <div className="yt-page">
        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="yt-hero" aria-label="Live streams hero">
          <div className="yt-container">
            <nav className="yt-breadcrumb" aria-label="Breadcrumb">
              <Link to="/" className="yt-breadcrumb-link">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="yt-breadcrumb-current">Live Streams</span>
            </nav>

            <span className="yt-badge">17 – 20 November 2026</span>
            <h1>Watch EA-ISC 2026 Live</h1>
            <p className="yt-hero-lead">
              Can't be in Nairobi? Follow the conference on YouTube. Choose a
              day, find your session, and open the stream for its hall.
            </p>
          </div>
        </section>

        {/* ── Day tabs ──────────────────────────────────────────────────── */}
        <nav className="yt-days" aria-label="Conference days">
          <div className="yt-container yt-days-inner" role="tablist">
            {days.map((d) => {
              const active = d.id === activeDayId;
              const live = liveCount(d) > 0;
              return (
                <button
                  type="button"
                  role="tab"
                  key={d.id}
                  id={`tab-${d.id}`}
                  aria-selected={active}
                  aria-controls="yt-panel"
                  className={`yt-tab ${active ? "is-active" : ""}`}
                  onClick={() => {
                    setActiveDayId(d.id);
                    setHall("all");
                  }}
                >
                  <span className="yt-tab-day">{d.tab}</span>
                  <span className="yt-tab-date">
                    {d.date.slice(0, 3)}{" "}
                    {d.date
                      .split(", ")[1]
                      .replace(" 2026", "")
                      .replace("November", "Nov")}
                  </span>
                  {live && <span className="yt-tab-live">Live</span>}
                </button>
              );
            })}
          </div>
        </nav>

        {/* ── Programme ─────────────────────────────────────────────────── */}
        <section
          className="yt-schedule"
          id="yt-panel"
          role="tabpanel"
          aria-labelledby={`tab-${day.id}`}
        >
          <div className="yt-container">
            <div className="yt-day-head">
              <h2>{day.date}</h2>
              <p>{day.theme}</p>
            </div>

            <div className="yt-filters" role="group" aria-label="Filter by hall">
              <span className="yt-filters-label">
                <MapPin size={14} aria-hidden="true" />
                Hall
              </span>
              {hallOptions.map((o) => (
                <button
                  type="button"
                  key={o.id}
                  className={`yt-filter ${hall === o.id ? "is-active" : ""}`}
                  aria-pressed={hall === o.id}
                  onClick={() => setHall(o.id)}
                >
                  {o.label}
                  <span className="yt-filter-count">{hallCount(o.id)}</span>
                </button>
              ))}
            </div>

            <div className="yt-slots">
              {visibleSlots.map((slot) => {
                const live = isLive(slot);
                return (
                  <article
                    key={slot.start}
                    className={`yt-slot ${live ? "is-live" : ""}`}
                  >
                    <header className="yt-slot-head">
                      <div>
                        <h3 className="yt-slot-time">
                          <Clock size={16} aria-hidden="true" />
                          {slot.time}
                        </h3>
                        <p className="yt-slot-kind">{slot.title}</p>
                      </div>
                      {live && (
                        <span className="yt-live-badge">
                          <span className="yt-live-dot" aria-hidden="true" />
                          Live now
                        </span>
                      )}
                    </header>

                    <ul className="yt-sessions">
                      {slot.sessions.map((s) => (
                        <li className="yt-session" key={s.label + s.topic}>
                          <div className="yt-session-main">
                            <span className="yt-session-label">{s.label}</span>
                            <span className="yt-session-topic">{s.topic}</span>
                          </div>

                          <span
                            className={`yt-hall ${s.hall ? "" : "is-tbc"}`}
                          >
                            <MapPin size={13} aria-hidden="true" />
                            {s.hall ?? "Hall to be confirmed"}
                          </span>

                          <a
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="yt-watch"
                            aria-label={`Watch on YouTube: ${s.topic} (opens in a new tab)`}
                          >
                            <Play size={14} aria-hidden="true" />
                            Watch on YouTube
                            <ExternalLink size={13} aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>

            <p className="yt-note">
              All times are East Africa Time (EAT, UTC+3). Halls and links may be
              updated as the programme is finalised.
            </p>
          </div>
        </section>

        {/* ── Closing box ───────────────────────────────────────────────── */}
        <section className="yt-help" aria-labelledby="yt-help-heading">
          <div className="yt-container">
            <div className="yt-help-box">
              <div className="yt-help-text">
                <h2 id="yt-help-heading">Prefer to join us in person?</h2>
                <p>
                  Delegates can still register for the conference in Nairobi.
                  Questions about a stream? Get in touch with the team.
                </p>
              </div>
              <div className="yt-help-actions">
                <Link to="/registration-abstract" className="yt-btn yt-btn-primary">
                  Register for the Conference
                </Link>
                <Link to="/contact" className="yt-btn yt-btn-outline">
                  Contact the Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default LiveStreamPage;