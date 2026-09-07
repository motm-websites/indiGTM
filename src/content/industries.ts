export type IndustryFaq = {
  q: string;
  a: string;
};

export type IndustryBlockItem = {
  title: string;
  description?: string;
};

export type IndustryBlock =
  | { type: "prose"; heading: string; body: string[] }
  | { type: "bullets"; heading: string; intro?: string; items: IndustryBlockItem[] };

export type IndustryPageContent = {
  slug: string;
  meta: { title: string; description: string };
  h1: string;
  gradientWords: string[];
  intro: string[];
  ctaLabel: string;
  /** Hero image shown beside the intro on the industry subpage. Drop the file at the given path. */
  heroImage?: { src: string; alt: string };
  proof?: { title: string; description: string };
  blocks: IndustryBlock[];
  faqIntro?: string;
  faqs: IndustryFaq[];
  related: { label: string; href: string }[];
  closingNote: string;
  finalCta: { heading: string; supporting: string; label: string };
};

export const hubMeta = {
  title: "Industries We Serve — India Market Entry by Category | IndiGTM",
  description:
    "Category-specific India market entry guidance for B2B, engineering, industrial, and manufacturing companies — buyer behavior, competition, route to market, and how IndiGTM helps.",
};

export const hubIntro =
  "No two categories enter India the same way. Buyer behavior, competitive dynamics, and route to market vary enough by industry that generic market entry advice tends to miss what matters most for your specific business. Below are the categories we work in most — each page covers the opportunity, buyer behavior, competition, and route-to-market decisions specific to that industry.";

const CTA_LABEL = "Build My India GTM";

export const industryPages: Record<string, IndustryPageContent> = {
  b2b: {
    slug: "b2b",
    heroImage: {
      src: "/images/heroes/industries/b2b.jpg",
      alt: "International B2B enterprise buyer meeting and procurement discussion in India — IndiGTM",
    },
    meta: {
      title: "B2B Market Entry in India | IndiGTM",
      description:
        "Enter India's B2B market with a clearer path to enterprise and SME customers. IndiGTM helps global B2B companies understand buyers, procurement, competition, channels, and sales opportunities in India.",
    },
    h1: "India Market Entry for B2B Companies",
    gradientWords: ["B2B", "Companies"],
    intro: [
      "India offers a large and diverse B2B customer base across manufacturing, technology, infrastructure, and services. But entering the market successfully requires more than taking an existing sales strategy and applying it to India.",
      "B2B buying can involve multiple decision-makers, longer procurement cycles, detailed commercial negotiations, and a strong need for local trust and support. IndiGTM helps international B2B companies understand where the opportunity is, identify the buyers worth pursuing, choose the right route to market, and build a practical path to customers and revenue.",
    ],
    ctaLabel: CTA_LABEL,
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    blocks: [
      {
        type: "prose",
        heading: "India's B2B Market Creates Opportunities for Global Companies",
        body: [
          "India's B2B economy spans large enterprises, mid-market manufacturers, and a growing base of SMEs that are increasing their spending on software, industrial inputs, professional services, and capital equipment.",
          "The strongest opportunities are typically found where buyers face a capability, compliance, performance, or cost-efficiency gap that existing suppliers do not fully solve. Foreign B2B companies can be well positioned when they bring meaningful specialization, technology, technical expertise, or service quality.",
          "Government procurement, including the Government e-Marketplace (GeM), can also create opportunities for suppliers that meet the relevant vendor and compliance requirements.",
          "User takeaway: India is not simply a large market. The opportunity is strongest when your offer solves a clear problem for a defined buyer segment.",
        ],
      },
      {
        type: "prose",
        heading: "How B2B Buyers in India Evaluate Suppliers",
        body: [
          "B2B purchasing in India can involve several stakeholders, including end users, technical evaluators, procurement, finance, and senior decision-makers. The buying process can therefore be longer and more relationship-driven than a straightforward transactional sale.",
          "Price negotiation is common, but buyers may also evaluate total cost of ownership, supplier reliability, technical capability, after-sales support, and confidence that the vendor can support them locally.",
          "For international suppliers, this means a strong product alone may not be enough. Buyers need confidence in the company, the commercial model, implementation capability, and ongoing support.",
        ],
      },
      {
        type: "bullets",
        heading: "What This Means for Your India GTM",
        items: [
          { title: "Map the full buying committee rather than targeting one contact." },
          { title: "Build a clear value case beyond upfront price." },
          { title: "Address technical, commercial, procurement, and support concerns." },
          { title: "Provide credible local access and follow-up." },
          { title: "Plan for a sales process that may require multiple meetings and approvals." },
        ],
      },
      {
        type: "prose",
        heading: "How Global B2B Companies Can Compete in India",
        body: [
          "International B2B entrants may compete with established Indian suppliers, global companies already operating in India, and lower-cost alternatives. Competing on price alone can be difficult when local vendors already have established relationships and cost structures.",
          "A stronger strategy is to identify the areas where your company creates differentiated value — such as specialized capability, technical performance, service quality, compliance credentials, reliability, or technology — and build the India proposition around those advantages.",
        ],
      },
      {
        type: "prose",
        heading: "The Key Question",
        body: [
          "Do not ask only, “Who are our competitors?” Ask, “Why would an Indian buyer change from the supplier or solution they already use?”",
        ],
      },
      {
        type: "prose",
        heading: "Choose the Right India B2B Route to Market",
        body: [
          "There is no single route to market for every B2B company. The appropriate mix depends on deal size, product complexity, customer type, geographic reach, procurement requirements, and the level of local support required.",
          "The objective is not to choose the most familiar route. It is to choose the route that gives your business the best balance of reach, control, cost, and customer access.",
        ],
      },
      {
        type: "bullets",
        heading: "Common Approaches",
        items: [
          {
            title: "Direct enterprise sales",
            description: "Suited to strategic accounts where deal value and relationship depth justify direct coverage.",
          },
          {
            title: "Channel partners or resellers",
            description: "Useful for broader mid-market reach and markets where local relationships and coverage matter.",
          },
          {
            title: "Digital B2B marketplaces",
            description:
              "Platforms such as IndiaMART and TradeIndia can support relevant categories, while GeM can be important for eligible government procurement opportunities.",
          },
          {
            title: "Hybrid models",
            description: "Combine direct enterprise coverage with partners or other channels for different customer segments.",
          },
        ],
      },
      {
        type: "prose",
        heading: "From India B2B Market Understanding to Customer Acquisition",
        body: [
          "IndiGTM connects the major decisions and activities required to build an India B2B presence.",
          "This creates a connected path from market understanding to market access and sales execution.",
        ],
      },
      {
        type: "bullets",
        heading: "How IndiGTM Helps",
        items: [
          { title: "Market Research", description: "Size the opportunity and identify realistic buyer segments." },
          {
            title: "India GTM Strategy",
            description: "Adapt ICP, positioning, channels, pricing, and sales priorities to the market.",
          },
          {
            title: "Distributor & Partner Search",
            description: "Identify and qualify partners with relevant customer and territory reach.",
          },
          {
            title: "Customer Acquisition",
            description: "Target enterprises and SMEs that fit your ICP and build qualified conversations.",
          },
          {
            title: "Sales Representation",
            description: "Provide local commercial presence and support where a full India team is not yet justified.",
          },
        ],
      },
      {
        type: "bullets",
        heading: "Five Priorities for Entering the Market",
        items: [
          { title: "Start with a defined customer segment rather than the entire Indian B2B market." },
          { title: "Understand the full buying committee and procurement process." },
          { title: "Build differentiation around measurable buyer value, not price alone." },
          { title: "Choose a route to market that matches your sales cycle and customer type." },
          { title: "Connect strategy to local execution so target accounts and opportunities are actively developed." },
        ],
      },
      {
        type: "prose",
        heading: "For Global B2B Companies That Want to Build Business in India",
        body: [
          "This page is most relevant to international B2B companies evaluating India or trying to improve an existing India sales motion, particularly businesses selling into enterprise, mid-market, industrial, technology, infrastructure, and professional-service environments.",
        ],
      },
      {
        type: "bullets",
        heading: "You May Be a Good Fit If You Are Asking",
        items: [
          { title: "Which Indian B2B segments should we target first?" },
          { title: "Who are the decision-makers for our product?" },
          { title: "Should we sell directly or use channel partners?" },
          { title: "How do we compete with established Indian suppliers?" },
          { title: "How do we build trust without immediately creating a large local team?" },
          { title: "How do we turn our India strategy into qualified opportunities?" },
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a typical B2B sales cycle take in India?",
        a: "For mid-to-large B2B deals, the source content indicates that 3–6 months is common, driven by multi-stakeholder evaluation, budget approval, and negotiation. Smaller SME deals can close faster. Actual timing depends on industry, deal size, procurement structure, and customer readiness.",
      },
      {
        q: "Do I need a local partner to sell B2B products or services in India?",
        a: "A local partner or reseller can provide valuable trust and account access, particularly outside major metro accounts. However, the right model depends on your product, target customers, sales complexity, and desired level of control. Direct and hybrid models may be appropriate in some segments.",
      },
      {
        q: "Is government procurement through GeM worth pursuing?",
        a: "It can be relevant for standardized products and services that fit government demand. Suppliers must meet the applicable vendor-registration and compliance requirements before participating.",
      },
      {
        q: "Should we sell directly or through a distributor?",
        a: "It depends on deal size, customer type, product complexity, geographic coverage, and the level of local support required. IndiGTM can assess the options and recommend a route-to-market model around your commercial objectives.",
      },
      {
        q: "How do Indian B2B buyers evaluate foreign suppliers?",
        a: "In addition to product and technical specifications, buyers may consider total cost of ownership, reliability, after-sales support, commercial terms, and confidence in the supplier's ability to provide local support.",
      },
      {
        q: "How can a foreign B2B company compete with Indian suppliers?",
        a: "Competing on price alone may be difficult. A stronger approach is to identify differentiated value such as specialization, technical performance, service quality, compliance, reliability, or technology and build the India proposition around it.",
      },
      {
        q: "Can IndiGTM help us find B2B customers in India?",
        a: "Yes. Customer acquisition is one of the connected capabilities described on this page, alongside market research, GTM strategy, partner search, and sales representation.",
      },
    ],
    related: [
      { label: "India Market Entry", href: "/services/market-entry-strategy" },
      { label: "India Market Research", href: "/services/market-research" },
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
      { label: "India Distributor & Partner Search", href: "/services/distributor-development" },
      { label: "India Sales Representation", href: "/services/india-sales-representation" },
    ],
    closingNote:
      "After reading this page, a global B2B executive should understand that India is a large but complex opportunity where customer selection, procurement behavior, trust, differentiation, and route to market matter as much as the product itself. The intended takeaway is: “IndiGTM understands how B2B buying works in India and can help us identify the right market, buyers, route to market, partners, and local execution path.”",
    finalCta: {
      heading: "Build a B2B Go-to-Market Plan That Matches How India Actually Buys",
      supporting:
        "Understand your target market. Identify the right buyers. Choose the right route to market. Build local trust. Turn the strategy into qualified opportunities. IndiGTM helps global B2B companies move from India market uncertainty to a practical plan for customer acquisition and growth.",
      label: CTA_LABEL,
    },
  },

  engineering: {
    slug: "engineering",
    heroImage: {
      src: "/images/heroes/industries/engineering.jpg",
      alt: "Engineering team reviewing technical project plans for an India infrastructure project — IndiGTM",
    },
    meta: {
      title: "Engineering Market Entry in India | IndiGTM",
      description:
        "Enter India's engineering market with a clearer view of demand, buyers, competition, regulatory considerations and the right route to market for engineering firms and technical service providers.",
    },
    h1: "India Market Entry for Engineering Companies",
    gradientWords: ["Engineering", "Companies"],
    intro: [
      "India's infrastructure development, energy investment, industrial projects and manufacturing expansion are creating opportunities for engineering companies with specialized capabilities. For foreign firms, the opportunity can span EPC support, specialized engineering, design, testing, technical consulting, and project-based work.",
      "The challenge is knowing which project types and client segments are genuinely open to an international supplier — and how much local execution capability is required. IndiGTM helps engineering companies assess demand, understand buyers, choose an entry model, identify qualified local partners, and build a practical path to projects.",
    ],
    ctaLabel: "Build My India Engineering GTM",
    blocks: [
      {
        type: "prose",
        heading: "Where Engineering Companies Can Find Opportunity in India",
        body: [
          "The source identifies infrastructure, energy including renewables, industrial plant construction and manufacturing capacity expansion as major sources of engineering demand. For foreign firms, the strongest openings are described as specialized, higher-complexity work — including structural, process and precision engineering — rather than commoditized work where local price competition is intense.",
          "The practical question is not simply whether engineering demand exists. It is whether your discipline, credentials and delivery model solve a capability gap for a buyer that is willing and able to work with a foreign firm.",
        ],
      },
      {
        type: "prose",
        heading: "How Engineering Buyers Evaluate Foreign Suppliers",
        body: [
          "Engineering clients such as EPC contractors, industrial developers and government agencies place significant weight on technical credentials and previous project track record. Tendering and RFP processes can involve technical, financial and legal evaluation, while local execution capability and familiarity with applicable standards can influence whether a foreign firm is shortlisted.",
        ],
      },
      {
        type: "bullets",
        heading: "What This Means for Your Approach",
        items: [
          { title: "Lead with relevant project credentials and technical capability." },
          { title: "Show how projects will be delivered locally." },
          { title: "Understand tender, RFP and qualification requirements early." },
          { title: "Address regulatory, safety and standards questions before they become barriers." },
        ],
      },
      {
        type: "prose",
        heading: "Competitive Landscape",
        body: [
          "Foreign engineering firms may compete with domestic engineering companies and EPC contractors on cost and local familiarity, while established international firms with India offices compete on technical reputation and project track record. New entrants need a credible answer to the question: who will deliver the work locally and how will Indian standards and project requirements be handled?",
        ],
      },
      {
        type: "prose",
        heading: "Regulations, Standards & Market Entry Considerations",
        body: [
          "Engineering work connected to construction, industrial plants and infrastructure can involve Indian technical codes, safety standards, licensing or professional registration. Government- or infrastructure-funded projects may also include local-content or joint-venture considerations. These requirements should be assessed early because they can influence the appropriate entry structure.",
        ],
      },
      {
        type: "prose",
        heading: "Choose the Right Route to Market for Engineering Projects",
        body: [
          "The source identifies three main approaches: partnership or joint venture with a local engineering/EPC firm, direct bidding for larger projects, and technical licensing for specialized intellectual property. The right model depends on project scale, regulatory requirements and the local execution capability needed.",
        ],
      },
      {
        type: "bullets",
        heading: "Route to Market Options",
        items: [
          { title: "Local engineering or EPC partnership", description: "Useful where delivery capability and project eligibility matter." },
          { title: "Direct project bidding", description: "Relevant for larger contracts where the foreign firm can meet requirements." },
        ],
      },
      {
        type: "prose",
        heading: "How IndiGTM Helps",
        body: [
          "IndiGTM connects market research, GTM planning, partner identification and customer acquisition around the way engineering projects are actually won. We assess demand in your engineering discipline, build a GTM approach around tender and project-bidding processes, identify potential joint-venture or EPC partners, and target developers and contractors that may be sourcing relevant expertise.",
        ],
      },
      {
        type: "bullets",
        heading: "What You Should Have Before Entering",
        items: [
          { title: "A defined priority segment rather than an assumption that the whole Indian market is your target." },
          { title: "A clear view of the buyer and buying process." },
          { title: "A competitive reason for customers to choose you." },
          { title: "A realistic route-to-market model." },
          { title: "A local delivery, support, partner or service plan appropriate to the category." },
          { title: "A measurable first-stage customer or project acquisition plan." },
        ],
      },
    ],
    faqs: [
      {
        q: "What type of engineering work has the strongest opportunity in India?",
        a: "The source identifies specialized, high-complexity engineering — including structural, process and precision work — as having stronger potential for foreign expertise than commoditized design or construction work.",
      },
      {
        q: "Do foreign engineering firms need a local partner?",
        a: "The source states that a local partner or joint venture is often important for large infrastructure and industrial projects, particularly where tender eligibility and on-ground delivery require local capability. The exact requirement should be checked for the specific project and procurement process.",
      },
      {
        q: "Are there licensing requirements?",
        a: "Depending on the discipline and project type, local registration, technical certification or professional licensing may apply. This should be assessed early in the entry process.",
      },
    ],
    related: [
      { label: "India Market Entry", href: "/services/market-entry-strategy" },
      { label: "India Market Research", href: "/services/market-research" },
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "India Distributor & Partner Search", href: "/services/distributor-development" },
      { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
    ],
    closingNote:
      "A visitor should finish this page knowing what makes India commercially different for engineering, what could prevent them from winning, which route to market may fit, and how IndiGTM can connect market understanding to actual customer or partner development.",
    finalCta: {
      heading: "Enter India With an Engineering Strategy Built Around How Projects Get Won",
      supporting:
        "Understand the opportunity, qualify the right project and customer segments, choose the right local model, and build a credible path to engineering opportunities.",
      label: "Build My India GTM",
    },
  },

  industrial: {
    slug: "industrial",
    heroImage: {
      src: "/images/heroes/industries/industrial.jpg",
      alt: "Industrial plant equipment and process machinery used by Indian industrial buyers — IndiGTM",
    },
    meta: {
      title: "Industrial Market Entry in India | IndiGTM",
      description:
        "Enter India's industrial market with a practical strategy built around buyer needs, local support, distribution, competition and the right route to market.",
    },
    h1: "India Market Entry for Industrial Companies",
    gradientWords: ["Industrial", "Companies"],
    intro: [
      "India's industrial base spans process industries, heavy engineering, energy, infrastructure, equipment, components, systems and technical services. The opportunity for foreign companies is real, but product quality alone does not guarantee adoption.",
      "Industrial buyers also care about availability, lead times, technical support, service responsiveness and local trust. IndiGTM helps industrial companies identify the right market segments, choose the right route to market, find capable partners, and build customer demand.",
    ],
    ctaLabel: "Build My India Industrial GTM",
    blocks: [
      {
        type: "prose",
        heading: "Where the Industrial Opportunity Is",
        body: [
          "The source highlights process manufacturing, energy, infrastructure and heavy industry as areas sustaining demand for industrial equipment, components, systems and services. Stronger openings occur where buyers face a quality, consistency or technical-specification gap that domestic suppliers have not fully closed.",
          "Categories connected directly to plant uptime — including MRO supplies, automation systems and technical support — can be especially relevant because buyers place a high value on reliable availability and support.",
        ],
      },
      {
        type: "prose",
        heading: "What Indian Industrial Buyers Care About",
        body: [
          "Plant managers, procurement teams and technical staff evaluate specification and consistency, but availability, lead time and support responsiveness can be decisive when downtime is expensive.",
        ],
      },
      {
        type: "bullets",
        heading: "What This Means for Your Approach",
        items: [
          { title: "Demonstrate reliable availability and realistic lead times." },
          { title: "Show the service and technical support model." },
          { title: "Make total operating impact clear, not just product specifications." },
          { title: "Build confidence that support will continue after the sale." },
        ],
      },
      {
        type: "prose",
        heading: "Competitive Landscape",
        body: [
          "Domestic industrial suppliers can compete aggressively on price and delivery speed, while established international companies with local stocking and service operations can combine technical quality with local availability. New entrants therefore need a credible local support proposition rather than relying on remote export alone.",
        ],
      },
      {
        type: "prose",
        heading: "Regulations, Standards & Market Entry Considerations",
        body: [
          "The source material emphasizes commercial and operational requirements rather than specific regulatory categories. Your product's certification, import, service, stocking and support requirements should be assessed during market research before selecting the entry model.",
        ],
      },
      {
        type: "prose",
        heading: "Distribution, Local Stock and Support Matter",
        body: [
          "The source positions distributor or partner models as common for industrial companies because buyers may need local stock, service and fast support. Partner selection should therefore evaluate more than sales reach.",
        ],
      },
      {
        type: "bullets",
        heading: "What Partner Selection Should Evaluate",
        items: [
          { title: "Warehousing and local stock capability." },
          { title: "Technical service and support capability." },
          { title: "Logistics and replenishment capability." },
          { title: "Customer and territory coverage." },
          { title: "Ability to represent the product consistently." },
        ],
      },
      {
        type: "prose",
        heading: "How IndiGTM Helps",
        body: [
          "IndiGTM combines industrial market research, GTM strategy, distributor and partner search, and customer acquisition. The focus is on finding buyers and partners that can support the practical requirements of the category — including stocking, service, logistics and technical support where relevant.",
        ],
      },
      {
        type: "bullets",
        heading: "What You Should Have Before Entering",
        items: [
          { title: "A defined priority segment rather than an assumption that the whole Indian market is your target." },
          { title: "A clear view of the buyer and buying process." },
          { title: "A competitive reason for customers to choose you." },
          { title: "A realistic route-to-market model." },
          { title: "A local delivery, support, partner or service plan appropriate to the category." },
          { title: "A measurable first-stage customer or project acquisition plan." },
        ],
      },
    ],
    faqs: [
      {
        q: "How important are local stock and support?",
        a: "For plant-critical needs, the source indicates that reliable local stock or support can outweigh a lower price with longer import lead times.",
      },
      {
        q: "Which industrial categories offer stronger opportunities?",
        a: "The source highlights equipment, components, automation systems and technical services where domestic suppliers cannot yet fully match quality or technical specification.",
      },
      {
        q: "Can an industrial company enter without a local distributor?",
        a: "The source indicates that direct entry can be possible for large, planned procurement, but local partners are often important where stocking, service and fast replenishment are critical.",
      },
    ],
    related: [
      { label: "India Market Entry", href: "/services/market-entry-strategy" },
      { label: "India Market Research", href: "/services/market-research" },
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "India Distributor & Partner Search", href: "/services/distributor-development" },
      { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
    ],
    closingNote:
      "A visitor should finish this page knowing what makes India commercially different for industrial buyers, what could prevent them from winning, which route to market may fit, and how IndiGTM can connect market understanding to actual customer or partner development.",
    finalCta: {
      heading: "Build an India Industrial GTM Plan Around Availability, Support and Buyer Trust",
      supporting:
        "Identify the right industrial buyers and partners and build a route to market that solves the practical requirements of local customers.",
      label: "Build My India GTM",
    },
  },

  manufacturing: {
    slug: "manufacturing",
    heroImage: {
      src: "/images/heroes/industries/manufacturing.jpg",
      alt: "Modern manufacturing production line in an Indian automotive or industrial goods factory — IndiGTM",
    },
    meta: {
      title: "Manufacturing Market Entry in India | IndiGTM",
      description:
        "Enter and grow in India's manufacturing market with a practical view of opportunity, buyer behavior, competition, regulations, channels and customer acquisition.",
    },
    h1: "India Market Entry for Manufacturing Companies",
    gradientWords: ["Manufacturing", "Companies"],
    intro: [
      "India's manufacturing sector is expanding across automotive, engineering, electronics and industrial goods, creating opportunities for foreign equipment, components and technical solutions. At the same time, established domestic suppliers, international companies already operating locally, and price-focused competitors make customer selection and positioning critical.",
      "IndiGTM helps manufacturers understand where their capabilities fit, how Indian buyers evaluate suppliers, which route to market makes commercial sense, and how to move from market research to qualified customer opportunities.",
    ],
    ctaLabel: "Build My India Manufacturing GTM",
    blocks: [
      {
        type: "prose",
        heading: "Where Manufacturing Opportunities Are Strongest",
        body: [
          "The source highlights capacity expansion, automation and quality upgrades as drivers of demand for foreign equipment, components and technical expertise. The strongest opportunity is where your product provides a meaningful capability gap rather than competing only on price against established domestic manufacturers.",
        ],
      },
      {
        type: "prose",
        heading: "How Indian Manufacturing Buyers Make Decisions",
        body: [
          "Manufacturing buyers can be technically rigorous and price-conscious without being driven by price alone. Total cost of ownership, reliability, after-sales support and local service availability matter, especially for capital equipment. Technical teams, procurement and finance may all participate, making larger purchases a multi-stage process.",
        ],
      },
      {
        type: "bullets",
        heading: "What This Means for Your Approach",
        items: [
          { title: "Build the value case around total cost of ownership." },
          { title: "Prepare technical and commercial stakeholders separately." },
          { title: "Show credible after-sales and local support." },
          { title: "Plan for a multi-month decision process on significant capital purchases." },
        ],
      },
      {
        type: "prose",
        heading: "Competitive Landscape",
        body: [
          "Manufacturers entering India can face three recurring competitive forces: established domestic manufacturers, international suppliers with existing India operations, and lower-priced competitors. Global brand reputation can help, but it does not remove the need to explain why a buyer should switch from an established supplier.",
        ],
      },
      {
        type: "prose",
        heading: "Regulations, Standards & Market Entry Considerations",
        body: [
          "Import duties, product certification requirements — including BIS certification for many categories — and manufacturing-localization incentives can affect the economics of selling imported products. For some categories, local assembly or partnership may become more attractive than pure import. The appropriate model should be assessed for the specific product category.",
        ],
      },
      {
        type: "prose",
        heading: "Select the Right Manufacturing Route to Market",
        body: [
          "The source identifies direct enterprise sales for large capital equipment, technical distributors for mid-market components and machinery, and licensing or local assembly where import economics do not work. Product complexity, deal size, duties and price sensitivity should guide the decision.",
        ],
      },
      {
        type: "prose",
        heading: "How IndiGTM Helps",
        body: [
          "IndiGTM combines manufacturing-sector research, India-specific GTM strategy, technically capable distributor search, and customer acquisition. The objective is to identify the manufacturers most likely to need your product and build a route to those accounts that fits your economics and level of local support.",
        ],
      },
      {
        type: "bullets",
        heading: "What You Should Have Before Entering",
        items: [
          { title: "A defined priority segment rather than an assumption that the whole Indian market is your target." },
          { title: "A clear view of the buyer and buying process." },
          { title: "A competitive reason for customers to choose you." },
          { title: "A realistic route-to-market model." },
          { title: "A local delivery, support, partner or service plan appropriate to the category." },
          { title: "A measurable first-stage customer or project acquisition plan." },
        ],
      },
    ],
    faqs: [
      {
        q: "Is India's manufacturing sector still growing for foreign suppliers?",
        a: "The source describes continuing capacity expansion and quality-upgrade investment across manufacturing sub-sectors, while noting that growth and openness to foreign suppliers vary by category.",
      },
      {
        q: "Do I need local manufacturing or assembly?",
        a: "Not necessarily. The source indicates that the decision depends on import duties and category-specific price sensitivity. This should be assessed before choosing the entry model.",
      },
      {
        q: "How long is a typical capital-equipment sales cycle?",
        a: "The source indicates that 4–9 months is common for significant capital equipment, driven by technical evaluation and budget approval.",
      },
    ],
    related: [
      { label: "India Market Entry", href: "/services/market-entry-strategy" },
      { label: "India Market Research", href: "/services/market-research" },
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "India Distributor & Partner Search", href: "/services/distributor-development" },
      { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
    ],
    closingNote:
      "A visitor should finish this page knowing what makes India commercially different for manufacturing, what could prevent them from winning, which route to market may fit, and how IndiGTM can connect market understanding to actual customer or partner development.",
    finalCta: {
      heading: "Enter India's Manufacturing Market With a Plan Built on Evidence",
      supporting:
        "Understand your target sub-sector, buyer requirements, competitive position and route to market before committing significant resources.",
      label: "Build My India GTM",
    },
  },
};

export const fullIndustrySlugs = Object.keys(industryPages);
