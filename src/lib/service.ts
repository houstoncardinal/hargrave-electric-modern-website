// Service Department positioning (commercial & industrial service, maintenance and the projects
// that grow from them). Written from the company's own positioning brief; every factual claim is
// tied to something stated on the original site (content.ts) and linked to it where shown.
//
// Unlike content.ts, this copy is new. Review the claims marked "confirm" with Hargrave before
// launch.

import { banners } from "./content";

export const servicePath = "/electrical-service" as const;
export const programPath = "/electrical-maintenance-program" as const;

export const positioning = {
  tag: "Commercial & industrial electrical contractor, Houston, Texas",
  title: "The electrical contractor your facility calls first.",
  lead: "Troubleshooting, repairs, planned maintenance, equipment upgrades and electrical construction for manufacturing plants, industrial facilities and commercial buildings across the Houston area.",
  /** Short who-we-are line for the footer and meta descriptions. */
  summary:
    "Hargrave Electric is a Houston commercial and industrial electrical contractor providing electrical construction, installations, upgrades, troubleshooting, repairs and ongoing service work.",
  seoTitle: "Commercial & Industrial Electrical Contractor in Houston",
};

/** What a visitor can ask for. The id doubles as the form's "need" value and the page anchor. */
export const needs = [
  { id: "repair", label: "Troubleshooting & repair", short: "Something isn't working" },
  { id: "maintenance", label: "Planned maintenance", short: "Keep it running" },
  { id: "upgrade", label: "Equipment upgrade", short: "Add or replace equipment" },
  { id: "project", label: "New installation or project", short: "Build or expand" },
] as const;
export type NeedId = (typeof needs)[number]["id"];
export const needIds = needs.map((n) => n.id) as readonly string[];

export type Service = {
  id: string;
  title: string;
  text: string;
  items: string[];
  need: NeedId;
  img?: { src: string; alt: string };
};

/** Service lines, in the order a maintenance manager would look for them. */
export const services: Service[] = [
  {
    id: "troubleshooting-repair",
    title: "Troubleshooting & repair",
    text: "Licensed electricians who trace the fault, make the repair and get your equipment back on line.",
    items: [
      "Power loss and tripped breakers",
      "Motor and equipment circuits",
      "Panels, disconnects and switchgear",
      "Lighting and receptacle failures",
    ],
    need: "repair",
    img: { src: banners.contact.src, alt: banners.contact.caption },
  },
  {
    id: "planned-maintenance",
    title: "Planned electrical maintenance",
    text: "Scheduled inspection and service of the equipment your operation depends on, so problems are found before they stop production.",
    items: [
      "Scheduled inspections",
      "Cleaning and tightening of electrical equipment",
      "Backup power system checks",
      "Written findings and recommendations",
    ],
    need: "maintenance",
  },
  {
    id: "equipment-upgrades",
    title: "Equipment upgrades & hookups",
    text: "Power for new machinery and production lines, and replacement of aging electrical equipment as your facility grows.",
    items: [
      "New machine and line power",
      "Panel and switchgear replacement",
      "Service capacity upgrades",
      "Equipment relocation",
    ],
    need: "upgrade",
    img: {
      src: "/images/projects/newpark-blending/6.webp",
      alt: "Newpark Blending and Distribution Facility",
    },
  },
  {
    id: "electrical-construction",
    title: "Electrical construction",
    text: "Design-build and turnkey electrical installations for plant expansions, new facilities and build-outs, on time and on budget.",
    items: [
      "Plant expansions and new facilities",
      "Design-build delivery",
      "Office and laboratory build-outs",
      "As-Built drawings",
    ],
    need: "project",
  },
  {
    id: "power-distribution",
    title: "Power distribution & backup power",
    text: "The systems that keep power flowing, from the utility transformer to the panel, including standby power.",
    items: [
      "Pad mount transformers and ductbank",
      "UPS systems",
      "Standby generators",
      "Fire alarm systems",
    ],
    need: "upgrade",
  },
  {
    id: "lighting",
    title: "Lighting & energy efficiency",
    text: "Plant, warehouse and site lighting, engineered with photometric studies and energy-efficient design.",
    items: [
      "Interior and warehouse lighting",
      "Site and pole lighting",
      "Photometric lighting studies",
      "Energy-efficient building design",
    ],
    need: "upgrade",
  },
];

/** The maintenance program, as the sequence a new customer goes through. */
export const program = {
  label: "Electrical Maintenance Program",
  title: "A maintenance plan built around your facility.",
  intro:
    "Stop managing electrical problems one breakdown at a time. A Hargrave maintenance program gives your maintenance team one electrical contractor, one plan and one record of the work.",
  steps: [
    {
      title: "Facility walk-through",
      text: "We walk your facility with your maintenance team and document the electrical equipment your operation depends on.",
    },
    {
      title: "Maintenance plan",
      text: "A schedule of inspections and service built around your equipment, production schedule and budget.",
    },
    {
      title: "Scheduled service",
      text: "Our service crews do the work on schedule, coordinated with your planned shutdown windows.",
    },
    {
      title: "Records & recommendations",
      text: "You receive findings after each visit, with repairs and upgrades planned before they become emergencies.",
    },
  ],
  cta: "Ask about a maintenance program",
};

/** Industries, each backed by projects from the portfolio and experience pages. */
export const industries: {
  id: string;
  title: string;
  text: string;
  img: { src: string; alt: string };
  projects: { name: string; slug?: string }[];
}[] = [
  {
    id: "manufacturing",
    title: "Manufacturing & process plants",
    text: "Production equipment, process systems and plant power.",
    img: { src: banners.contact.src, alt: banners.contact.caption },
    projects: [
      { name: "UPG Plastics Plant" },
      { name: "Newpark Blending and Distribution Facility", slug: "newpark-blending" },
    ],
  },
  {
    id: "chemical-energy",
    title: "Chemical & energy",
    text: "Industrial sites, tank farms, laboratories and energy-sector facilities.",
    img: { src: "/images/projects/k-solv-chemicals/1.webp", alt: "K-Solv Chemicals" },
    projects: [
      { name: "K-Solv Chemicals", slug: "k-solv-chemicals" },
      { name: "Superior Energy", slug: "superior-energy" },
      {
        name: "Newpark Drilling Fluids Corporate Office and Laboratory",
        slug: "newpark-corporate-office",
      },
    ],
  },
  {
    id: "distribution",
    title: "Warehousing & distribution",
    text: "Automated distribution centers, warehouses and logistics facilities.",
    img: {
      src: "/images/projects/newpark-blending/5.webp",
      alt: "Newpark Blending and Distribution Facility",
    },
    projects: [
      { name: "Men's Wearhouse - West Bellfort Center" },
      { name: "Newpark Blending and Distribution Facility", slug: "newpark-blending" },
    ],
  },
  {
    id: "commercial",
    title: "Commercial & office buildings",
    text: "Office buildings, corporate campuses and banks.",
    img: {
      src: "/images/projects/newpark-corporate-office/2.webp",
      alt: "Newpark Drilling Fluids Corporate Office and Laboratory",
    },
    projects: [
      { name: "City Center 5 Office Bldg.", slug: "city-center-5" },
      { name: "Chasewood Bank Building", slug: "chasewood-bank" },
    ],
  },
  {
    id: "retail-hospitality",
    title: "Retail, automotive & hospitality",
    text: "Dealerships, entertainment venues, hotels and lifestyle centers.",
    img: { src: "/images/projects/top-golf/1.webp", alt: "Top Golf" },
    projects: [
      { name: "Top Golf", slug: "top-golf" },
      { name: "Mercedes Benz Greenspoint", slug: "mercedes-benz-greenspoint" },
      { name: "Champion Toyota Dealership", slug: "champion-toyota" },
      { name: "Vintage Park", slug: "vintage-park" },
    ],
  },
  {
    id: "high-rise",
    title: "High-rise residential",
    text: "Hi-rise and mid-rise condominium towers.",
    img: { src: "/images/projects/astoria-condominium/1.webp", alt: "Astoria Condominium" },
    projects: [
      { name: "Astoria Condominium", slug: "astoria-condominium" },
      { name: "Belfiore Hi-Rise Condominium", slug: "belfiore-condominium" },
      { name: "Diamond Beach Condo", slug: "diamond-beach" },
    ],
  },
];

/** The people a facility team plans to reach. */
export const audience = [
  "Plant managers",
  "Facility managers",
  "Maintenance managers",
  "Operations leaders",
];

/**
 * Why facility teams choose Hargrave: the five qualities the brief says ideal customers value, in
 * the brief's order, each linked to its evidence on the site.
 */
export const reasons: {
  title: string;
  text: string;
  proof: string;
  to:
    | { kind: "member"; slug: string }
    | {
        kind: "page";
        to: "/about/financial-ability" | "/about/experience" | "/portfolio" | typeof programPath;
      };
}[] = [
  {
    title: "Quality workmanship",
    text: "Licensed electricians and foremen who install it right the first time, with work you can inspect in our portfolio.",
    proof: "Seeing is Believing! 20 projects in our portfolio",
    to: { kind: "page", to: "/portfolio" },
  },
  {
    title: "Technical expertise",
    text: "Led by a Licensed Professional Engineer and Master Electrician, with short circuit analysis, photometric studies and As-Built drawings in house.",
    proof: "Bryan Hargrave, P.E., Texas A&M Electrical Engineering",
    to: { kind: "member", slug: "bryan-hargrave" },
  },
  {
    title: "Responsiveness",
    text: "A dedicated Electrical Service Department with its own manager, working from our Houston office on Hargrave Rd.",
    proof: "Supervised by Billy “Jimmy” Edmonds Jr., with Hargrave since 1990",
    to: { kind: "member", slug: "jimmy-edmonds" },
  },
  {
    title: "Reliability",
    text: "On time, on budget, & always reliable, backed by over 35 years in business, current insurance limits and bonding for major projects.",
    proof: "Bonding up to $10 Million Dollars",
    to: { kind: "page", to: "/about/financial-ability" },
  },
  {
    title: "A contractor who understands your facility",
    text: "We aim to be your first call, not the lowest bid: a team that learns your equipment, your shutdown windows and the history of the work.",
    proof: "How the Electrical Maintenance Program works",
    to: { kind: "page", to: programPath },
  },
];

/** Who Hargrave's Service Department is built for. Shown so that the right customers self-select. */
export const fit = {
  title: "Is Hargrave the right fit?",
  intro: "We do our best work for customers who want an electrical partner, not the lowest bid.",
  items: [
    "Medium-sized manufacturing and industrial companies",
    "Facilities with an established maintenance department",
    "Teams that value workmanship, expertise and reliability over price alone",
    "Owners looking for a long-term electrical contractor, not a one-time repair",
  ],
};

/** How Hargrave supports an in-house maintenance department rather than replacing it. */
export const partnership = {
  label: "Your maintenance team's electrical partner",
  title: "We work alongside your maintenance department.",
  intro:
    "Your maintenance team knows your production. We bring licensed electricians, engineering and extra hands for the electrical work that goes beyond routine maintenance.",
  yours: {
    heading: "Your maintenance team",
    items: [
      "Daily rounds and first response",
      "Mechanical and general maintenance",
      "Production priorities and schedules",
    ],
  },
  ours: {
    heading: "Hargrave Electric",
    items: [
      "Licensed electrical troubleshooting and repair",
      "Planned electrical maintenance and records",
      "Engineering, upgrades and capital projects",
    ],
  },
};

/** How a relationship grows, from the first call to larger projects. A real sequence. */
export const path = [
  {
    title: "Service call",
    text: "Troubleshooting and repair when something stops working.",
  },
  {
    title: "Maintenance program",
    text: "Scheduled maintenance so problems are found before they stop production.",
  },
  {
    title: "Equipment upgrades",
    text: "Planned replacements and new equipment, based on what we find.",
  },
  {
    title: "Capital projects",
    text: "Design-build expansions and new facilities, up to multi-million dollar projects.",
  },
];

/** Without a plan vs. with a Hargrave program. */
export const comparison = {
  without: {
    heading: "Without a plan",
    items: [
      "Problems are found when equipment fails",
      "A different contractor on every call",
      "No record of what was done or why",
      "Upgrades decided in an emergency",
    ],
  },
  with: {
    heading: "With a Hargrave program",
    items: [
      "Problems are found on scheduled visits",
      "One contractor who knows your equipment",
      "Findings recorded after every visit",
      "Upgrades planned and budgeted ahead",
    ],
  },
};

/** Maintenance program questions. Answers describe intent; confirm details with Hargrave. */
export const faq = [
  {
    q: "Does a program replace our maintenance department?",
    a: "No. It is designed to support your in-house team with licensed electricians, engineering and capacity for electrical work beyond routine maintenance.",
  },
  {
    q: "How is a program priced?",
    a: "Each program is scoped to your facility after the walk-through, based on your equipment, the visit schedule and the work included.",
  },
  {
    q: "Can visits work around our production schedule?",
    a: "Yes. Visits and any shutdown work are scheduled with your team around production.",
  },
  {
    q: "What if something fails between visits?",
    a: `Call our Service Department. Troubleshooting and repair is available to every customer, with or without a program.`,
  },
  {
    q: "Do you handle the upgrades you recommend?",
    a: "Yes. From equipment upgrades to plant expansions, Hargrave designs and builds the work, up to multi-million dollar projects.",
  },
];

/** Names of companies and projects from the portfolio and experience pages. */
export const clients = [
  "Newpark Drilling Fluids",
  "Superior Energy",
  "K-Solv Chemicals",
  "UPG Plastics",
  "Men's Wearhouse",
  "Mercedes Benz",
  "Champion Toyota",
  "Top Golf",
];

export const maintenanceTeamOptions = [
  "Yes, in-house maintenance team",
  "Outsourced maintenance",
  "No maintenance team",
] as const;

/** What happens after someone requests service. */
export const nextSteps = [
  "Your request goes straight to our Service Department.",
  "We call you to understand the problem, the equipment and your schedule.",
  "We visit the site, then confirm the scope and price before work starts.",
];

/** Job titles offered on the form, so the team can prioritise qualified requests. */
export const roles = [
  "Plant Manager",
  "Facility Manager",
  "Maintenance Manager",
  "Operations / Production",
  "Owner / Executive",
  "General Contractor",
  "Other",
] as const;

export const facilityTypes = [...industries.map((i) => i.title), "Other"] as const;
