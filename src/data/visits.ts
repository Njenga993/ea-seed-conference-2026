// The five field visits of EA-ISC 2026.
import icraf from "../assets/visits/alliance1.webp";
import lab from "../assets/visits/alliance4.webp";
import forest from "../assets/event/visit-forest.webp";
import ssn1 from "../assets/visits/ssn1.webp";
import ssn2 from "../assets/visits/ssn2.webp";
import ssn3 from "../assets/visits/ssn3.webp";
import ssn4 from "../assets/visits/ssn4.webp";
import ssn5 from "../assets/visits/ssn5.webp";
import worms1 from "../assets/visits/worms1.webp";
import worms3 from "../assets/visits/worms3.webp";
import worms4 from "../assets/visits/worms4.webp";
import kalro1 from "../assets/visits/kalro1.webp";
import kalro2 from "../assets/visits/kalro2.webp";
import tea1 from "../assets/visits/tea1.webp";
import tea2 from "../assets/visits/tea2.webp";
import tea3 from "../assets/visits/tea3.webp";
import coffee1 from "../assets/visits/coffee1.webp";
import coffee2 from "../assets/visits/coffee2.webp";

export interface VisitPhoto {
  src: string;
  caption: string;
}

export interface ExcursionSite {
  id: string;
  name: string;
  subtitle?: string;
  focus: string;
  travelTime: string; // one-way drive from CUEA, shown when filled in
  description: string[];
  learningsTitle: string;
  learnings: string[];
  photos: VisitPhoto[];
}

export const sites: ExcursionSite[] = [
  {
    id: "landscape-alliance",
    name: "Landscape Alliance",
    subtitle: "Field visit: ICRAF Campus and Karura Forest",
    focus: "Trees & agroforestry",
    travelTime: "",
    description: [
      "Discover how trees and scientific innovation are helping address some of the world's most pressing challenges, from climate change and biodiversity loss to food security and land degradation.",
      "Laboratory tours: the visit began at the Landscape Alliance (ICRAF) Campus with guided tours of three specialised laboratories, showcasing how science, technology and innovation are generating practical solutions for tree conservation, soil health, sustainable land management and landscape restoration.",
      "Tree Seed Laboratory and Genebank: explore how agroforestry tree genetic resources are conserved and sustainably used. The gene bank holds 248 agroforestry tree species and supports access to high-quality tree seeds, helping farmers and communities plant the right trees, in the right places and for the right purposes.",
      "Soil and Land Health Laboratory: discover the advanced dry spectral techniques used to analyse soils, plants and agricultural inputs. With more than 20,000 samples analysed annually, the laboratory supports soil health assessments at scale and serves as a reference facility for more than 20 regional spectroscopy laboratories worldwide.",
      "Spatial Data Science and Applied Learning Laboratory (SPACIAL): learn how satellite imagery and geospatial technologies are used to monitor forest cover, track deforestation, assess restoration progress and identify areas suitable for landscape restoration.",
      "Visit to Karura Forest: participants then went on to nearby Karura Forest, managed by Friends of Karura Forest (FKF), a Community Forest Association established in 2009. FKF transformed Karura from a dangerous no-go zone into one of Kenya's most popular recreational and conservation areas, attracting more than 75,000 visits each month. Located on the outskirts of Nairobi, it plays a unique role as an urban conservation and recreational forest, and has gained international recognition as one of Africa's most successful urban forests.",
      "Landscape Alliance and FKF are partnering through the Right Tree in the Right Place for the Right Purpose (RTRP) project, which aims to strengthen the supply of high-quality planting material of native tree species for landscape restoration across sub-Saharan Africa. Kenya is one of five participating countries, alongside Burkina Faso, Ethiopia, Rwanda and Uganda.",
      "Through this partnership, FKF is receiving support to establish a Multi-Species Breeding Seed Orchard (MBSO) as a future source of high-quality native tree seeds, expand and modernise its indigenous tree nursery, and strengthen technical capacity in seed collection, processing and pre-treatment.",
    ],
    learningsTitle: "Visit highlights",
    learnings: [
      "Tree Seed Laboratory and Genebank: 248 agroforestry tree species conserved",
      "Soil and Land Health Laboratory: 20,000+ samples analysed each year",
      "Spatial Data Science and Applied Learning Laboratory (SPACIAL): satellite monitoring of forests and restoration",
      "Guided walk through Karura Forest, one of Africa's most successful urban forests",
      "Visit to the Multi-Species Breeding Seed Orchard (MBSO) site and the RTRP project overview",
      "Tour of the Karura indigenous tree nursery and its seed collection, processing and pre-treatment work",
    ],
    photos: [
      { src: forest, caption: "The red earth path through Karura Forest" },
      { src: lab, caption: "Sorting tree seed in the ICRAF laboratory" },
      { src: icraf, caption: "The entrance to the ICRAF campus" },
    ],
  },
  {
    id: "seed-savers-network",
    name: "Seed Savers Network",
    focus: "Seeds & food systems",
    travelTime: "",
    description: [
      "Seed Savers Network is a civil society organisation dedicated to preserving agricultural biodiversity and empowering farming communities across Kenya. Founded on the principle that seed sovereignty is fundamental to food sovereignty, it works directly with smallholder farmers to conserve, regenerate and exchange indigenous seed varieties that are resilient to climate change and vital for sustainable food systems.",
      "Its journey began with a simple but powerful realisation: the loss of traditional seed varieties is not only a loss of genetic diversity, but a loss of cultural heritage, traditional knowledge and community resilience. For over a decade, the network has been at the forefront of the seed conservation movement in Africa, establishing community seed banks, training seed ambassadors and advocating for policies that protect farmers' rights to save, exchange and sell their seeds.",
    ],
    learningsTitle: "Learning points",
    learnings: [
      "Seed saving and seed banking",
      "Agroecology demonstrations",
      "Food forest",
      "Agroecology enterprises, such as adding value by drying vegetables",
      "Using a communal cold room",
    ],
    photos: [
      { src: ssn1, caption: "The seed bank at Seed Savers Network" },
      { src: ssn2, caption: "Sorting leaves before they are dried" },
      { src: ssn5, caption: "Jars of seed on the seed bank shelves" },
      { src: ssn3, caption: "Harvested vegetables in the communal cold room" },
      { src: ssn4, caption: "Seedlings under shade netting" },
    ],
  },
  {
    id: "comfort-worms-and-insects",
    name: "Comfort Worms and Insects",
    focus: "Agroecology enterprise: worm farming",
    travelTime: "",
    description: [
      "Comfort Worms and Insects started with a focus on breeding worms to feed chickens. Its founder, George Muturi, raised local chickens and struggled with the high cost of feed, which pushed him to look for alternative ways of feeding his birds.",
      "After three years of experimenting with red worms, George discovered that black soldier flies and azolla could effectively feed poultry and other livestock.",
      "Today the enterprise offers sustainable solutions to smallholder farmers, training them to be independent using readily available materials. It also integrates worms into waste management processes and organic fertiliser production.",
    ],
    learningsTitle: "Key learnings",
    learnings: ["BSF farming", "Vermicomposting", "Azolla"],
    photos: [
      { src: worms1, caption: "Netted breeding cages inside the insect house" },
      { src: worms3, caption: "Red worms in compost" },
      { src: worms4, caption: "Rearing crates and sacks in the store" },
    ],
  },
  {
    id: "kalro-naivasha",
    name: "KALRO Naivasha",
    subtitle: "Farmer learning visit: indigenous livestock breeds",
    focus: "Indigenous livestock",
    travelTime: "",
    description: [
      "The visit to KALRO Naivasha introduced participants to the conservation, management and improvement of indigenous livestock breeds and their contribution to resilient farming systems.",
      "Farmers learned about the importance of conserving indigenous livestock genetic resources, identifying locally adapted breeds and understanding their unique characteristics, including their ability to withstand harsh climatic conditions, tolerate diseases and survive under low-input production systems.",
      "The visit was also a chance to learn about sustainable livestock management, breed selection, breeding practices, pasture and fodder management, and how indigenous livestock contribute to household food security, income generation and climate resilience.",
    ],
    learningsTitle: "Key learnings for farmers",
    learnings: [
      "Productive management of indigenous livestock breeds: cows, goats and chickens",
    ],
    photos: [
      { src: kalro1, caption: "A brown bull in dry grass" },
      { src: kalro2, caption: "Goats at the feeding rack" },
    ],
  },
  {
    id: "kiambu-tea-and-coffee",
    name: "Tea and coffee farms, Kiambu",
    subtitle: "Two model farms in Kiambu County: exploring tea and coffee value chains",
    focus: "Tea and Coffee farming",
    travelTime: "",
    description: [
      "Discover how small-scale farmers are successfully participating in Kenya's tea and coffee value chains through a learning visit to two model farms in Kiambu County.",
      "The visit offered delegates a practical opportunity to explore organic tea production, from sustainable tea-picking practices, organic soil fertility management and pest control to organic certification and market access. Participants also visited a tea processing factory to experience the journey from freshly harvested tea leaves to the final product, learning about processing, quality assurance, value addition, packaging and export markets.",
      "The visit included a tour of the tea plantation, where participants observed the cultivation practices, harvesting techniques and processing methods used in organic tea production. There were also discussions on the challenges faced by organic farmers and strategies for overcoming them.",
      "At the second model farm, delegates explored small-scale coffee production and processing, gaining practical insights into coffee establishment, crop management, harvesting, post-harvest handling, processing, value addition and marketing."
    ],
    learningsTitle: "Key learnings for farmers",
    learnings: [
      "Principles of organic farming and soil health management",
      "Pest and disease control in organic tea production",
      "Crop rotation and sustainable farming practices",
      
    ],
    photos: [
      { src: tea2, caption: "Tea growing on the hillsides" },
      { src: tea1, caption: "In the middle of a tea field" },
      { src: coffee1, caption: "Coffee bushes on the second farm" },
      { src: tea3, caption: "The long tables of a farm building" },
      { src: coffee2, caption: "Between the coffee rows" },
    ],
  },
];
