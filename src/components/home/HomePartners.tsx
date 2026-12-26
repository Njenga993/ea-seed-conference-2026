import seedChange from "../../assets/sponsor/seedchange-trim.webp";
import swissaid from "../../assets/sponsor/swissaid.png";
import agroecologyFund from "../../assets/sponsor/agroecologyfund-trim.webp";
import landscape from "../../assets/sponsor/landscape-trim.webp";
import rosa from "../../assets/sponsor/rosa.png";
import afsa from "../../assets/sponsor/afsa.png";
import eleventhHour from "../../assets/sponsor/11thHourLogo.svg";

const tiers = [
  {
    id: "platinum",
    label: "Platinum",
    sponsors: [
      { name: "SeedChange", logo: seedChange },
      { name: "Swissaid", logo: swissaid },
      { name: "Agroecology Fund", logo: agroecologyFund },
    ],
  },
  { id: "gold", label: "Gold", sponsors: [{ name: "Landscape Alliance", logo: landscape }] },
  { id: "silver", label: "Silver", sponsors: [{ name: "Rosa Luxemburg Foundation", logo: rosa }] },
  {
    id: "bronze",
    label: "Bronze",
    sponsors: [
      { name: "AFSA", logo: afsa },
      { name: "11th Hour Foundation", logo: eleventhHour },
    ],
  },
];

const list = tiers.flatMap((t) => t.sponsors.map((s) => ({ ...s, tier: t.label })));

// The strip is written twice so it can loop without a gap. The second copy is hidden from screen readers.
const HomePartners = () => (
  <section className="partners" id="sponsors" aria-label="Our sponsors">
    <h2>Made possible by our sponsors</h2>
    <div className="partners__window">
      <div className="partners__track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {list.map((s) => (
              <li key={s.name}>
                <img src={s.logo} alt={copy ? "" : s.name} />
                <span>{s.tier}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </section>
);

export default HomePartners;
