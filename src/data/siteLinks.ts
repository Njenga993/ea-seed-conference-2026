// The menu, used by the navbar and the footer. Addresses come from paths.ts.
import { PATHS } from "./paths";

export interface SiteLink {
  to: string;
  label: string;
}

export const mainLinks: SiteLink[] = [
  { to: PATHS.about, label: "About" },
  { to: PATHS.programme, label: "Programme" },
  { to: PATHS.sideEvents, label: "Side events" },
  { to: PATHS.fieldVisits, label: "Field visits" },
  { to: PATHS.faqs, label: "FAQs" },
  { to: PATHS.contact, label: "Contact" },
];

// Pages written for delegates before the event. Kept as the 2026 record.
export const delegateLinks: SiteLink[] = [
  { to: PATHS.registration, label: "Registration" },
  { to: PATHS.abstracts, label: "Abstracts" },
  { to: PATHS.exhibitors, label: "Exhibitors" },
  { to: PATHS.sponsorship, label: "Sponsorship" },
  { to: PATHS.accommodation, label: "Accommodation" },
  { to: PATHS.logistics, label: "Logistics" },
  { to: PATHS.healthUpdate, label: "Health update" },
];
