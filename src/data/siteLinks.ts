// Every route in the site, in one place. Used by the navbar and the footer.
export interface SiteLink {
  to: string;
  label: string;
}

export const mainLinks: SiteLink[] = [
  { to: "/about", label: "About" },
  { to: "/livestream", label: "Programme" },
  { to: "/call-for-sideevents", label: "Side events" },
  { to: "/excursion", label: "Field visits" },
  { to: "/faqs", label: "FAQs" },
  { to: "/contact", label: "Contact" },
];

// Pages written for delegates before the event. Kept as the 2026 record.
export const delegateLinks: SiteLink[] = [
  { to: "/registration-abstract", label: "Registration" },
  { to: "/how-to-submit-abstract", label: "Abstracts" },
  { to: "/call-for-exhibitors", label: "Exhibitors" },
  { to: "/sponsorship", label: "Sponsorship" },
  { to: "/accommodation", label: "Accommodation" },
  { to: "/logistics", label: "Logistics" },
  { to: "/ebola-update", label: "Health update" },
];
