export const siteConfig = {
  name: "IndiGTM",
  tagline: "India Market Entry & Sales Execution",
  description:
    "IndiGTM helps international B2B companies enter and grow in India by identifying the right market, buyers, partners, channels, and sales opportunities — with strategy and on-the-ground execution.",
  ctaLabel: "Talk to Our Team",
  ctaHref: "/contact",
};

export const contactInfo = {
  email: "hello@motm.tech",
  phones: ["+91 8885831688"],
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
  { label: "India Market Entry", href: "/services/market-entry-strategy" },
  { label: "India Market Research", href: "/services/market-research" },
  { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
  { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
  { label: "India Distributor & Partner Search", href: "/services/distributor-development" },
  { label: "India Sales Representation", href: "/services/india-sales-representation" },
  { label: "Entity Setup & Incorporation", href: "/services/entity-setup" },
  { label: "Sales Models", href: "/services/sales-models" },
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
    slug: "b2b",
    name: "B2B",
    note: "B2B buying can involve multiple decision-makers, longer procurement cycles, detailed commercial negotiations, and a strong need for local trust and support.",
  },
  {
    slug: "engineering",
    name: "Engineering",
    note: "India's infrastructure development, energy investment, industrial projects and manufacturing expansion are creating opportunities for engineering companies with specialized capabilities.",
  },
  {
    slug: "industrial",
    name: "Industrial",
    note: "India's industrial base spans process industries, heavy engineering, energy, infrastructure, equipment, components, systems and technical services.",
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    note: "India's manufacturing sector is expanding across automotive, engineering, electronics and industrial goods, creating opportunities for foreign equipment, components and technical solutions.",
  },
];

export const featuredIndustries = industries;

export type Region = {
  slug: string;
  name: string;
  note: string;
  countries: string[];
};

export const regions: Region[] = [
  {
    slug: "north-america",
    name: "North America",
    note: "The United States and Canada bring strong credibility to India across manufacturing, engineering, industrial equipment, and specialized B2B categories. But a strong home-market reputation does not automatically create India revenue.",
    countries: ["USA", "Canada"],
  },
  {
    slug: "europe",
    name: "Europe",
    note: "Europe's industrial and engineering ties with India give many European companies a strong starting point. But credibility opens doors; it does not close deals.",
    countries: ["Germany", "UK", "France", "Italy", "and other European markets"],
  },
  {
    slug: "asia-pacific",
    name: "Asia Pacific",
    note: "India is a natural expansion market for many companies from Japan, South Korea, Australia, and Singapore. Geographic proximity does not remove the need for an India-specific commercial strategy.",
    countries: ["Japan", "South Korea", "Australia", "Singapore", "and other APAC markets"],
  },
  {
    slug: "middle-east",
    name: "Middle East",
    note: "Middle East → India expansion is not one single market-entry story. UAE and Saudi Arabian companies and investors are active across manufacturing, energy, engineering and automotive.",
    countries: ["UAE", "Saudi Arabia", "and other Middle Eastern markets"],
  },
];

export const featuredRegions = regions;

export const footerColumns = {
  services: [
    { label: "India Market Entry", href: "/services/market-entry-strategy" },
    { label: "India Market Research", href: "/services/market-research" },
    { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
    { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
    { label: "India Distributor & Partner Search", href: "/services/distributor-development" },
    { label: "India Sales Representation", href: "/services/india-sales-representation" },
  ],
  explore: [
    { label: "Industries", href: "/industries" },
    { label: "Regions", href: "/regions" },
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
