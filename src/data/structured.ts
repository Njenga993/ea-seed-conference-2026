// Structured data shared by several pages.
import { SITE_NAME, SITE_URL } from "./seo";
import { EMAIL, PHONE_HREF } from "./contact";

export const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organisation`,
  name: SITE_NAME,
  alternateName: "EA-ISC",
  url: SITE_URL,
  logo: `${SITE_URL}/icons/icon-512.png`,
  email: EMAIL,
  telephone: PHONE_HREF.replace("tel:", ""),
};

export const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ["EA-ISC", "Indigenous Seed Conference"],
  url: `${SITE_URL}/`,
  inLanguage: "en",
  publisher: { "@id": `${SITE_URL}/#organisation` },
};

export const conferenceEvent = {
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
  url: SITE_URL,
  image: `${SITE_URL}/share/home.jpg`,
  location: {
    "@type": "Place",
    name: "Catholic University of Eastern Africa",
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  },
  organizer: { "@type": "Organization", name: "Seed Savers Network", url: "https://seedsaverskenya.org" },
};
