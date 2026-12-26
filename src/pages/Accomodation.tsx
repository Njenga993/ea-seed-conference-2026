// pages/Accomodation.tsx
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageSeo from "../components/page/PageSeo";
import { Closing, HeldNote, Page, PageHero } from "../components/page/PageParts";
import { Pill } from "../components/ui/Motion";
import { ACCOMMODATIONS } from "../data/lodging";
import type { AccommodationEntry } from "../data/lodging";
import { EMAIL } from "../data/contact";
import photo from "../assets/pages/greeting.webp";

const stayData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "EA-ISC 2026 recommended accommodation",
  description: "Guest houses, retreat centres and hotels near the Catholic University of Eastern Africa (CUEA), Nairobi, compiled for EA-ISC 2026 delegates.",
  numberOfItems: ACCOMMODATIONS.length,
  itemListElement: ACCOMMODATIONS.map((e, i) => ({ "@type": "LodgingBusiness", position: i + 1, name: e.name, address: e.location ?? "Karen, Nairobi" })),
};

const Stay = ({ e }: { e: AccommodationEntry }) => {
  const [all, setAll] = useState(false);
  const rooms = all ? e.rooms : e.rooms.slice(0, 2);
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.name} ${e.location ?? "Karen, Nairobi"}`)}`;
  return (
    <motion.li layout="position" className="stay" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.5 }}>
      <h3>{e.name}</h3>
      {e.location && <p className="stay__where">{e.location}</p>}
      <dl>
        {e.status && <div><dt>{e.status}</dt><dd>Contact for rates</dd></div>}
        {rooms.map((r) => (
          <div key={r.type}><dt>{r.type}</dt><dd>{r.price}</dd></div>
        ))}
        {!e.rooms.length && !e.status && <div><dt>Contact for rates</dt></div>}
      </dl>
      {e.rooms.length > 2 && (
        <button type="button" className="textlink" aria-expanded={all} onClick={() => setAll((v) => !v)}>
          {all ? "Show fewer rooms" : `Show all ${e.rooms.length} room options`}
        </button>
      )}
      {(e.comments || e.etims) && (
        <p className="stay__note">
          {e.comments} {e.etims && "eTIMS verified."}
        </p>
      )}
      <div className="stay__reach">
        {e.phones.map((p) => <a key={p} href={`tel:${p.replace(/\(.*\)/, "").replace(/[^\d+]/g, "")}`}>{p}</a>)}
        {e.emails.map((m) => <a key={m} href={`mailto:${m}`}>{m}</a>)}
        <a href={map} target="_blank" rel="noopener noreferrer">View on Google Maps</a>
      </div>
    </motion.li>
  );
};

const AccommodationPage = () => {
  const [search, setSearch] = useState("");
  const [etims, setEtims] = useState(false);
  const q = search.trim().toLowerCase();
  const found = ACCOMMODATIONS.filter((e) => (!etims || e.etims) && (!q || `${e.name} ${e.location ?? ""}`.toLowerCase().includes(q)));

  return (
    <>
      <PageSeo
        title="Accommodation"
        description={`${ACCOMMODATIONS.length} guest houses, retreat centres and hotels near the Catholic University of Eastern Africa, Nairobi, with room types, rates and contacts.`}
        keywords="accommodation, hotels near CUEA, Karen Nairobi, guest houses, EA-ISC 2026"
        path="/accommodation"
        data={stayData}
      />
      <Page>
        <PageHero
          name="Accommodation"
          photo={photo}
          alt="Two delegates greet each other in front of the stage"
          focus="50% 34%"
          title="Close by,"
          soft="and well looked after"
          tag="Karen and Lang'ata, Nairobi"
          lead={`${ACCOMMODATIONS.length} guest houses, retreat centres and hotels around CUEA, compiled by the conference secretariat. Rates and availability are set by each facility, so please confirm before booking.`}
        >
          <Pill href="#stays">See the list</Pill>
        </PageHero>
        <HeldNote>This list was made for its delegates. Rates are those supplied for November 2026 and may have changed.</HeldNote>

        <section className="wrap sec" id="stays">
          <div className="sift">
            <label className="field">
              <input type="search" placeholder=" " value={search} onChange={(e) => setSearch(e.target.value)} />
              <span>Search by name or location</span>
            </label>
            <label className="switch">
              <input type="checkbox" checked={etims} onChange={(e) => setEtims(e.target.checked)} />
              <i aria-hidden="true" />
              <span>eTIMS verified only</span>
            </label>
            <p aria-live="polite">{found.length} of {ACCOMMODATIONS.length} places</p>
          </div>
          <ul className="stays">
            <AnimatePresence>
              {found.map((e) => <Stay key={e.id} e={e} />)}
            </AnimatePresence>
          </ul>
          {!found.length && (
            <div className="empty">
              <h2>No place matches “{search}”</h2>
              <p>Try a road name such as Karen, Bogani or Magadi.</p>
              <Pill
                tone="green"
                onClick={() => {
                  setSearch("");
                  setEtims(false);
                }}
              >
                Show every place
              </Pill>
            </div>
          )}
          <p className="fine">
            Prices shown are as supplied by each facility and are subject to change. BB = Bed &amp; Breakfast, HB = Half Board, FB = Full Board, NR =
            Non-resident rate.
          </p>
        </section>

        <Closing
          text="Need help"
          soft="booking?"
          actions={
            <>
              <Pill href={`mailto:${EMAIL}`}>Email the secretariat</Pill>
              <Pill tone="clear" to="/logistics">Travel and arrival</Pill>
            </>
          }
        >
          If you'd like assistance choosing or booking a place near the venue, reach out to the conference secretariat and we'll help you find the right fit.
        </Closing>
      </Page>
    </>
  );
};

export default AccommodationPage;
