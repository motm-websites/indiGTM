export type ResourceFormat = "PDF Checklist" | "PDF Guide" | "Editable Template";

export type Resource = {
  slug: string;
  title: string;
  format: ResourceFormat;
  description: string;
  valueStatement: string;
};

export const resourcesHubMeta = {
  title: "Free India Market Entry Guides & Checklists | IndiGTM Resources",
  description:
    "Downloadable checklists, comparison guides, and templates for foreign companies planning India market entry — evergreen tools, not timely commentary.",
};

export const resourcesHero = {
  eyebrow: "Resources",
  h1: "Practical Tools for Earlier-Stage India Research",
  intro:
    "These are evergreen, practical tools built for foreign teams still researching India — before you're ready for a consultation. Use them to pressure-test your thinking on regions, sales models, and distributor vetting. (For timely commentary and regulatory updates, see the Blog.)",
};

export const resources: Resource[] = [
  {
    slug: "india-market-entry-readiness-checklist",
    title: "India Market Entry Readiness Checklist",
    format: "PDF Checklist",
    description:
      "A self-assessment to run before you commit to an entry plan: demand clarity, regulatory exposure, regional priorities, and distributor-readiness.",
    valueStatement: "Enter your email and we'll send the checklist straight to your inbox — no sales call attached.",
  },
  {
    slug: "which-india-entity-structure-fits-your-launch",
    title: "Which India Entity Structure Fits Your Launch?",
    format: "PDF Guide",
    description:
      "A plain-language primer on the common India entity routes — liaison office, subsidiary, and distributor-only — and the trade-offs behind each.",
    valueStatement: "Enter your email and we'll send the guide straight to your inbox — no sales call attached.",
  },
  {
    slug: "distributor-vs-direct-vs-hybrid-comparison-guide",
    title: "Distributor vs. Direct vs. Hybrid: A Comparison Guide",
    format: "PDF Guide",
    description:
      "Side-by-side trade-offs for the three most common India sales models — control, cost, speed to revenue, and margin impact.",
    valueStatement: "Enter your email and we'll send the guide straight to your inbox — no sales call attached.",
  },
  {
    slug: "distributor-vetting-template",
    title: "Distributor Vetting Template",
    format: "Editable Template",
    description:
      "The credibility checks worth running before signing any India distributor agreement — financial standing, product-line conflicts, warehousing/logistics, and references.",
    valueStatement: "Enter your email and we'll send the template straight to your inbox — no sales call attached.",
  },
  {
    slug: "regional-india-market-snapshot",
    title: "Regional India Market Snapshot",
    format: "PDF Guide",
    description:
      "A plain-language primer on how India's states differ for go-to-market planning — why one distributor is usually one region of one.",
    valueStatement: "Enter your email and we'll send the snapshot straight to your inbox — no sales call attached.",
  },
];

// Owner note: attach the real PDF/template files and point each download at them once supplied.
// Confirm where captured emails should be delivered (CRM, inbox, or ESP) before going live.
