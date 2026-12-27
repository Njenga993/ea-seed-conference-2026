// pages/Home.tsx
import { MotionConfig } from "framer-motion";
import SEO from "../components/SEO";
import HomeHero from "../components/home/HomeHero";
import HomeStory from "../components/home/HomeStory";
import HomeTopics from "../components/home/HomeTopics";
import HomeSessions from "../components/home/HomeSessions";
import HomePhotos from "../components/home/HomePhotos";
import HomeVisits from "../components/home/HomeVisits";
import HomePartners from "../components/home/HomePartners";
import { conferenceEvent, organisation, website } from "../data/structured";
import "../styles/home.css";

const Home = () => (
  <>
    <SEO page="home" data={[website, organisation, conferenceEvent]} />

    <main className="ea home">
      <MotionConfig reducedMotion="user">
        <HomeHero />
        <HomePartners />
        <HomeStory />
        <HomeTopics />
        <HomeSessions />
        <HomePhotos />
        <HomeVisits />
      </MotionConfig>
    </main>
  </>
);

export default Home;
