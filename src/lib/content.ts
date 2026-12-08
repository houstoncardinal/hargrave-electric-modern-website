// Every visible string in this file is copied verbatim from hargraveelectric.com.
// Slugs and image paths are structural only.

export const company = {
  name: "Hargrave Electric Co.",
  street: "14021 Hargrave Rd",
  cityLine: "Houston, TX 77070 USA",
  locality: "Houston",
  region: "TX",
  postalCode: "77070",
  mapUrl: "https://goo.gl/maps/NbBvzcoLKMupcSqX9",
  mapEmbed: "https://www.google.com/maps?q=14021+Hargrave+Rd,+Houston,+TX+77070&output=embed",
  phone: "(281) 955-5491",
  phoneHref: "tel:+12819555491",
  fax: "(281) 955-5698",
  testimonial: "Our thanks go out to you and the team at Hargrave Electric Co., for a great job.",
};

/**
 * Primary navigation: the original pages, in the original order and at the original URLs, led by
 * the Service Department page (new, see service.ts).
 */
export const nav = [
  { to: "/electrical-service", label: "Service" },
  { to: "/about/experience", label: "Experience" },
  { to: "/about/financial-ability", label: "Financial Ability" },
  { to: "/great-people-do-great-work", label: "Our Team" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
] as const;

/** Page banners with the original captions. */
export const banners = {
  home: { src: "/images/heroes/top-golf.webp", caption: "Top Golf Houston Driving Targets" },
  experience: { src: "/images/heroes/top-golf-2.webp", caption: "Top Golf" },
  financial: {
    src: "/images/heroes/superior-energy.webp",
    caption: "Superior Energy, Yancy, Texas",
  },
  portfolio: { src: "/images/heroes/astoria.webp", caption: "Astoria Condominiums" },
  contact: { src: "/images/heroes/upg-plastics.webp", caption: "UPG Plastics Plant" },
};

export const home = {
  banner: "Celebrating 25 Years of Quality Service",
  title: "On time, on budget, & always reliable.",
  body: [
    "Hargrave Electric is a design-build electrical contracting firm located in Houston, Texas. We are a family-owned business that strives to meet customers’ needs foremost. Our projects range from small service work to multi-million dollar projects involving state-of-the-art electrical installations.",
    "Our business’ focus is providing turnkey electrical installations to end-users providing the customer with a final product that is on time and on budget.",
  ],
  cta: "Learn more about Hargrave",
};

export const experience = {
  label: "Experience",
  title: "We've Been Around the Block",
  intro:
    "Large or small, we do it all! Below is a listing of just some of the many projects we have worked on.",
  projects: [
    {
      name: "Men's Wearhouse - West Bellfort Center",
      text: "381,400 SF Automated Distribution Facility located in Southwest Houston. Work included 40,000 SF of Class A office built on a 16-Acre Site. Project was fast track utilizing design-build delivery. Special systems included fire alarm, UPS, and Standby Generator.",
    },
    {
      name: "Diamond Beach Resort Condominium",
      text: "Galveston's premier 5-star Mid-Rise Resort Condominium featuring Gulf views with 2, 3 and 4 bedroom Oceanfront Residences.  The resort features a heated indoor pool, an outdoor pool with waterslides and a 750 Ft. Lazy River.",
    },
    {
      name: "Hotel Icon",
      text: "A historic building transformation project that was completed in record time to accommodate the Super Bowl XXXVIII and festivities. Hotel included ball rooms, formal dining restaurant, and parking garage.",
    },
    {
      name: "Vintage Park",
      text: "380,000 SF lifestyle center located in Northwest Houston. Project incorporated over a thousand outdoor light fixtures including pole lighting, well lighting, wall sconces, flood lights, suspensions, and fountain lighting. A loop utility ductbank system was installed to provide power to the site that included 8 pad mount transformers.",
    },
  ],
};

export const financial = {
  label: "Financial Ability",
  title: "Stable and Solid",
  body: "Hargrave Electric has been around for over 35 years. During that time we have survived some of the toughest economic declines and we have prospered with a steady economy. We have maintained great working relationships with many financial institutions, putting us in position to come through for you. As a result, we are able to bond projects up to $10 Million Dollars in size.",
  surety: {
    heading: "Surety Company",
    name: "Marsh & McLennan Agency",
    lines: [
      "1776 Yorktown",
      "Houston, Texas 77056",
      "(713) 780-6187",
      "Fax  (212) 948-6287",
      "Mr. Glen Odell",
    ],
  },
  insurance: {
    heading: "Current Insurance Limits",
    lead: "Maintain current limits of:",
    lines: [
      "$500,000 for W/C",
      "$2,000,000 aggregate for G/L",
      "$1,000,000 CSL for Automobile Liability and $5,000,000 Excess Liability.",
    ],
  },
  agency: {
    heading: "Insurance Agency",
    name: "Assured Partners of Houston",
    lines: ["840 Gessner Rd, Suite 700  Houston, Tx 77024", "281-652-5647"],
  },
  banks: {
    heading: "Banks",
    items: [
      {
        name: "Stellar Bank",
        lines: ["6461 FM 1960 West", "Houston, Texas 77069", "Mr. D. Walsh", "(713) 210-7621"],
      },
      { name: "Frost Bank", lines: ["2750 FM 1960", "Houston, Texas 77068", "(713) 388-7600"] },
    ],
  },
};

export type Member = {
  slug: string;
  name: string;
  role: string;
  img: string;
  bioName?: string;
  sections?: { label?: string; text: string[] }[];
};

export const team: { title: string; subtitle: string; members: Member[] } = {
  title: "Great People do great work",
  subtitle: "Key Team Members",
  members: [
    {
      slug: "bryan-hargrave",
      name: "Bryan A. Hargrave",
      role: "President",
      img: "/images/team/bryan-hargrave.webp",
      bioName: "Bryan Hargrave",
      sections: [
        {
          label: "Education:",
          text: [
            "Cypress Creek High School - Cum Laude",
            "Bachelor of Science - Electrical Engineering - Texas A&M University",
          ],
        },
        {
          label: "Registration:",
          text: [
            "Licensed Professional Engineer - State of Texas Master Electrician - City of Houston, City of Tomball, City of Humble",
          ],
        },
        {
          label: "Design Skills:",
          text: [
            "AutoCad, Short Circuit Analysis, Photometric Lighting Studies, Energy Efficient Building Design as per ASHRAE/IESNA 90.1-1989",
          ],
        },
        {
          label: "Experience:",
          text: [
            "Prior to joining Hargrave Electric in 1998, Bryan was the electrical department head at Dabney Engineering (MEP Design Firm). He developed design skills on commercial, industrial, and institutional projects and ultimately managed the electrical design department. After joining Hargrave Electric, Bryan leads the staff in estimating and engineering services. As a Principal, Bryan carries primary responsibility of providing engineering services from the initial client meeting to the issue of As-Built drawings.",
          ],
        },
      ],
    },
    {
      slug: "jimmy-edmonds",
      name: 'Billy "Jimmy" Edmonds Jr.',
      role: "Operations Manager",
      img: "/images/team/jimmy-edmonds.webp",
      bioName: 'Billy "Jimmy" Edmonds, Jr.',
      sections: [
        { label: "Education:", text: ["Spring Branch High School"] },
        { label: "Registration:", text: ["Licensed Journeyman Electrician-State of Texas"] },
        {
          label: "Experience:",
          text: [
            "Prior to joining Hargrave Electric in 1990, Jimmy worked his way up the ranks first as a Purchasing Director for Britain Electric, and then later became a licensed Journeyman electrician in 1982. Jimmy’s work ethic and attention to detail did not go unnoticed, and he was soon advanced to Electrical Foreman. During this time, Jimmy oversaw several high-rise construction projects in downtown Houston and was also responsible for many large remodeling projects as well. Jimmy currently carries the title of Service Manager/Purchasing Director and is responsible for supervising our Electrical Service Department, as well as purchasing required materials for our day to day operations. His thorough knowledge of the electrical industry and his attention to detail has assisted in Hargrave Electric’s level of success we uphold today.",
          ],
        },
      ],
    },
    {
      slug: "brandon-gonzalez",
      name: "Brandon Gonzalez",
      role: "Project Manager",
      img: "/images/team/brandon-gonzalez.webp",
      bioName: "Brandon Gonzalez",
      sections: [
        {
          text: [
            "My experience has been in Electrical Service, Construction & Maintenance. I have work experience at all levels of the Commercial & Industrial Electrical Industry, including; but not limited to Apprentice, Journeyman,  Foreman,  Project Manager, Budgeting, and  Purchasing",
          ],
        },
        {
          label: "CERTIFICATION",
          text: [
            "Electrician – City of Houston, State of Texas & surrounding Cities throughout the State of Texas",
          ],
        },
      ],
    },
    {
      slug: "matt-snow",
      name: "Matt Snow",
      role: "Controller",
      img: "/images/team/matt-snow.webp",
      bioName: "Matt Snow",
      sections: [
        { label: "Education:", text: ["Bachelor of Accounting-Texas State University"] },
        {
          label: "Experience:",
          text: [
            "Prior to joining Hargrave Electric Co. Inc., Matt was the Accounting Manager at Watson Grinding and Watson Valve Services located in Houston, Tx. He was there for 8 years where he led all day to day accounting and assisted in providing financial statements to the officers for both companies.  Matt hopes to bring his experience to Hargrave Electric by providing meaningful insight to the daily accounting and the financial well being of the company to continue Hargrave Electric's growth.",
          ],
        },
      ],
    },
    {
      slug: "jennifer",
      name: "Jennifer A.",
      role: "Receptionist / Administrative Assistant",
      img: "/images/team/jennifer.webp",
    },
  ],
};

export type Project = { slug: string; name: string; images: string[] };
export type ProjectGroup = { heading: string; projects: Project[] };

const p = (slug: string, name: string, count: number): Project => ({
  slug,
  name,
  images: Array.from({ length: count }, (_, i) => `/images/projects/${slug}/${i + 1}.webp`),
});

export const portfolio: { label: string; title: string; intro: string; groups: ProjectGroup[] } = {
  label: "Portfolio",
  title: "Seeing is Believing!",
  intro: "Here's a few examples of Hargrave Electric's projects and quality workmanship.",
  groups: [
    {
      heading: "Current Projects",
      projects: [
        p("astoria-condominium", "Astoria Condominium", 2),
        p("belfiore-condominium", "Belfiore Hi-Rise Condominium", 3),
        p("city-center-5", "City Center 5 Office Bldg.", 4),
      ],
    },
    {
      heading: "Recent Projects",
      projects: [
        p("top-golf", "Top Golf", 3),
        p("newpark-blending", "Newpark Blending and Distribution Facility", 6),
        p("mercedes-benz-greenspoint", "Mercedes Benz Greenspoint", 3),
        p("newpark-corporate-office", "Newpark Drilling Fluids Corporate Office and Laboratory", 2),
        p("champion-toyota", "Champion Toyota Dealership", 3),
        p("vintage-park", "Vintage Park", 4),
        p("superior-energy", "Superior Energy", 4),
        p("chasewood-crossing", "Chasewood Crossing", 2),
      ],
    },
    {
      heading: "Past Projects",
      projects: [
        p("champions-forest", "Champions Forest", 1),
        p("chasewood-bank", "Chasewood Bank Building", 1),
        p("la-griglia", "La Griglia", 1),
        p("granduca-hotel", "Granduca Hotel", 6),
        p("k-solv-chemicals", "K-Solv Chemicals", 2),
        p("diamond-beach", "Diamond Beach Condo", 5),
        p("riva-at-the-park", "Riva at the Park Condominium", 2),
        p("arabella-condominium", "Arabella Condominium", 1),
        p("marlowe-condominium", "The Marlowe Condominium", 2),
      ],
    },
  ],
};

export const allProjects = portfolio.groups.flatMap((g) => g.projects);
export const projectBySlug = (slug: string) => allProjects.find((x) => x.slug === slug);

/** Small (720px) variant generated for each project photo, used in grids. */
export const thumb = (src: string) => src.replace(/\.webp$/, "-sm.webp");

export const contact = {
  label: "Contact",
  title: "Reach Out to Us",
  inquiryLabel: "What type of inquiry?",
  inquiryNone: "- None -",
  inquiryTypes: ["General", "Accounting", "Service and Repair"] as const,
  // The original form pre-selects "General".
  inquiryDefault: "General" as const,
  fields: {
    firstName: "First Name*",
    lastName: "Last Name*",
    email: "Email*",
    comments: "Additional Comments",
  },
  errors: {
    firstName: "First name is required",
    lastName: "Last name is required",
    email: "Email is required",
  },
  submit: "Send",
};

/** Association memberships shown in the original site's footer. */
export const affiliations = [
  {
    src: "/images/affiliations/agc.png",
    alt: "The Associated General Contractors of America",
    w: 62,
    h: 62,
  },
  { src: "/images/affiliations/iec.png", alt: "IEC", w: 79, h: 62 },
  { src: "/images/affiliations/nfib.png", alt: "NFIB — The Voice of Small Business", w: 89, h: 62 },
];
