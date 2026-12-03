// All copy below is imported verbatim from hargraveelectric.com.
export const company = {
  name: "Hargrave Electric Co.",
  street: "14021 Hargrave Rd",
  cityLine: "Houston, TX 77070 USA",
  mapUrl: "https://goo.gl/maps/NbBvzcoLKMupcSqX9",
  phone: "(281) 955-5491",
  phoneHref: "tel:+12819555491",
  fax: "(281) 955-5698",
  testimonial: "Our thanks go out to you and the team at Hargrave Electric Co., for a great job.",
};

export const nav = [
  { to: "/experience", label: "Experience" },
  { to: "/financial-ability", label: "Financial Ability" },
  { to: "/team", label: "Our Team" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
] as const;

export const home = {
  banner: "Celebrating 25 Years of Quality Service",
  bannerCaption: "Top Golf Houston Driving Targets",
  title: "On time, on budget, & always reliable.",
  body: [
    "Hargrave Electric is a design-build electrical contracting firm located in Houston, Texas. We are a family-owned business that strives to meet customers’ needs foremost. Our projects range from small service work to multi-million dollar projects involving state-of-the-art electrical installations.",
    "Our business’ focus is providing turnkey electrical installations to end-users providing the customer with a final product that is on time and on budget.",
  ],
};

export const experience = {
  title: "We've Been Around the Block",
  intro: "Large or small, we do it all! Below is a listing of just some of the many projects we have worked on.",
  projects: [
    { name: "Men's Wearhouse - West Bellfort Center", text: "381,400 SF Automated Distribution Facility located in Southwest Houston. Work included 40,000 SF of Class A office built on a 16-Acre Site. Project was fast track utilizing design-build delivery. Special systems included fire alarm, UPS, and Standby Generator." },
    { name: "Diamond Beach Resort Condominium", text: "Galveston's premier 5-star Mid-Rise Resort Condominium featuring Gulf views with 2, 3 and 4 bedroom Oceanfront Residences.  The resort features a heated indoor pool, an outdoor pool with waterslides and a 750 Ft. Lazy River.", img: "/images/p-dsc03870.jpg" },
    { name: "Hotel Icon", text: "A historic building transformation project that was completed in record time to accommodate the Super Bowl XXXVIII and festivities. Hotel included ball rooms, formal dining restaurant, and parking garage." },
    { name: "Vintage Park", text: "380,000 SF lifestyle center located in Northwest Houston. Project incorporated over a thousand outdoor light fixtures including pole lighting, well lighting, wall sconces, flood lights, suspensions, and fountain lighting. A loop utility ductbank system was installed to provide power to the site that included 8 pad mount transformers.", img: "/images/p-dsc03382.jpg" },
  ],
};

export const financial = {
  title: "Stable and Solid",
  body: "Hargrave Electric has been around for over 35 years. During that time we have survived some of the toughest economic declines and we have prospered with a steady economy. We have maintained great working relationships with many financial institutions, putting us in position to come through for you. As a result, we are able to bond projects up to $10 Million Dollars in size.",
  caption: "Superior Energy, Yancy, Texas",
  surety: { heading: "Surety Company", name: "Marsh & McLennan Agency", lines: ["1776 Yorktown", "Houston, Texas 77056", "(713) 780-6187", "Fax  (212) 948-6287", "Mr. Glen Odell"] },
  insuranceLimits: { heading: "Current Insurance Limits", lead: "Maintain current limits of:", lines: ["$500,000 for W/C", "$2,000,000 aggregate for G/L", "$1,000,000 CSL for Automobile Liability and $5,000,000 Excess Liability."] },
  agency: { heading: "Insurance Agency", name: "Assured Partners of Houston", lines: ["840 Gessner Rd, Suite 700  Houston, Tx 77024", "281-652-5647"] },
  banks: [
    { name: "Stellar Bank", lines: ["6461 FM 1960 West", "Houston, Texas 77069", "Mr. D. Walsh", "(713) 210-7621"] },
    { name: "Frost Bank", lines: ["2750 FM 1960", "Houston, Texas 77068", "(713) 388-7600"] },
  ],
};

export type Member = { name: string; role: string; img: string; bioName?: string; sections?: { label?: string; text: string[] }[] };
export const team: { title: string; subtitle: string; members: Member[] } = {
  title: "Great People do great work",
  subtitle: "Key Team Members",
  members: [
    { name: "Bryan A. Hargrave", role: "President", img: "/images/team-bryan-hargrave.jpg", bioName: "Bryan Hargrave", sections: [
      { label: "Education:", text: ["Cypress Creek High School - Cum Laude", "Bachelor of Science - Electrical Engineering - Texas A&M University"] },
      { label: "Registration:", text: ["Licensed Professional Engineer - State of Texas Master Electrician - City of Houston, City of Tomball, City of Humble"] },
      { label: "Design Skills:", text: ["AutoCad, Short Circuit Analysis, Photometric Lighting Studies, Energy Efficient Building Design as per ASHRAE/IESNA 90.1-1989"] },
      { label: "Experience:", text: ["Prior to joining Hargrave Electric in 1998, Bryan was the electrical department head at Dabney Engineering (MEP Design Firm). He developed design skills on commercial, industrial, and institutional projects and ultimately managed the electrical design department. After joining Hargrave Electric, Bryan leads the staff in estimating and engineering services. As a Principal, Bryan carries primary responsibility of providing engineering services from the initial client meeting to the issue of As-Built drawings."] },
    ] },
    { name: "Billy \"Jimmy\" Edmonds Jr.", role: "Operations Manager", img: "/images/team-edmonds.jpg", bioName: "Billy \"Jimmy\" Edmonds, Jr.", sections: [
      { label: "Education:", text: ["Spring Branch High School"] },
      { label: "Registration:", text: ["Licensed Journeyman Electrician-State of Texas"] },
      { label: "Experience:", text: ["Prior to joining Hargrave Electric in 1990, Jimmy worked his way up the ranks first as a Purchasing Director for Britain Electric, and then later became a licensed Journeyman electrician in 1982. Jimmy’s work ethic and attention to detail did not go unnoticed, and he was soon advanced to Electrical Foreman. During this time, Jimmy oversaw several high-rise construction projects in downtown Houston and was also responsible for many large remodeling projects as well. Jimmy currently carries the title of Service Manager/Purchasing Director and is responsible for supervising our Electrical Service Department, as well as purchasing required materials for our day to day operations. His thorough knowledge of the electrical industry and his attention to detail has assisted in Hargrave Electric’s level of success we uphold today."] },
    ] },
    { name: "Brandon Gonzalez", role: "Project Manager", img: "/images/team-BrandonG1_2.jpg", bioName: "Brandon Gonzalez", sections: [
      { text: ["My experience has been in Electrical Service, Construction & Maintenance. I have work experience at all levels of the Commercial & Industrial Electrical Industry, including; but not limited to Apprentice, Journeyman,  Foreman,  Project Manager, Budgeting, and  Purchasing"] },
      { label: "CERTIFICATION", text: ["Electrician – City of Houston, State of Texas & surrounding Cities throughout the State of Texas"] },
    ] },
    { name: "Matt Snow", role: "Controller", img: "/images/team-Matt3_1.JPG", bioName: "Matt Snow", sections: [
      { label: "Education:", text: ["Bachelor of Accounting-Texas State University"] },
      { label: "Experience:", text: ["Prior to joining Hargrave Electric Co. Inc., Matt was the Accounting Manager at Watson Grinding and Watson Valve Services located in Houston, Tx. He was there for 8 years where he led all day to day accounting and assisted in providing financial statements to the officers for both companies.  Matt hopes to bring his experience to Hargrave Electric by providing meaningful insight to the daily accounting and the financial well being of the company to continue Hargrave Electric's growth."] },
    ] },
    { name: "Jennifer A.", role: "Receptionist / Administrative Assistant", img: "/images/team-jennifer1.jpg" },
  ],
};

export const portfolio = {
  title: "Seeing is Believing!",
  intro: "Here's a few examples of Hargrave Electric's projects and quality workmanship.",
  groups: [
    { heading: "Current Projects", items: [
      { name: "Astoria Condominium", img: "/images/p-p4090066.jpg" },
      { name: "Belfiore Hi-Rise Condominium", img: "/images/p-p4090063.jpg" },
      { name: "City Center 5 Office Bldg.", img: "/images/p-p1282342.jpg" },
    ] },
    { heading: "Recent Projects", items: [
      { name: "Top Golf", img: "/images/p-p9211584.jpg" },
      { name: "Newpark Blending and Distribution Facility", img: "/images/p-pb262480.jpg" },
      { name: "Mercedes Benz Greenspoint", img: "/images/p-p2140667.jpg" },
      { name: "Newpark Drilling Fluids Corporate Office and Laboratory", img: "/images/p-p1282338.jpg" },
      { name: "Champion Toyota Dealership", img: "/images/p-dsc01698.jpg" },
      { name: "Vintage Park", img: "/images/p-dsc03382.jpg" },
      { name: "Superior Energy", img: "/images/p-img_1005_cu_sw_em.jpg" },
      { name: "Chasewood Crossing", img: "/images/p-cimg1475.jpg" },
    ] },
    { heading: "Past Projects", items: [
      { name: "Champions Forest", img: "/images/p-champions-forest.jpg" },
      { name: "Chasewood Bank Building", img: "/images/p-chasewood-bank.jpg" },
      { name: "La Griglia", img: "/images/p-la-griglia-restaurant.jpg" },
      { name: "Granduca Hotel", img: "/images/p-dsc02633.jpg" },
      { name: "K-Solv Chemicals", img: "/images/p-img_3995.jpg" },
      { name: "Diamond Beach Condo", img: "/images/p-dsc03870.jpg" },
      { name: "Riva at the Park Condominium", img: "/images/p-p4250212.jpg" },
      { name: "Arabella Condominium", img: "/images/p-pc220154.jpg" },
      { name: "The Marlowe Condominium", img: "/images/p-pc220156.jpg" },
    ] },
  ],
};
