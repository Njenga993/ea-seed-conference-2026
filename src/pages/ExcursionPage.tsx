// pages/ExcursionPage.tsx
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import PageSeo from "../components/page/PageSeo";
import { Closing, HeldNote, Page, PageHero, Ticks } from "../components/page/PageParts";
import PhotoViewer from "../components/page/PhotoViewer";
import { Drift, Pill, Rise, Title } from "../components/ui/Motion";
import { sites } from "../data/visits";
import type { ExcursionSite } from "../data/visits";
import { EVENT_HELD } from "../data/edition";
import photo from "../assets/visits/tea2.webp";

// Google Form where delegates picked their preferred site.
const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSeBxVqkNIfnxttGbIt02zJI23qeRg3bfw2osxLy_exrOzMerw/viewform?usp=publish-editor";

const pageData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Field visits | EA-ISC 2026",
  description: "The five field visits of the 1st Eastern Africa Indigenous Seed Conference 2026.",
  url: "https://eaindigenousseedconference.org/excursion",
};

const Site = ({ site, flip, onOpen }: { site: ExcursionSite; flip: boolean; onOpen: (i: number) => void }) => {
  const [full, setFull] = useState(false);
  const strip = site.photos.length > 2 ? site.photos.slice(1) : site.photos; // the first photo already opens the site
  const short = site.description.length > 3 && !full ? site.description.slice(0, 2) : site.description;
  return (
    <section className={`site ${flip ? "site--flip" : ""}`} id={site.id}>
      <div className="site__open">
        <Drift className={site.id === "site-4" ? "drift--top" : ""} src={site.photos[0].src} alt={site.photos[0].caption} />
        <div className="site__card">
          <p>{site.focus}</p>
          <Title text={site.name} />
          {site.subtitle && <p>{site.subtitle}</p>}
          {site.travelTime && <p>{site.travelTime} from CUEA</p>}
        </div>
      </div>
      <div className="wrap site__body">
        <div>
          {short.map((p) => <p key={p}>{p}</p>)}
          {site.description.length > 3 && (
            <button type="button" className="textlink" aria-expanded={full} onClick={() => setFull((v) => !v)}>
              {full ? "Show less" : "Read the whole visit"}
            </button>
          )}
        </div>
        <Rise className="site__learn">
          <h3>{site.learningsTitle}</h3>
          <Ticks items={site.learnings} />
        </Rise>
      </div>
      <motion.ul className="wrap site__photos" initial="out" whileInView="in" viewport={{ once: true, amount: 0.2 }} transition={{ staggerChildren: 0.09 }}>
        {strip.map((p) => (
          <motion.li key={p.src} variants={{ out: { opacity: 0, y: 50 }, in: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.75, 0.2, 1] } } }}>
            <button type="button" onClick={() => onOpen(site.photos.indexOf(p))}>
              <img src={p.src} alt={p.caption} loading="lazy" />
              <span>{p.caption}</span>
            </button>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
};

const ExcursionPage = () => {
  const [here, setHere] = useState(sites[0].id);
  const [view, setView] = useState<{ site: number; photo: number } | null>(null);
  const bar = useRef<HTMLUListElement>(null);

  // The bar follows the site you are reading.
  useEffect(() => {
    const seen = new IntersectionObserver((all) => all.forEach((e) => e.isIntersecting && setHere(e.target.id)), { rootMargin: "-35% 0px -55% 0px" });
    sites.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) seen.observe(el);
    });
    return () => seen.disconnect();
  }, []);
  useEffect(() => {
    const chip = bar.current?.querySelector<HTMLElement>("[aria-current]");
    if (chip && bar.current) bar.current.scrollTo({ left: chip.offsetLeft - 24, behavior: "smooth" });
  }, [here]);

  return (
    <>
      <PageSeo
        title="Field visits"
        description="Five field visits of EA-ISC 2026: ICRAF and Karura Forest, Seed Savers Network, Comfort Worms and Insects, KALRO Naivasha, and tea and coffee farms in Kiambu."
        keywords="field visits, excursions, Seed Savers Network, ICRAF, Karura Forest, KALRO Naivasha, Kiambu tea, vermicomposting"
        path="/excursion"
        data={pageData}
      />
      <Page>
        <PageHero
          name="Field visits"
          tall
          photo={photo}
          alt="Hillsides covered in tea in Kiambu County"
          focus="50% 80%"
          title="Out of the hall,"
          soft="into the field"
          tag="Five sites, five themes"
          lead={`Five sites ${EVENT_HELD ? "were" : "have been"} selected to show indigenous seeds, trees, insects and livestock at work: practical learning from the people and institutions leading the way.`}
        >
          {EVENT_HELD ? <Pill href="#site-1">Visit all five</Pill> : <Pill href={FORM} blank>Pick your excursion</Pill>}
        </PageHero>
        <HeldNote>Buses left the venue, CUEA, at 8:30 AM. Here is what each site had to show.</HeldNote>

        <nav className="sitebar" aria-label="Field visit sites">
          <ul ref={bar}>
            {sites.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={here === s.id ? "true" : undefined}>
                  {here === s.id && <motion.i layoutId="site" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
                  <span>{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {sites.map((s, i) => (
          <Site key={s.id} site={s} flip={i % 2 === 1} onOpen={(p) => setView({ site: i, photo: p })} />
        ))}

        <Closing
          text={EVENT_HELD ? "Want to visit" : "Ready to choose"}
          soft={EVENT_HELD ? "one yourself?" : "your excursion?"}
          actions={
            <>
              {!EVENT_HELD && <Pill href={FORM} blank>Pick your excursion</Pill>}
              <Pill tone={EVENT_HELD ? "gold" : "clear"} to="/contact">Contact the team</Pill>
            </>
          }
        >
          {EVENT_HELD
            ? "Ask us about any of these places and we will help you reach the right people."
            : "Tell us which site you would like to visit. Buses leave CUEA at 8:30 AM; final transport timings will be confirmed before the excursion."}
        </Closing>

        <PhotoViewer photos={view ? sites[view.site].photos : []} at={view?.photo ?? null} onMove={(p) => setView((v) => (v && p !== null ? { ...v, photo: p } : null))} />
      </Page>
    </>
  );
};

export default ExcursionPage;
