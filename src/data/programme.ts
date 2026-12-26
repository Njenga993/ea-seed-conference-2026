// The 2026 programme and its YouTube recordings.
// ── YouTube links, one per hall per day ──────────────────────────────────────
const LINKS = {
  day1: {
    auditorium: "https://www.youtube.com/live/H72exMvIrKY?si=TBt_4GE3qqT3bUAI",
    mogadishu: "https://youtube.com/live/PNKgMnSoTUo?feature=share",
    kampala: "https://youtube.com/live/oPoD_rACYiE?feature=share",
    dodoma: "https://youtube.com/live/YJ_2h3arWiY?feature=share",
  },
  day2: {
    auditorium: "https://www.youtube.com/live/PD4A08wMB8E?si=smjcDpUvzqo0ODVB",
    mogadishu: "https://www.youtube.com/live/FBBIwTA5t3s?si=xeJUYcLjsvz7CGJM",
    // No separate Kampala link was supplied for Day 2. Paste it here and the
    // three Kampala sessions of Day 2 will get their Watch button.
    kampala: "",
    dodoma: "https://youtube.com/live/lFwhAsTwFM4?feature=share",
    // Tree Seed Systems has its own link in the schedule.
    treeSeeds: "https://youtube.com/live/dQDT3zcXspg?feature=share",
  },
  day3: {
    auditorium: "https://www.youtube.com/live/yM2hbwxlzCY?si=qOqGRsHKtLsCyrA7",
    mogadishu: "https://www.youtube.com/live/k2Tfpjem_qI?si=sIpLoslhnsPsvyhb",
    kampala: "https://www.youtube.com/live/HYEkkxmWNjI?si=MXO_36EvJBncw5k-",
    dodoma: "https://www.youtube.com/live/9Dh3XsE6nWg?si=Xn7LjcDV0u-Z-yxd",
  },
};

// ── Data ─────────────────────────────────────────────────────────────────────
export type Hall = "Auditorium" | "Mogadishu" | "Kampala" | "Dodoma";

export interface Session {
  label: string; // "Breakout Session 1 – Part A", "Side Event 2" ...
  topic: string;
  hall?: Hall; // left out where the room is not confirmed yet
  url: string;
}

export interface Slot {
  title: string; // "Breakout sessions" or "Side events"
  time: string; // shown on the page
  start: string; // ISO with Nairobi offset
  end: string;
  sessions: Session[];
}

export interface Day {
  id: string;
  tab: string;
  date: string;
  theme: string;
  slots: Slot[];
}

export const HALLS: Hall[] = ["Auditorium", "Mogadishu", "Kampala", "Dodoma"];

export const days: Day[] = [
  {
    id: "day-1",
    tab: "Day 1",
    date: "Tuesday, 17 November 2026",
    theme: "Opening conversations, farmer-led advocacy and seed conservation.",
    slots: [
      {
        title: "Breakout sessions",
        time: "11:00 AM – 1:00 PM",
        start: "2026-11-17T11:00:00+03:00",
        end: "2026-11-17T13:00:00+03:00",
        sessions: [
          { label: "Breakout Session 1 – Part A", topic: "Farmer-led Advocacy for Seed Sovereignty", hall: "Mogadishu", url: LINKS.day1.mogadishu },
          { label: "Breakout Session 1 – Part B", topic: "Incentivising Conservation", hall: "Mogadishu", url: LINKS.day1.mogadishu },
          { label: "Breakout Session 2 – Part A", topic: "Conservation and Use of Livestock Genetic Resources", hall: "Auditorium", url: LINKS.day1.auditorium },
          { label: "Breakout Session 2 – Part B", topic: "Conservation through Field Genebanks", hall: "Auditorium", url: LINKS.day1.auditorium },
          { label: "Breakout Session 3", topic: "Building a Regional Community of Practice for Farmer Managed Seed Systems in Eastern Africa", hall: "Kampala", url: LINKS.day1.kampala },
          { label: "Breakout Session 4", topic: "Artistic Expression on Seed", hall: "Dodoma", url: LINKS.day1.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "3:00 – 5:00 PM",
        start: "2026-11-17T15:00:00+03:00",
        end: "2026-11-17T17:00:00+03:00",
        sessions: [
          { label: "Side Event 1", topic: "Building a Community of Practice for Farmer Managed Seed Systems", hall: "Auditorium", url: LINKS.day1.auditorium },
          { label: "Side Event 2", topic: "From the Courtroom to the Shamba: Operationalizing the Landmark Seed Law Victory for Farmer-Managed Seed Systems", hall: "Mogadishu", url: LINKS.day1.mogadishu },
          { label: "Side Event 3", topic: "PELUM Uganda", hall: "Kampala", url: LINKS.day1.kampala },
          { label: "Side Event 4", topic: "Beyond Seeds: Transforming Gender and Power Relations for Women Leadership, Seed Sovereignty and the Right to Food", hall: "Dodoma", url: LINKS.day1.dodoma },
        ],
      },
    ],
  },
  {
    id: "day-2",
    tab: "Day 2",
    date: "Wednesday, 18 November 2026",
    theme: "Indigenous knowledge, farmer seed enterprises, policy and inclusive seed systems.",
    slots: [
      {
        title: "Breakout sessions",
        time: "9:00 – 10:30 AM",
        start: "2026-11-18T09:00:00+03:00",
        end: "2026-11-18T10:30:00+03:00",
        sessions: [
          { label: "Breakout Session 1", topic: "Role of Indigenous Knowledge in FMSS", hall: "Auditorium", url: LINKS.day2.auditorium },
          { label: "Breakout Session 2", topic: "Farmer Seed Enterprises", hall: "Mogadishu", url: LINKS.day2.mogadishu },
          { label: "Breakout Session 3", topic: "Tree Seed Systems", hall: "Mogadishu", url: LINKS.day2.treeSeeds },
          { label: "Breakout Session 4", topic: "Hands-on Work on Seed Bead Making / Seed Mosaic", hall: "Dodoma", url: LINKS.day2.dodoma },
        ],
      },
      {
        title: "Breakout sessions",
        time: "11:00 AM – 12:30 PM",
        start: "2026-11-18T11:00:00+03:00",
        end: "2026-11-18T12:30:00+03:00",
        sessions: [
          { label: "Breakout Session 1", topic: "Participatory Plant Breeding: Characterization and Documentation", hall: "Auditorium", url: LINKS.day2.auditorium },
          { label: "Breakout Session 2", topic: "Advancing Inclusive Seed Policy: Farmers' Seed Systems, Biodiversity, and Regional Frameworks", hall: "Mogadishu", url: LINKS.day2.mogadishu },
          { label: "Breakout Session 3", topic: "Gender Equity and Social Inclusion in Seed Initiatives", hall: "Kampala", url: LINKS.day2.kampala },
          { label: "Breakout Session 4 – Part A", topic: "Research Papers and Books (Poster Presentations)", hall: "Dodoma", url: LINKS.day2.dodoma },
          { label: "Breakout Session 4 – Part B", topic: "Zumba / Yoga", hall: "Dodoma", url: LINKS.day2.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "1:30 – 3:30 PM",
        start: "2026-11-18T13:30:00+03:00",
        end: "2026-11-18T15:30:00+03:00",
        // Rooms are not confirmed yet. Links follow the order used on Day 1:
        // 1st = Auditorium, 2nd = Mogadishu, 3rd = Kampala, 4th = Dodoma.
        sessions: [
          { label: "Side Event Session 1", topic: "Defining the Role of Farmers and Communities in Strengthening Tree Seed Systems for Inclusive Landscape Restoration", url: LINKS.day2.auditorium },
          { label: "Side Event Session 1", topic: "Building Collective Power on Food Sovereignty, Environmental Justice, and Farmers' Rights", url: LINKS.day2.mogadishu },
          { label: "Side Event Session 1", topic: "Scaling up Agroecology Initiatives for Soil Health, Climate Resilience, Economic Stability, and Sustainable Healthy Food Systems", url: LINKS.day2.kampala },
          { label: "Side Event Session 1", topic: "Indigenous Seed Conservation Practices", url: LINKS.day2.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "4:00 – 6:00 PM",
        start: "2026-11-18T16:00:00+03:00",
        end: "2026-11-18T18:00:00+03:00",
        sessions: [
          { label: "Side Event Session 2", topic: "Open-source for Seed Sovereignty, Biodiversity and Food Security", url: LINKS.day2.auditorium },
          { label: "Side Event Session 2", topic: "Increasing Space for Farmers' Seeds in Eastern Africa: Regional Experiences, Case Studies and Policy Lessons", url: LINKS.day2.mogadishu },
          { label: "Side Event Session 2", topic: "Efficient Governance and Coordination Structures for the Domestication of the African Union FMSS Framework", url: LINKS.day2.kampala },
          { label: "Side Event Session 2", topic: "Gender Equality and Social Inclusion in Farmer-Managed Seed Systems: Farmers' Experiences and Perspectives", url: LINKS.day2.dodoma },
        ],
      },
    ],
  },
  {
    id: "day-3",
    tab: "Day 3",
    date: "Thursday, 19 November 2026",
    theme: "Data sovereignty, climate resilience, conservation and collective action.",
    slots: [
      {
        title: "Breakout sessions",
        time: "9:00 – 10:30 AM",
        start: "2026-11-19T09:00:00+03:00",
        end: "2026-11-19T10:30:00+03:00",
        sessions: [
          { label: "Breakout Session 1", topic: "Data Sovereignty and Trends in FMSS", hall: "Auditorium", url: LINKS.day3.auditorium },
          { label: "Breakout Session 2", topic: "Climate Change and Resilience", hall: "Mogadishu", url: LINKS.day3.mogadishu },
          { label: "Breakout Session 3", topic: "Conservation through Utilization / Conservation and Use of NUS", hall: "Kampala", url: LINKS.day3.kampala },
          { label: "Breakout Session 4 – Part A", topic: "Bio Inputs in Seeds: Seed Coating and Seed Pelleting", hall: "Dodoma", url: LINKS.day3.dodoma },
          { label: "Breakout Session 4 – Part B", topic: "Meditation with Nature / Group Games", hall: "Dodoma", url: LINKS.day3.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "11:00 AM – 12:30 PM",
        start: "2026-11-19T11:00:00+03:00",
        end: "2026-11-19T12:30:00+03:00",
        sessions: [
          { label: "Side Event 1", topic: "Role of the Community Seed Bank in Addressing and Strengthening Emergency Seed Response and Climate Resilience in Eastern Africa", url: LINKS.day3.auditorium },
          { label: "Side Event 2", topic: "Power for Food Partnership", url: LINKS.day3.mogadishu },
          { label: "Side Event 3", topic: "African Women Collaborative for Healthy Food Systems", url: LINKS.day3.kampala },
          { label: "Side Event 4", topic: "Whose Seeds Count? Advancing Farmers' Seed Rights and Inclusive Recognition of Farmer Varieties in East Africa", url: LINKS.day3.dodoma },
        ],
      },
      {
        title: "Side events",
        time: "1:30 – 3:00 PM",
        start: "2026-11-19T13:30:00+03:00",
        end: "2026-11-19T15:00:00+03:00",
        sessions: [
          { label: "Side Event 1", topic: "ISFAA & Greenpeace Africa", url: LINKS.day3.auditorium },
          { label: "Side Event 2", topic: "Facilitating Inter-generational Knowledge Sharing on Indigenous Seeds and Farm Diversity for a Climate Resilient and Food Secure Future", url: LINKS.day3.mogadishu },
          { label: "Side Event 3", topic: "INOFO Africa & Wing Farm", hall: "Kampala", url: LINKS.day3.kampala },
        ],
      },
    ],
  },
];
