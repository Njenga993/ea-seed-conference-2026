import { useState } from "react";
import plot1 from "../../assets/event/plot-1.webp";
import plot2 from "../../assets/event/plot-2.webp";
import plot3 from "../../assets/event/plot-3.webp";
import plot4 from "../../assets/event/plot-4.webp";
import plot5 from "../../assets/event/plot-5.webp";
import plot6 from "../../assets/event/plot-6.webp";
import { GOLD_SEED, PLOTS, RING } from "../../data/fieldMark";

// Six tracks, six plots in the logo. They run clockwise from the top.
const tracks = [
  {
    title: "Farmer-managed seed systems in practice",
    photo: plot1,
    text: "How farmers conserve, select, produce and share seed: community seed banks, seed fairs, seed networks, and farmers learning from farmers.",
  },
  {
    title: "Seeds, climate change and resilience",
    photo: plot2,
    text: "The role of indigenous and local varieties in climate adaptation, emergency seed response, and keeping farmers' livelihoods going as conditions change.",
  },
  {
    title: "Gender equity and social inclusion",
    photo: plot3,
    text: "The central role of women and youth in conserving, selecting and exchanging seed, and ways to strengthen the initiatives and networks they lead.",
  },
  {
    title: "Market innovations",
    photo: plot4,
    text: "Farmer-led and community seed enterprises, the opportunities and barriers in local seed markets, and business models that protect seed sovereignty.",
  },
  {
    title: "Data sovereignty",
    photo: plot5,
    text: "The risks around digital sequence information, gene mapping and genome editing, and how farmers keep power over data on their seeds and knowledge.",
  },
  {
    title: "Policy solutions and farmers' rights",
    photo: plot6,
    text: "The laws and policies that shape farmers' seed, and advocacy for Farmers' Rights at local, national and regional level.",
  },
];

const HomeTracks = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="hm-tracks ea-wrap">
      {/* The list beside it does the same job for keyboards and screen readers. */}
      <svg className="hm-tracks__field" viewBox="-150 -150 300 300" aria-hidden="true">
        <defs>
          {PLOTS.map((p, i) => (
            <clipPath key={i} id={`plot-${i}`}>
              <path d={p.path} />
            </clipPath>
          ))}
        </defs>
        <path className="hm-tracks__ring" d={RING} />
        {tracks.map((t, i) => (
          <g
            key={t.title}
            className={i === active ? "is-active" : ""}
            clipPath={`url(#plot-${i})`}
            onClick={() => setActive(i)}
          >
            <image
              href={t.photo}
              x={PLOTS[i].box[0]}
              y={PLOTS[i].box[1]}
              width={PLOTS[i].box[2]}
              height={PLOTS[i].box[2]}
            />
            <path className="hm-tracks__cover" d={PLOTS[i].path} />
          </g>
        ))}
        <path className="field-gold" d={GOLD_SEED} />
      </svg>

      <div className="hm-tracks__text">
        <h2>Six conversations about seed</h2>
        <ul>
          {tracks.map((t, i) => (
            <li key={t.title} className={i === active ? "is-open" : ""}>
              <h3>
                <button
                  type="button"
                  aria-expanded={i === active}
                  aria-controls={`track-${i}`}
                  onClick={() => setActive(i)}
                >
                  {t.title}
                </button>
              </h3>
              <div id={`track-${i}`} className="hm-tracks__answer" inert={i !== active}>
                <div>
                  <p>{t.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HomeTracks;
