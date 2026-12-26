// Title, description, share tags, breadcrumb and any extra structured data for a page.
import { Helmet } from "react-helmet-async";
import SEO from "../SEO";

const SITE = "https://eaindigenousseedconference.org";

export const conferenceEvent = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "1st Eastern Africa Indigenous Seed Conference 2026",
  description:
    "Farmers, seed custodians, researchers and policymakers from across Eastern Africa on seed sovereignty and farmer-managed seed systems.",
  startDate: "2026-11-17",
  endDate: "2026-11-20",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/MixedEventAttendanceMode",
  url: SITE,
  image: `${SITE}/home-og-image.jpg`,
  location: {
    "@type": "Place",
    name: "Catholic University of Eastern Africa",
    address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  },
  organizer: { "@type": "Organization", name: "Seed Savers Network", url: "https://seedsaverskenya.org" },
};

interface Props {
  title: string;
  description: string;
  keywords?: string;
  path: string;
  data?: object;
}

const PageSeo = ({ title, description, keywords, path, data }: Props) => {
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: title, item: SITE + path },
    ],
  };
  return (
    <>
      <SEO title={title} description={description} keywords={keywords} image="/home-og-image.jpg" url={path} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(crumbs)}</script>
        {data && <script type="application/ld+json">{JSON.stringify(data)}</script>}
      </Helmet>
    </>
  );
};

export default PageSeo;
