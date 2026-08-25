export const siteConfig = {
  name: "IndiGTM",
  tagline: "India market entry through the right distributor network.",
  description:
    "IndiGTM helps foreign brands enter and scale in India through the distributor and channel route — market entry strategy, sales models, and vetted distributor development.",
  ctaLabel: "Talk to Our Team",
  ctaHref: "/contact",
};

export const contactInfo = {
  email: "hello@motm.tech",
  phones: ["+91 99091 79802", "+91 77981 11017"],
  address:
    "Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat No.-1337/1, Pune-Nagar Road, Wagholi, Pune – 412207",
};

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "X", href: "https://www.x.com" },
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
];

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Market Entry Strategy", href: "/services/market-entry-strategy" },
  { label: "Entity Setup & Incorporation", href: "/services/entity-setup" },
  { label: "Sales Models", href: "/services/sales-models" },
  { label: "Distributor Development", href: "/services/distributor-development" },
  { label: "Market Research & Demand Validation", href: "/services/market-research" },
];

export const secondaryNavLinks: NavLink[] = [
  { label: "Resources", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type Industry = {
  slug: string;
  name: string;
  note: string;
};

export const industries: Industry[] = [
  {
    slug: "automotive-auto-components",
    name: "Automotive & Auto Components",
    note: "Vendor qualification and localization expectations shape the entry timeline as much as demand does.",
  },
  {
    slug: "industrial-equipment",
    name: "Industrial Engineering & Machinery",
    note: "Long sales cycles and after-sale service expectations decide who earns repeat business.",
  },
  {
    slug: "fmcg",
    name: "Industrial Automation, Robotics & Electronics",
    note: "Pilot projects and systems-integrator relationships decide who gets the scaled rollout.",
  },
  {
    slug: "healthcare-medical-devices",
    name: "Electrical, Power & Renewable Energy",
    note: "Certification and tender eligibility decide who gets to compete for institutional buyers.",
  },
  {
    slug: "building-materials",
    name: "Metal, Plastic, Chemical & Material Manufacturing",
    note: "Buyers qualify materials, not companies — sample testing and trial batches come before volume orders.",
  },
  {
    slug: "specialty-chemicals",
    name: "Industrial Equipment, Process & Infrastructure",
    note: "Project-linked buying means EPC contractors and local track record decide who gets in.",
  },
];

export const featuredIndustries = industries;

export const footerColumns = {
  services: [
    { label: "Market Entry Strategy", href: "/services/market-entry-strategy" },
    { label: "Entity Setup & Incorporation", href: "/services/entity-setup" },
    { label: "Sales Models", href: "/services/sales-models" },
    { label: "Distributor Development", href: "/services/distributor-development" },
    { label: "Market Research & Demand Validation", href: "/services/market-research" },
  ],
  explore: [
    { label: "Industries", href: "/industries" },
    { label: "Resources", href: "/resources" },
    { label: "Blog", href: "/blog" },
    { label: "About Us", href: "/about" },
  ],
  getStarted: [
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

export const industryOptions = industries.map((i) => i.name);

export const lookingToDoOptions = [
  "Explore market entry",
  "Evaluate sales models",
  "Build a distributor network",
  "Not sure yet",
];
