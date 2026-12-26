// Questions and answers for the 2026 conference.
export const categories = [
  "Registration & Fees",
  "Farmers' Participation",
  "Abstracts & Papers",
  "Side Events",
  "Virtual Participation",
  "Presentations & Panels",
  "Organisations & Exhibition",
];

export interface Faq {
  category: string;
  q: string;
  a: string;
  link?: { label: string; url: string };
}

export const faqs: Faq[] = [
  // ── Registration & Fees ────────────────────────────────────────────────────
  {
    category: "Registration & Fees",
    q: "What are the registration fees for attending the conference?",
    a: "Registration fees depend on your participation category:\n• Delegates (in-person): USD 200\n• Farmers (in-person): USD 150\n• Virtual participants: USD 100\nDay-time meals during the conference are included in all in-person registration fees.",
  },
  {
    category: "Registration & Fees",
    q: "What registration categories are available?",
    a: "There are three registration categories: Delegates (researchers, NGO staff, government officials, private sector, and other professionals), Farmers, and Virtual Participation. Each category has its own registration fee.",
  },
  {
    category: "Registration & Fees",
    q: "What is the registration fee for staff from participating organisations?",
    a: "Staff members from participating organisations register as Delegates at the standard rate of USD 200 per person.",
  },
  {
    category: "Registration & Fees",
    q: "Is accommodation included in the registration fee?",
    a: "No. Accommodation is not included in the registration fee and must be arranged and paid for separately. Seed Savers Network, as the convening organisation, is happy to support partners in securing affordable accommodation based on their needs. A list of recommended hotels with negotiated conference rates will be shared in the coming weeks.",
  },
  {
    category: "Registration & Fees",
    q: "Are meals and local transport covered by the registration fee?",
    a: "Day-time meals during the conference are included in the in-person registration fee. Local transport to and from the venue must be arranged and covered separately by each participant.",
  },

  // ── Farmers' Participation ─────────────────────────────────────────────────
  {
    category: "Farmers' Participation",
    q: "Are farmers required to pay a registration fee?",
    a: "Yes. Farmers participate at a discounted registration fee of USD 150, which includes day-time meals during the conference.",
  },
  {
    category: "Farmers' Participation",
    q: "Are there scholarships or sponsorships available for farmers?",
    a: "Farmers benefit from a discounted registration rate of USD 150. Additionally, organisations that host a side event receive 20 free participation slots, which we strongly encourage to be allocated to farmers. Farmers selected under the side event package will also have their accommodation covered by the conveners.",
  },
  {
    category: "Farmers' Participation",
    q: "Can farmers present, speak, or join panels at the conference?",
    a: "Absolutely. The 1st Eastern Africa Indigenous Seed Conference is designed to put farmers at the centre of the conversation. Farmers are welcome and encouraged to present success stories, share indigenous knowledge, and participate as speakers, panellists, and keynote speakers.",
  },
  {
    category: "Farmers' Participation",
    q: "What forms of presentation can farmers submit?",
    a: "Farmers can submit a wide range of presentation formats — not only written abstracts. Accepted formats include videos, photographs, songs, skits, artwork, and other community-rooted forms of storytelling and knowledge sharing.",
  },
  {
    category: "Farmers' Participation",
    q: "Can organisations sponsor a farmer to attend as a presenter or panellist?",
    a: "Yes. Organisations can sponsor farmer participation by covering the USD 150 registration fee on their behalf. There is no separate application process — organisations simply register and pay for the farmers they are supporting.",
  },

  // ── Abstracts & Papers ────────────────────────────────────────────────────
  {
    category: "Abstracts & Papers",
    q: "Is there a call for abstracts and research papers?",
    a: "Yes. The conference has an open call for abstracts and full research papers. Submissions are welcome from researchers, practitioners, farmers, and community organisations working on topics related to indigenous seeds, food sovereignty, biodiversity, agroecology, and related fields.",
  },
  {
    category: "Abstracts & Papers",
    q: "What are the guidelines for submitting an abstract?",
    a: "Full submission guidelines are available on the conference website at eaindigenousseedconference.org/how-to-submit-abstract. Please review the guidelines carefully before submitting.",
  },
  {
    category: "Abstracts & Papers",
    q: "What is the deadline for abstract submissions?",
    a: "The deadline for submitting abstracts is 31st July 2026.",
  },
  {
    category: "Abstracts & Papers",
    q: "What is the deadline for full paper submissions?",
    a: "Full papers are due by 15th September 2026.",
  },
  {
    category: "Abstracts & Papers",
    q: "Will accepted abstracts be published in the conference proceedings?",
    a: "Yes. All accepted abstracts will be published in the official EA-ISC 2026 conference proceedings.",
  },
  {
    category: "Abstracts & Papers",
    q: "Is there a template for abstract or paper submissions?",
    a: "No formal template is provided at this time. Please refer to the submission guidelines on the website for formatting requirements and structure.",
  },
  {
    category: "Abstracts & Papers",
    q: "Can farmers and community practitioners submit abstracts or case studies?",
    a: "Yes. Submissions from farmers and community practitioners are warmly welcomed and encouraged. Non-traditional formats, including case studies, community knowledge documentation, and practitioner reflections, are eligible for submission.",
  },

  // ── Side Events ───────────────────────────────────────────────────────────
  {
    category: "Side Events",
    q: "Can organisations host side events during the conference?",
    a: "Yes. Organisations are invited to host side events that run alongside the main conference programme. Side events provide a dedicated space to run workshops, roundtables, launches, screenings, or network meetings.",
  },
  {
    category: "Side Events",
    q: "What is the cost of hosting a side event?",
    a: "The side event fee is USD 10,000. This covers exclusive use of a 100-seat room with full AV, live streaming, professional recording, 2 full conference passes, and a complimentary exhibition booth for all 4 conference days.",
  },
  {
    category: "Side Events",
    q: "What is included in the side event package?",
    a: "The side event package includes:\n• 100-seat dedicated venue\n• Full AV and projection equipment\n• Live streaming capability\n• Professional recording of the session\n• 2 full conference passes\n• 20 free participation slots (for farmers or partners)\n• Complimentary exhibition booth — all 4 conference days\n• Listing in the official programme and website\n• Promotion to all registered attendees\nFarmers selected to participate through the side event package will also have their accommodation covered by the conveners.",
  },
  {
    category: "Side Events",
    q: "Can two or more organisations jointly host a side event?",
    a: "Yes. Organisations are encouraged to collaborate and co-organise side events. The consortium of organising organisations decides internally how to share and contribute to the USD 10,000 fee.",
  },
  {
    category: "Side Events",
    q: "How do we apply to host a side event, and what is the deadline?",
    a: "Fill in the side event registration form at the link below. Applications are reviewed on a rolling basis — we recommend applying before 30th September 2026 to secure your preferred slot and guarantee inclusion in the printed programme.",
    link: {
      label: "Apply to Host a Side Event",
      url: "https://docs.google.com/forms/d/e/1FAIpQLSdUDLfN291bFxb4ybfMqzb1Lqvz0ywEpvO43rPr8ZbVGdHqiA/viewform",
    },
  },

  // ── Virtual Participation ─────────────────────────────────────────────────
  {
    category: "Virtual Participation",
    q: "Is virtual participation available?",
    a: "Yes. Virtual participation is available for those who cannot attend in person. Virtual attendees will have access to all conference sessions.",
  },
  {
    category: "Virtual Participation",
    q: "What is the registration fee for virtual participants?",
    a: "Virtual participation is available at USD 100.",
  },
  {
    category: "Virtual Participation",
    q: "Will virtual participants have access to all sessions?",
    a: "Yes. All plenary and thematic sessions will be accessible to virtual participants through the online platform.",
  },
  {
    category: "Virtual Participation",
    q: "Will session recordings be available after the conference?",
    a: "Yes. Recordings of all sessions will be made available after the conference concludes.",
  },

  // ── Presentations & Panels ────────────────────────────────────────────────
  {
    category: "Presentations & Panels",
    q: "What are the criteria for selecting presenters and panellists?",
    a: "Selection criteria will be published on the conference website shortly. Please check eaindigenousseedconference.org for updates.",
  },
  {
    category: "Presentations & Panels",
    q: "Can farmers present practical experiences and indigenous knowledge alongside researchers?",
    a: "Yes. The conference is deliberately designed to place farmer knowledge and lived experience alongside academic and scientific research. Farmer presenters are a central part of the programme.",
  },
  {
    category: "Presentations & Panels",
    q: "Are there farmer-led panels or discussions?",
    a: "Yes. There will be dedicated opportunities for farmer-led panels and discussions, reflecting the conference's commitment to centring farmer voices in the regional seed conversation.",
  },
  {
    category: "Presentations & Panels",
    q: "Is travel support available for selected presenters or panellists?",
    a: "No. Travel support is not available from the conference organisers. Presenters and panellists are responsible for their own travel arrangements and costs.",
  },

  // ── Organisations & Exhibition ────────────────────────────────────────────
  {
    category: "Organisations & Exhibition",
    q: "Are exhibition booths available for organisations?",
    a: "Yes. Organisations can book an exhibition booth and showcase their products, services, research, or programmes to the full conference audience across all 4 days.",
  },
  {
    category: "Organisations & Exhibition",
    q: "How much does an exhibition booth cost?",
    a: "The exhibition fee is USD 500 per booth. This covers a dedicated booth space for all 4 conference days, including a table, chairs, and access to power, plus 2 exhibitor passes with full conference access.",
  },
  {
    category: "Organisations & Exhibition",
    q: "Are there sponsorship packages available?",
    a: "Formal sponsorship packages are not available at this time. Organisations interested in deeper engagement are encouraged to consider co-organising a side event or reaching out to the team directly to discuss how to best support the conference.",
  },
];
