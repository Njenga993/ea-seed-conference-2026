// Every address on the site, in one place. Change one here and every link follows.
export const PATHS = {
  home: "/",
  about: "/about",
  programme: "/programme",
  sideEvents: "/side-events",
  sideEventsApply: "/side-events/apply",
  fieldVisits: "/field-visits",
  faqs: "/faqs",
  contact: "/contact",
  registration: "/registration",
  registrationForm: "/registration/form",
  registrationDone: "/registration/confirmation",
  abstracts: "/abstracts",
  exhibitors: "/exhibitors",
  sponsorship: "/sponsorship",
  accommodation: "/accommodation",
  logistics: "/logistics",
  healthUpdate: "/health-update",
} as const;

// Addresses used before December 2026. They were shared in emails and on social
// media, so they lead to the new ones. public/.htaccess has the same list for the server.
export const OLD_PATHS: Record<string, string> = {
  "/livestream": PATHS.programme,
  "/call-for-sideevents": PATHS.sideEvents,
  "/how-to-apply-for-side-events": PATHS.sideEventsApply,
  "/excursion": PATHS.fieldVisits,
  "/registration-abstract": PATHS.registration,
  "/register": PATHS.registrationForm,
  "/registration-success": PATHS.registrationDone,
  "/how-to-submit-abstract": PATHS.abstracts,
  "/call-for-exhibitors": PATHS.exhibitors,
  "/ebola-update": PATHS.healthUpdate,
};
