import { Count, Drift, GrowingMark, Pill, Rise, ScrollText, Title } from "../ui/Motion";
import custodian from "../../assets/event/seed-custodian.webp";
import nuts from "../../assets/event/hero-hands.webp";
import { PATHS } from "../../data/paths";

const HomeStory = () => (
  <section className="story wrap">
    <div className="story__top">
      <Title text="What happens if we can no longer" soft="grow our own food?" />
      <div>
        <ScrollText text="Across Eastern Africa, climate change, biodiversity loss and restrictive policies are putting pressure on the indigenous seeds, local livestock breeds and knowledge that have fed communities for generations." />
        <Pill to={PATHS.about} tone="green">More about the conference</Pill>
      </div>
    </div>

    <div className="bento">
      <Rise className="bento__photo bento__photo--tall">
        <Drift src={custodian} alt="A seed custodian in a feathered headdress and beaded collar holds a calabash of seeds" />
      </Rise>
      <Rise className="bento__card bento__card--gold" delay={0.08}>
        <strong><Count to={120000} suffix="+" /></strong>
        <p>farmers work with Seed Savers Network, which convened the conference</p>
      </Rise>
      <Rise className="bento__card bento__card--green" delay={0.16}>
        <GrowingMark />
        <div>
          <h3>A logo drawn in seed</h3>
          <p>
            Outside the hall, farmers laid out a round field: a ring of seed
            bottles, plots of different seed, maize at the centre and an open
            path in. Our logo follows it.
          </p>
        </div>
      </Rise>
      <Rise className="bento__photo" delay={0.08}>
        <Drift src={nuts} alt="Groundnuts in a farmer's open palm above a full basket" />
      </Rise>
      <Rise className="bento__card bento__card--mist" delay={0.16}>
        <strong><Count to={125} /></strong>
        <p>community seed banks established across the network</p>
      </Rise>
      <Rise className="bento__card bento__card--text" delay={0.24}>
        <p>
          The conference put farmers at the centre. It celebrated what already
          works on the ground, and built collective action for food sovereignty
          across the region.
        </p>
      </Rise>
    </div>
  </section>
);

export default HomeStory;
