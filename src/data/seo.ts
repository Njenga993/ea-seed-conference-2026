// What search engines and shared links show for each page.
// Keep titles under about 30 characters and descriptions between 110 and 160.
import { PATHS } from "./paths";

export const SITE_URL = "https://eaindigenousseedconference.org";
export const SITE_NAME = "Eastern Africa Indigenous Seed Conference";

export interface PageInfo {
  path: string;
  name: string; // short name, used in the breadcrumb
  title: string; // the search result title, before the site name is added
  description: string;
  share: string; // picture shown when the link is shared, in public/share
  hidden?: boolean; // kept out of search results and the sitemap
}

export const PAGES = {
  home: {
    path: PATHS.home,
    name: "Home",
    title: "Eastern Africa Indigenous Seed Conference 2026",
    description: "Farmers, seed custodians, researchers and policymakers met in Nairobi on 17–20 November 2026. Watch the sessions, see the photos and read what was shared.",
    share: "home",
  },
  about: {
    path: PATHS.about,
    name: "About",
    title: "About the conference",
    description: "Why farmers, researchers and policymakers from across Eastern Africa came together on seed sovereignty, and the six themes that guided the conference.",
    share: "about",
  },
  programme: {
    path: PATHS.programme,
    name: "Programme",
    title: "Programme and recordings",
    description: "Watch the recorded sessions of the 2026 Indigenous Seed Conference in Nairobi. Browse every breakout session and side event by day, time and hall.",
    share: "programme",
  },
  sideEvents: {
    path: PATHS.sideEvents,
    name: "Side events",
    title: "Side events",
    description: "Read about the side events of the 2026 Indigenous Seed Conference in Nairobi: who organised each one, what it set out to do, and what hosting included.",
    share: "side-events",
  },
  sideEventsApply: {
    path: PATHS.sideEventsApply,
    name: "How to apply",
    title: "How to host a side event",
    description: "The nine steps to hosting a side event at the Eastern Africa Indigenous Seed Conference, with room details, selection criteria, payment and 2026 dates.",
    share: "side-events-apply",
  },
  fieldVisits: {
    path: PATHS.fieldVisits,
    name: "Field visits",
    title: "Field visits",
    description: "Five field visits from Nairobi: ICRAF and Karura Forest, Seed Savers Network in Gilgil, a worm and insect farm, KALRO Naivasha, and Kiambu tea and coffee farms.",
    share: "field-visits",
  },
  faqs: {
    path: PATHS.faqs,
    name: "FAQs",
    title: "Frequently asked questions",
    description: "Answers on registration, fees, farmer participation, abstracts, side events, exhibiting and joining online for the 2026 Indigenous Seed Conference in Nairobi.",
    share: "faqs",
  },
  contact: {
    path: PATHS.contact,
    name: "Contact",
    title: "Contact the team",
    description: "Email, call or WhatsApp the Eastern Africa Indigenous Seed Conference team about recordings, photos, partnerships or seed work in your community.",
    share: "contact",
  },
  registration: {
    path: PATHS.registration,
    name: "Registration",
    title: "Registration and fees",
    description: "The 2026 registration options and fees for African and international delegates, farmers and virtual participants, with the field excursion and gala dinner.",
    share: "registration",
  },
  registrationForm: {
    path: PATHS.registrationForm,
    name: "Registration form",
    title: "Registration form",
    description: "Register for the Eastern Africa Indigenous Seed Conference as a delegate, a farmer or a virtual participant.",
    share: "registration",
    hidden: true,
  },
  registrationDone: {
    path: PATHS.registrationDone,
    name: "Confirmation",
    title: "Registration received",
    description: "Thank you for registering for the Eastern Africa Indigenous Seed Conference.",
    share: "registration",
    hidden: true,
  },
  abstracts: {
    path: PATHS.abstracts,
    name: "Abstracts",
    title: "Abstracts and themes",
    description: "What an abstract for the Indigenous Seed Conference needs: structure, word count, selection criteria and the six themes, for researchers and for farmers.",
    share: "abstracts",
  },
  exhibitors: {
    path: PATHS.exhibitors,
    name: "Exhibitors",
    title: "Exhibitors",
    description: "Exhibiting at the Eastern Africa Indigenous Seed Conference in Nairobi: what a booth includes, what it costs, who exhibits and what you can show.",
    share: "exhibitors",
  },
  sponsorship: {
    path: PATHS.sponsorship,
    name: "Sponsorship",
    title: "Sponsorship packages",
    description: "Compare the Platinum, Gold, Silver and Bronze sponsorship packages of the Eastern Africa Indigenous Seed Conference, and smaller ways to take part.",
    share: "sponsorship",
  },
  accommodation: {
    path: PATHS.accommodation,
    name: "Accommodation",
    title: "Where to stay near CUEA",
    description: "Guest houses, retreat centres and hotels in Karen and Lang'ata, near the Catholic University of Eastern Africa in Nairobi, with room rates and contacts.",
    share: "accommodation",
  },
  logistics: {
    path: PATHS.logistics,
    name: "Logistics",
    title: "Travel and logistics",
    description: "Getting to the conference venue in Nairobi: Kenya ETA, airport transfers, power, SIM cards, money, weather and help contacts, with a guide to download.",
    share: "logistics",
  },
  healthUpdate: {
    path: PATHS.healthUpdate,
    name: "Health update",
    title: "Kenya Ebola update",
    description: "Kenya's Ministry of Health declared the Ebola outbreak over on 23 December 2026, after 42 days without a new case. What it means and how to reach help.",
    share: "health-update",
  },
} satisfies Record<string, PageInfo>;

export type PageKey = keyof typeof PAGES;
