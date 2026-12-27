// pages/RegistrationSuccess.tsx
import { useLocation } from "react-router-dom";
import SEO from "../components/SEO";
import { Facts, Page, PageHero, Ticks } from "../components/page/PageParts";
import { Pill } from "../components/ui/Motion";
import photo from "../assets/event/hero-hands.webp";
import { PATHS } from "../data/paths";

const RegistrationSuccess = () => {
  const { name, email, total } = (useLocation().state ?? {}) as { name?: string; email?: string; total?: string };
  return (
    <>
      <SEO page="registrationDone" parent="registration" />
      <Page>
        <PageHero
          name="Registration received"
          parent={{ to: PATHS.registration, label: "Registration" }}
          tall
          photo={photo}
          alt="Two hands sorting groundnuts in a basket"
          focus="50% 50%"
          title="Asante,"
          soft="you are in"
          lead="Thank you for registering for the Eastern Africa Indigenous Seed Conference 2026. A confirmation email is on its way, and our team will contact you within 2-3 days with further information."
          card={
            <>
              <h2>Your registration</h2>
              <Facts items={[{ label: "Name", value: name || "Attendee" }, { label: "Email", value: email || "Provided" }, { label: "Total", value: total || "$0" }]} />
              <h3>What's next</h3>
              <Ticks items={["Check your email for confirmation", "Save the conference dates", "Prepare any presentation materials", "Book your travel and accommodation"]} />
            </>
          }
        >
          <Pill to={PATHS.home}>Return to the homepage</Pill>
          <Pill tone="clear" to={PATHS.accommodation}>Find a place to stay</Pill>
        </PageHero>
      </Page>
    </>
  );
};

export default RegistrationSuccess;
