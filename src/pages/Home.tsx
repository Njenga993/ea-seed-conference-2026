// pages/Home.tsx
import { MotionConfig } from "framer-motion";
import { Helmet } from "react-helmet-async";
import SEO from "../components/SEO";
import HomeHero from "../components/home/HomeHero";
import HomeStory from "../components/home/HomeStory";
import HomeTopics from "../components/home/HomeTopics";
import HomeSessions from "../components/home/HomeSessions";
import HomePhotos from "../components/home/HomePhotos";
import HomeVisits from "../components/home/HomeVisits";
import HomePartners from "../components/home/HomePartners";
import "../styles/home.css";

const SITE_URL = "https://eaindigenousseedconference.org";

const eventData = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "1st Eastern Africa Indigenous Seed Conference 2026",
  alternateName: "EA-ISC 2026",
  description:
    "Farmers, seed custodians, researchers and policymakers from across Eastern Africa met in Nairobi under the theme Realizing the Right to Food through Seed Sovereignty.",
  startDate: "2026-11-17",
  endDate: "2026-11-20",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
  location: {
    "@type": "Place",
    name: "Catholic University of Eastern Africa",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
  },
  image: `${SITE_URL}/home-og-image.jpg`,
  organizer: {
    "@type": "Organization",
    name: "Seed Savers Network",
    url: "https://seedsaverskenya.org",
  },
};

const Home = () => (
  <>
    <SEO
      title="1st Eastern Africa Indigenous Seed Conference"
      description="Watch the sessions and see the photos from the 1st Eastern Africa Indigenous Seed Conference, held in Nairobi on 17–20 November 2026."
      keywords="indigenous seeds, seed sovereignty, farmer-managed seed systems, Eastern Africa, Nairobi, seed conference 2026"
      image="/home-og-image.jpg"
      url="/"
    />
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(eventData)}</script>
    </Helmet>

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
