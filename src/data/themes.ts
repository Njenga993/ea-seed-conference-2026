// The six conference themes.
export interface Theme {
  id: number;
  title: string;
  description: string;
  keyTopics: string[];
  subThemes: string[];
}

export const themes: Theme[] = [
  {
    id: 1,
    title: "Farmer-Managed Seed Systems in Practice",
    description:
      "This theme explores the recognition and contribution of FMSS; indigenous practices and innovation in seed conservation, selection, production and preservation, seed fairs, community seed networks and farmer-to-farmer learning and exchange mechanisms; practices and lessons from community seed banking. It also examines strengthening linkages between farmer knowledge and formal research through participatory approaches (PPB, PVS, Seed Diversity Kits), documentation, and evidence generation to inform practice and policy, as well as current status on the conservation of indigenous livestock breeds and strategies to safeguard local livestock breeds in the region.",
    keyTopics: [
      "Community Seed Banking",
      "Participatory Research Approaches",
      "Farmer-to-Farmer Learning",
      "Indigenous Livestock Conservation",
      "Seed Fairs and Exchange",
    ],
    subThemes: [
      "Indigenous practices in seed conservation",
      "Participatory Plant Breeding (PPB)",
      "Participatory Varietal Selection (PVS)",
      "Seed Diversity Kits",
      "Community seed networks",
    ],
  },
  {
    id: 2,
    title: "Seeds, Climate Change and Resilience",
    description:
      "This theme highlights the role of indigenous and local seed varieties in climate adaptation, emergency seed response and resilience building, and sustaining farmer livelihoods under changing environmental conditions. It examines how traditional seed systems contribute to agricultural resilience and food security in the face of climate variability.",
    keyTopics: [
      "Climate Adaptation Strategies",
      "Emergency Seed Response",
      "Resilient Livelihoods",
      "Indigenous Varieties",
    ],
    subThemes: [
      "Drought-tolerant varieties",
      "Climate-smart agriculture",
      "Disaster risk reduction",
      "Ecosystem-based adaptation",
    ],
  },
  {
    id: 3,
    title: "Gender Equity and Social Inclusion in Seed Initiatives",
    description:
      "This theme explores the central role of women and youth in seed conservation, selection, exchange, and leadership within FMSS, and strategies to strengthen youth and women-led seed initiatives and networks. It examines how intergenerational knowledge transfer, seed literacy, and youth innovation can secure the future of farmer-managed seed systems and seed sovereignty.",
    keyTopics: [
      "Women Leadership",
      "Youth Engagement",
      "Intergenerational Knowledge",
      "Seed Literacy",
      "Social Inclusion",
    ],
    subThemes: [
      "Women-led seed initiatives",
      "Youth innovation in agriculture",
      "Gender-responsive policies",
      "Intergenerational knowledge transfer",
      "Youth employment in seed systems",
    ],
  },
  {
    id: 4,
    title: "Market Innovations around Farmer Managed Seed Systems",
    description:
      "This theme explores farmer-led and community-based seed enterprises; opportunities and challenges in local seed markets, and how seed business models can support livelihoods while safeguarding seed sovereignty. It includes discussions on neglected and underutilized crops and their utilization, and innovative solutions for utilization of indigenous foods.",
    keyTopics: [
      "Seed Enterprises",
      "Local Seed Markets",
      "Indigenous Foods",
      "Business Models",
      "Value Addition",
    ],
    subThemes: [
      "Community-based seed enterprises",
      "Market access for indigenous seeds",
      "Neglected and underutilized species",
      "Indigenous food systems",
      "Value chain development",
    ],
  },
  {
    id: 5,
    title: "Data Sovereignty and Trends in Farmer Managed Seed Systems",
    description:
      "This theme examines the risks and threats with knowledge sharing on farmers seeds including Digital Sequencing Information (DSI), gene mapping, and genome editing. It explores strategies to ensure farmers keep power over data on their seeds and knowledge. The theme also examines changing farmer seed practices, documentation, digital tools, private sector interest, and biopiracy implications, as well as the protection of traditional knowledge and cultural significance of seeds and indigenous foods.",
    keyTopics: [
      "Digital Rights",
      "Traditional Knowledge Protection",
      "Biopiracy Prevention",
      "Data Governance",
      "Digital Sequencing Information",
    ],
    subThemes: [
      "Digital Sequencing Information (DSI)",
      "Gene mapping and genome editing",
      "Farmer data rights",
      "Digital documentation tools",
      "Protection of traditional knowledge",
    ],
  },
  {
    id: 6,
    title: "Policy Solutions and Opportunities for FMSS & Seed Sovereignty",
    description:
      "This theme reflects on legal, policy, and governance frameworks supporting farmers' seeds. It advances Farmers' Rights and Seed Sovereignty and identifies advocacy strategies to protect and advance farmers' rights at local, national, and regional levels. The theme also explores farmer's variety registration mechanisms in policy frameworks across the region including Open-Source seed systems, Organic seed systems, Dual Seed Systems, and Quality Declared Seed (QDS) systems.",
    keyTopics: [
      "Farmers' Rights",
      "Policy Frameworks",
      "Regional Advocacy",
      "Seed Registration",
      "Governance",
    ],
    subThemes: [
      "Open-Source seed systems",
      "Organic seed systems",
      "Dual Seed Systems",
      "Quality Declared Seed (QDS)",
      "Regional policy harmonization",
    ],
  },
];
