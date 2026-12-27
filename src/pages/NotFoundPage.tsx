// pages/NotFoundPage.tsx
import { Page, PageHero } from "../components/page/PageParts";
import { Pill } from "../components/ui/Motion";
import { PATHS } from "../data/paths";

const NotFoundPage = () => (
  <>
    <title>Page not found | Indigenous Seed Conference 2026</title>
    <meta name="robots" content="noindex, follow" />
    <Page>
      <PageHero
        name="Page not found"
        tall
        title="Nothing is planted"
        soft="here"
        lead="The page you asked for does not exist, or its address has changed. Start again from the homepage, or go straight to the recordings."
      >
        <Pill to={PATHS.home}>Go to the homepage</Pill>
        <Pill tone="clear" to={PATHS.programme}>Watch the sessions</Pill>
      </PageHero>
    </Page>
  </>
);

export default NotFoundPage;
