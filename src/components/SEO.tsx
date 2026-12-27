// Title, description, share tags and structured data for one page.
// React places the title, meta and link tags in the page head by itself.
import { PAGES, SITE_NAME, SITE_URL } from "../data/seo";
import type { PageInfo, PageKey } from "../data/seo";

interface Props {
  page: PageKey;
  parent?: PageKey; // the page above this one, for the breadcrumb
  data?: object | object[]; // extra structured data
}

const SEO = ({ page, parent, data }: Props) => {
  const info: PageInfo = PAGES[page];
  const home = page === "home";
  const title = home ? `${info.title} | Nairobi, Kenya` : `${info.title} | Indigenous Seed Conference 2026`;
  const url = SITE_URL + info.path;
  const image = `${SITE_URL}/share/${info.share}.jpg`;

  const trail: PageInfo[] = [PAGES.home, ...(parent ? [PAGES[parent]] : []), info];
  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, item: SITE_URL + p.path })),
  };
  const blocks = [...(home ? [] : [crumbs]), ...(data ? [data].flat() : [])];

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={info.description} />
      <meta name="robots" content={info.hidden ? "noindex, follow" : "index, follow, max-image-preview:large"} />
      {!info.hidden && <link rel="canonical" href={url} />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_GB" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={info.description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${info.title}, ${SITE_NAME}`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={info.description} />
      <meta name="twitter:image" content={image} />

      {blocks.map((b, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(b).replace(/</g, "\\u003c") }} />
      ))}
    </>
  );
};

export default SEO;
