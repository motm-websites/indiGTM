export type ServiceCard = {
  title: string;
  description?: string;
};

export type Faq = {
  q: string;
  a: string;
};

export type ServiceRelatedLink = {
  label: string;
  href: string;
};

export type ServicePage = {
  slug: string;
  eyebrow: string;
  meta: { title: string; description: string };
  h1: string;
  gradientWords: string[];
  intro: string[];
  /** Hero image shown beside the intro on the service subpage. Drop the file at the given path. */
  heroImage?: { src: string; alt: string };
  whoFor?: { heading: string; intro: string; items: ServiceCard[] };
  whoNotFor?: { heading: string; intro: string; items: ServiceCard[] };
  coverage?: { heading: string; intro: string; items: ServiceCard[] };
  evidence?: { heading: string; intro?: string; items: ServiceCard[] };
  models?: { heading: string; intro: string; items: ServiceCard[] };
  decision?: { heading: string; body: string[] };
  process?: { heading: string; body: string };
  editorial?: { eyebrow: string; heading: string; gradientWords: string[]; body: string; bodyExtra?: string };
  timeline?: { heading: string; intro: string; steps: ServiceCard[]; durationNote: string };
  comparisonTable?: {
    heading: string;
    intro?: string;
    columns: string[];
    rows: { label: string; values: string[] }[];
    footnote?: string;
  };
  example?: { heading: string; body: string[] };
  warningNote?: string;
  faqIntro?: string;
  faqs: Faq[];
  proof: { title: string; description: string };
  closingNote: string;
  related?: ServiceRelatedLink[];
  cta: { heading: string; supporting: string; label: string };
  serviceType: string;
  /** Not part of the PDF content set — retained but excluded from primary nav/footer/hub. */
  hidden?: boolean;
};

export const servicesHubMeta = {
  title: "India Market Entry Services | IndiGTM",
  description:
    "Market entry strategy, market research, GTM strategy, customer acquisition, distributor search, and sales representation for foreign companies entering India — one team across the full journey.",
};

export const servicesHubIntro =
  "Whether you're deciding if India is worth entering, building the GTM plan, finding customers and partners, or standing up local execution, each service below is built to hand off cleanly into the next.";

export const servicePages: Record<string, ServicePage> = {
  "market-entry-strategy": {
    slug: "market-entry-strategy",
    heroImage: {
      src: "/images/heroes/services/market-entry-strategy.jpg",
      alt: "International business team reviewing an India market-entry strategy — IndiGTM",
    },
    eyebrow: "India Market Entry",
    meta: {
      title: "India Market Entry Strategy & Execution | IndiGTM",
      description:
        "Enter India with less risk. IndiGTM helps international B2B companies assess the market, choose the right entry model, validate demand, build an India GTM plan, and execute locally.",
    },
    h1: "India Market Entry Strategy Built to Find Real Customers — Not Just Create a Market-Entry Plan",
    gradientWords: ["Real", "Plan"],
    intro: [
      "Entering India involves more than choosing a legal structure or appointing a distributor. You need to know where the opportunity is, who will buy, how you should enter, and what it will take to build a pipeline.",
      "IndiGTM helps international B2B, engineering, industrial, and manufacturing companies assess the Indian market, choose the right entry model, validate demand with real buyers, build an India-specific GTM plan, and execute locally.",
      "From market evidence to entry strategy to customer and partner acquisition.",
    ],
    coverage: {
      heading: "Know Where to Enter, Who to Target, and How to Start",
      intro: "By the end of the initial engagement, you should have a clear view of:",
      items: [
        { title: "Where the strongest India opportunity exists for your product or service." },
        { title: "Which industries, regions, accounts, and buyers should be prioritized." },
        { title: "How your pricing, positioning, and offer are likely to perform in the market." },
        { title: "Which entry model best fits your economics, timeline, control requirements, and risk tolerance." },
        { title: "What demand looks like based on conversations with relevant target accounts." },
        { title: "What your India GTM and execution priorities should be for the next 12 months." },
      ],
    },
    decision: {
      heading: "The Biggest India Entry Decisions Happen Before You Scale",
      body: [
        "Many international companies approach India with a global playbook and discover too late that the market requires different choices around buyers, procurement, pricing, geography, channels, and sales cycles.",
        "Common failure points include: entering without a clear view of which customer segment to pursue first; applying a global GTM strategy without adapting it to Indian buying and decision-making behavior; choosing a distributor or agent based on relationships rather than capability, coverage, and fit; underestimating enterprise and government-adjacent sales cycles; treating India as one national market instead of prioritizing specific regional opportunities; and investing in a local presence before validating whether the target market will buy.",
        "A better approach is to reduce uncertainty before increasing investment. The goal is not another generic feasibility report. It is a practical basis for deciding what to do next.",
      ],
    },
    timeline: {
      heading: "A Five-Stage Path From Market Uncertainty to Commercial Action",
      intro:
        "There is no single best way to enter India. We evaluate the options against your product economics, sales complexity, capital appetite, timeline, and desired level of control.",
      steps: [
        {
          title: "Market Assessment",
          description:
            "We assess whether genuine demand exists and where your opportunity is strongest, including market sizing, segmentation, competitive mapping, and buyer behavior. Output: a clear view of the priority market, opportunity areas, key risks, and whether you should proceed — and where to start.",
        },
        {
          title: "Entry Model Selection",
          description:
            "We evaluate direct sales entity, distributor or channel-led entry, sales representation, and hybrid models against your product economics, sales complexity, capital appetite, timeline, and desired level of control. Output: a recommended entry model and the rationale behind it.",
        },
        {
          title: "Market Validation",
          description:
            "Before scaling investment, we recommend testing demand through structured conversations with defined target accounts rather than relying only on surveys or desk research. Output: buyer feedback and market evidence that can inform your entry decision and GTM plan.",
        },
        {
          title: "India GTM Planning",
          description:
            "Once the opportunity and entry model are clearer, we turn the findings into an operating plan covering ICP, buyer personas, positioning, messaging, pricing approach, channel structure, sales model, and priority accounts. Output: an India-specific GTM plan designed to guide execution over the next 12 months.",
        },
        {
          title: "India Market Execution",
          description:
            "A strategy only creates value when it reaches the market. IndiGTM can stay involved through customer and distributor outreach, meeting generation, pipeline development, account engagement, and reporting against agreed milestones. Output: active market development and a measurable commercial pipeline, subject to the scope and objectives of the engagement.",
        },
      ],
      durationNote:
        "Initial market assessment and validation typically take 6–10 weeks. Building a functioning revenue pipeline after that generally takes another 6–12 months, depending on entry model, deal size, industry, and sales-cycle complexity. These are indicative timelines, not guarantees.",
    },
    comparisonTable: {
      heading: "Which India Entry Model Is Right for Your Business?",
      intro: "The right model depends on your product, customer type, sales cycle, investment appetite, and need for local control.",
      columns: ["Entry Model", "Speed", "Fixed Cost", "Control", "Typical Use"],
      rows: [
        { label: "Direct Sales Entity", values: ["Slower", "Higher", "Higher", "Long-term strategic presence"] },
        { label: "Distributor / Channel", values: ["Faster", "Lower", "Lower / shared", "Channel-led or volume segments"] },
        { label: "Sales Representation", values: ["Fast", "Lower", "Medium", "Market validation and initial coverage"] },
        { label: "Hybrid", values: ["Medium", "Medium", "Mixed", "Different models for different segments"] },
      ],
    },
    editorial: {
      eyebrow: "What makes this different",
      heading: "Not Just Market Research. Not Just a Distributor. Not Just Sales Support.",
      gradientWords: ["Market", "Support"],
      body: "Our approach combines the work that international companies often need to coordinate separately: understanding the market, deciding how to enter, validating demand, identifying the right customers and partners, and executing locally.",
      bodyExtra: "That means your India strategy is designed with execution in mind from the beginning.",
    },
    whoFor: {
      heading: "Built for International B2B Companies Entering or Expanding in India",
      intro:
        "IndiGTM focuses primarily on B2B, engineering, industrial, and manufacturing companies where products can be technical, buying decisions can involve multiple stakeholders, channels matter, and sales cycles can be complex. This service is particularly relevant if you:",
      items: [
        { title: "Have a product that works in other markets and want to assess India." },
        { title: "Have entered India but are not generating the expected pipeline." },
        { title: "Need to decide between direct sales, distributors, representation, or a hybrid model." },
        { title: "Need help identifying the right Indian customers or partners." },
        { title: "Want local execution without immediately building a large internal India team." },
      ],
    },
    evidence: {
      heading: "Make the Decision With Evidence",
      intro: "Before committing significant resources to India, you need evidence that supports the next step.",
      items: [
        { title: "Market evidence" },
        { title: "Competitive and buyer insight" },
        { title: "Target-account evidence" },
        { title: "Buyer conversations" },
        { title: "Partner and channel assessment" },
        { title: "Execution milestones and pipeline reporting" },
      ],
    },
    faqIntro: "India Market Entry Questions",
    faqs: [
      {
        q: "How long does India market entry take?",
        a: "Initial market assessment and validation typically take 6–10 weeks. Building a functioning revenue pipeline after that generally takes another 6–12 months, depending on the entry model, deal size, industry, and sales-cycle length.",
      },
      {
        q: "Do I need a legal entity to enter India?",
        a: "No, not necessarily. Some companies validate the market through sales representation or a distributor before committing to a full legal entity. This can reduce upfront risk, depending on the business model.",
      },
      {
        q: "How much does India market entry cost?",
        a: "Cost depends heavily on the entry model, target segment, scope of work, and level of execution required. Distributor-led and representation-based approaches generally have lower fixed costs than establishing a direct entity. IndiGTM can build a scope and cost estimate around your specific objectives.",
      },
      {
        q: "Should I use a distributor or sell directly in India?",
        a: "It depends on your deal size, sales complexity, customer type, product economics, and required level of control. IndiGTM evaluates the options against your specific business rather than recommending one model by default.",
      },
      {
        q: "Can you help us validate India before we invest heavily?",
        a: "Yes. Market validation can use structured outreach to defined target accounts to test positioning, pricing direction, buying appetite, and customer fit before you scale your investment.",
      },
      {
        q: "What industries does IndiGTM specialize in?",
        a: "IndiGTM focuses on B2B, engineering, industrial, and manufacturing sectors, particularly where technical products, complex buying processes, channels, and longer sales cycles require practical market and sales expertise.",
      },
      {
        q: "What happens after the initial assessment?",
        a: "The next step depends on the findings. You may move into market validation, entry-model selection, GTM planning, customer or partner acquisition, or a broader India execution program. The objective is to invest further only where the evidence supports it.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "After reading this page, the visitor should be able to answer six questions without contacting IndiGTM first: What does IndiGTM do? Is it relevant to my company? What problem does it solve? How does the engagement work? What will I get from it? What should I do next? The page should leave the visitor with one clear idea: “I can use IndiGTM to reduce uncertainty about entering India, validate the opportunity, choose the right way to enter, and get help executing the plan.”",
    related: [
      { label: "India Market Research", href: "/services/market-research" },
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
      { label: "India Distributor Search", href: "/services/distributor-development" },
      { label: "India Sales Representation", href: "/services/india-sales-representation" },
    ],
    cta: {
      heading: "Ready to Enter India With a Clearer Plan?",
      supporting:
        "Know where to focus. Know who to target. Choose the right entry model. Validate demand. Then execute. IndiGTM helps international companies turn India market-entry decisions into a practical path toward customers, partners, pipeline, and revenue.",
      label: "Build My India GTM",
    },
    serviceType: "India Market Entry Strategy",
  },

  "entity-setup": {
    slug: "entity-setup",
    heroImage: {
      src: "/images/heroes/services/entity-setup.jpg",
      alt: "Modern corporate office building representing an incorporated India business entity — IndiGTM",
    },
    eyebrow: "Entity Setup & Incorporation",
    meta: {
      title: "India Entity Setup & Incorporation for Foreign Companies | IndiGTM",
      description:
        "Choosing between a wholly-owned subsidiary, joint venture, branch office, or liaison office in India — matched to your sector, FDI route, and commercial plan, with incorporation coordinated end to end.",
    },
    h1: "The Right India Entity, Chosen for Where You're Actually Headed",
    gradientWords: ["Right", "Headed"],
    intro: [
      "A wholly-owned subsidiary, a joint venture, a branch office, and a liaison office are not four interchangeable ways of saying \"we're in India.\" Each one carries different tax treatment, different operational scope, different rules on repatriating profit, and a different amount of control you retain over the day-to-day business. Choosing between them on the basis of which one files fastest is exactly how foreign brands end up restructuring eighteen months later, at real cost and real delay — usually right around the point when the business has enough momentum that a restructure is genuinely painful to absorb.",
      "We help you choose the structure that actually fits your sector, your FDI route, and your commercial plan, rather than the one that's quickest to get through the registrar. Then we coordinate the incorporation itself, so the entity you end up holding is the one you meant to build in the first place, not a compromise you're stuck explaining to your board a year later.",
    ],
    comparisonTable: {
      heading: "How the Four Structures Actually Compare",
      intro: "On paper, it looks like a simple table. The decision behind it usually isn't.",
      columns: ["Structure", "Operational control", "Can it invoice for sales?", "Typical use case"],
      rows: [
        {
          label: "Wholly-owned subsidiary (WOS)",
          values: ["Full control retained", "Yes", "Full commercial operations, direct sales, hiring an India team"],
        },
        {
          label: "Joint venture (JV)",
          values: [
            "Shared with local partner",
            "Yes, per JV terms",
            "Faster market access via a partner's existing relationships and network",
          ],
        },
        {
          label: "Branch office",
          values: [
            "Limited, RBI-approved activities only",
            "Restricted to approved activities",
            "Specific permitted activities for an established foreign parent",
          ],
        },
        {
          label: "Liaison office",
          values: [
            "Representational only",
            "No — cannot invoice",
            "Market research and relationship-building before a commercial commitment",
          ],
        },
      ],
      footnote:
        "A liaison office can represent your company in India and build relationships, but it generally can't invoice for sales — fine if you're purely doing market research, a serious constraint if you're actually planning to sell within the year. A joint venture can accelerate market access through a local partner's existing distribution and regulatory relationships, but it also brings shared control and governance complexity that a wholly-owned subsidiary avoids entirely. None of these trade-offs show up in a generic \"how to register a company in India\" guide — they only become visible once your specific commercial plan is actually on the table.",
    },
    coverage: {
      heading: "What's Included",
      intro: "Four workstreams that take you from structure recommendation through to a completed, sequenced incorporation.",
      items: [
        {
          title: "Entity Structure Recommendation",
          description:
            "A clear recommendation among WOS, JV, branch, and liaison office, with the reasoning tied directly to your sector and commercial plan, not a generic default.",
        },
        {
          title: "FDI Route & Sectoral Cap Check",
          description:
            "Confirmation of which FDI route (automatic or government approval) applies to your sector, and any sectoral caps that would affect your structure.",
        },
        {
          title: "Incorporation Filing Coordination",
          description:
            "Coordination of MOA/AOA drafting, PAN and TAN registration, and RBI reporting, including FC-GPR filing where applicable, through to completion.",
        },
        {
          title: "Sequencing With Your Regulatory & Go-to-Market Timeline",
          description:
            "Incorporation timed against your certification pathway and planned launch date, not run as a standalone project disconnected from the rest of your entry.",
        },
      ],
    },
    process: {
      heading: "Our Process",
      body: "Entity Setup typically follows directly from a Market Entry Strategy engagement, where an initial entity-route recommendation has already been made. From there, we confirm the FDI route and any sectoral restrictions specific to your category, finalize the structure recommendation, and coordinate incorporation filings — working alongside your legal and accounting counsel wherever a jurisdiction-specific legal opinion is genuinely required. Throughout, we sequence the incorporation timeline against your regulatory certification pathway and your commercial launch plan, so the entity is actually ready when the rest of the business needs it to be, not sitting three weeks behind schedule while a launch date slips.",
    },
    example: {
      heading: "A Worked Example: WOS vs. Branch Office",
      body: [
        "A European consumer electronics brand came to us set on a branch office, mostly because a competitor had used one and it sounded faster. Once we mapped their actual plan — hiring a local sales team within a year, holding inventory, invoicing distributors directly — it became clear a branch office's restricted activity list would have blocked exactly the operations they needed most. We recommended a wholly-owned subsidiary instead. It took roughly six weeks longer to incorporate than the branch route would have. It also meant they never had to go back and restructure once the sales team was hired, which is where the real cost of the wrong choice tends to show up.",
      ],
    },
    warningNote:
      "Verify current FDI sectoral caps, FEMA reporting deadlines, and Companies Act requirements against official MCA and RBI sources before relying on this content. Regulations are updated periodically; we map what applies to your category and structure as part of this engagement.",
    faqIntro: "These are the questions that come up most once a structure decision is actually on the table.",
    faqs: [
      {
        q: "Do I need an entity before I start working with distributors?",
        a: "Not always. A distributor-led entry can often begin before incorporation, depending on your category and how you're invoicing. We map the right sequencing during Market Entry Strategy.",
      },
      {
        q: "Which entity type do most foreign brands choose?",
        a: "A wholly-owned subsidiary is the most common choice where full operational control matters, but the right answer genuinely depends on your sector's FDI route and how much control versus speed you need. We assess this per company, not by default template.",
      },
      {
        q: "How long does incorporation actually take once the structure is decided?",
        a: "Timelines vary by structure and sector, but foreign-owned incorporation in India commonly runs several weeks to a few months once documentation is complete, including RBI reporting where FDI is involved. We give you a realistic timeline specific to your structure rather than a generic industry figure pulled from a blog post.",
      },
      {
        q: "Can you also handle the entity's ongoing tax and payroll after incorporation?",
        a: "Yes — that's covered under Tax, Accounting & Payroll, and we sequence it directly against the entity structure and compliance calendar set up here, so there's no gap between \"incorporated\" and \"compliant.\"",
      },
      {
        q: "What happens if we realize six months in that we chose the wrong structure?",
        a: "It happens, and it's fixable, though rarely painless — restructuring involves fresh filings, potential tax consequences, and sometimes renegotiating existing agreements. It's exactly the outcome this engagement exists to avoid, which is why we push on the actual commercial plan before recommending a structure rather than defaulting to whichever one is fastest to file.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "The right entity is the one you never have to quietly restructure once the business has momentum — worth the extra weeks up front, measured against what a restructure costs later.",
    related: [
      { label: "Market Entry Strategy", href: "/services/market-entry-strategy" },
      { label: "Explore All Services", href: "/services" },
    ],
    cta: {
      heading: "Ready to Choose the Right Structure?",
      supporting:
        "Tell us your sector and your commercial plan. We'll walk through which structure actually fits — and why the others don't.",
      label: "Book a Market Entry Consultation",
    },
    serviceType: "Entity Setup and Incorporation",
    hidden: true,
  },

  "sales-models": {
    slug: "sales-models",
    heroImage: {
      src: "/images/heroes/services/sales-models.jpg",
      alt: "Business professionals discussing India sales model options in a meeting — IndiGTM",
    },
    eyebrow: "Sales Models",
    meta: {
      title: "Choosing a Sales Model for India: Distributor vs Direct vs Hybrid | IndiGTM",
      description:
        "IndiGTM helps foreign companies choose and design the right go-to-market model for India — distributor-led, direct sales, hybrid, or marketplace-first.",
    },
    h1: "Distributor, Direct, or Hybrid? Choosing the Sales Model That Actually Fits India",
    gradientWords: ["Hybrid", "India"],
    intro: [
      "The sales model you pick for India shapes everything downstream — cost structure, speed to revenue, and how much control you keep over pricing and customer relationships. This service helps you evaluate the real trade-offs for your category and commit to a model with a clear rationale, not a default.",
      "It's easy to reach for “find a distributor” as the obvious first move, and for many categories it's the right one — but not always, and not without a structure behind it. A foreign brand entering through the wrong model tends to discover the mismatch 12–18 months in, after capital and relationships are already committed. This service is built to surface that decision earlier, with the trade-offs made explicit before you choose.",
      "None of the four models below is inherently correct — each is a genuine trade-off between speed, control, and capital, and the right answer depends on facts specific to your category: how price-sensitive your buyers are, how technical your sales process needs to be, and how much margin you can afford to give up to move faster. We work through those specifics with you rather than starting from a preferred answer.",
      "This service assumes you've already done the harder diagnostic work of confirming that India is worth entering — if you haven't, Market Entry Strategy is the earlier step. What happens here is narrower and more concrete: turning “we're entering India” into “we're entering India through this specific structure, for these specific reasons.”",
      "The output isn't a slide with four boxes and a recommended one circled. It's a working document that names the model, the reasoning, the regions or account types each part of the model covers if you're running a hybrid structure, and the specific conditions under which you'd revisit the decision later.",
    ],
    models: {
      heading: "The Models We Help You Evaluate",
      intro:
        "Four structures, each with a genuinely different cost, speed, and control profile — we score your category against all four rather than assuming one, because the fastest route to revenue and the route that protects your brand long-term are not always the same model.",
      items: [
        {
          title: "Distributor / Channel Model",
          description:
            "Fastest route to regional coverage, lowest upfront capital exposure, but less direct control over pricing, service quality, and end-customer data. Works well when regional reach and speed matter more than owning the customer relationship directly, and it's the model most foreign brands start with.",
        },
        {
          title: "Direct Sales Team",
          description:
            "Maximum control and margin capture, but requires an India entity, local hiring, and significantly more time-to-revenue — usually only viable once demand is already validated. Best suited to categories where the sales process itself is complex or highly technical, and where the customer relationship itself is a competitive advantage.",
        },
        {
          title: "Hybrid Model",
          description:
            "Distributor-led in secondary markets and regions where you lack reach, direct in strategic metros or key accounts — the most common model for mid-sized foreign brands once they've cleared initial entry. It lets you protect the accounts that matter most while still covering the country, at the cost of running two structures at once.",
        },
        {
          title: "Marketplace-First Model",
          description:
            "Using established Indian or pan-Asian marketplaces to test demand and build initial sales velocity before committing to a distributor or direct build-out — lower commitment, but limited brand and pricing control. A reasonable way to validate demand before a bigger structural decision, particularly for categories with strong online purchase behaviour.",
        },
      ],
    },
    decision: {
      heading: "How We Help You Decide",
      body: [
        "We score each model against your specific constraints — capital available, category complexity, margin sensitivity, and how much control you need to protect brand positioning — rather than defaulting to “distributor-led” because it's the most common starting point.",
        "In practice that means a working session against your actual numbers: what capital you're willing to deploy before revenue, how sensitive your category is to service quality and pricing consistency, and how much of the customer relationship you need to own directly versus can hand to a channel partner. The output is a recommended model with the reasoning attached — including which of the other three models we ruled out, and why — so the decision holds up when someone on your side asks how it was made.",
        "That reasoning matters more than the recommendation itself. A model choice that can't be explained to a board, an investor, or a new country manager six months later is a model choice that will get relitigated at the worst possible time — usually right when the market is starting to respond. We build the rationale to survive that scrutiny.",
        "Where relevant, the recommendation also comes with a sequencing view: many brands don't pick one model forever, they pick a starting model and a deliberate path to the next one — marketplace-first to validate demand, then distributor-led for regional coverage, then hybrid once key accounts justify direct attention. Naming that path up front avoids re-litigating the whole decision at each stage.",
        "We also flag the operational commitments each model quietly implies — a direct sales model implies local hiring and management overhead most foreign teams underestimate; a distributor model implies a sourcing and performance-management process most foreign teams haven't built yet. Neither commitment shows up on the model comparison itself, so we make sure it's part of the conversation before you commit.",
      ],
    },
    faqIntro: "The four questions below are the ones foreign teams ask most often once they see the model comparison.",
    faqs: [
      {
        q: "How long does it take to build a working distributor network in India?",
        a: "Sourcing and onboarding a first regional distributor typically takes 8–12 weeks; pan-India coverage is usually a multi-phase build over 12–18 months, sequenced region by region rather than attempted all at once. That build-out itself — sourcing, vetting, onboarding, and ongoing performance management — is covered in more depth in our Distributor Development service.",
      },
      {
        q: "Is direct sales ever realistic for a first-time entrant?",
        a: "Rarely as a starting model — most brands validate demand through distributors or marketplaces first, then layer in direct sales once volume justifies the entity and hiring cost. The exception is categories where the sale is inherently high-touch and technical from day one, such as complex industrial equipment sold to a small number of large accounts.",
      },
      {
        q: "How does the model choice affect pricing and margins?",
        a: "Distributor and marketplace models typically compress your margin by the channel's markup; direct sales protects margin but shifts cost into local operations and headcount. Neither is free — the cost simply shows up in a different place on your P&L, and the right trade-off depends on your category's margin structure and how much of that margin you can afford to give up in year one.",
      },
      {
        q: "Can we run more than one model at once?",
        a: "Yes — hybrid approaches are common; the key is defining clean rules for which channel serves which region or account type to avoid channel conflict, so your distributor and your direct team aren't quietly competing for the same customer or undercutting each other on price. We write those rules into the model design itself, not as an afterthought.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "The right model rarely stays fixed forever — most brands revisit this decision as volume grows, as new regions come into scope, or as a category matures from “testing demand” to “defending market position.” Getting the starting model right, and naming the conditions under which you'd reconsider it, is what makes that later revisit a planned step rather than a scramble.",
    cta: {
      heading: "Not Sure Which Model Fits Your Category?",
      supporting:
        "Tell us about your product, margins, and how much control you need to keep. We'll walk through the trade-offs honestly, including the ones that point away from a distributor-led model.",
      label: "Talk to Our Team",
    },
    serviceType: "Go-to-Market Sales Model Design",
    hidden: true,
  },

  "distributor-development": {
    slug: "distributor-development",
    heroImage: {
      src: "/images/heroes/services/distributor-development.jpg",
      alt: "India distributor and channel partner meeting to review territory coverage — IndiGTM",
    },
    eyebrow: "India Distributor & Partner Search",
    meta: {
      title: "Find Distributors & Partners in India | IndiGTM",
      description:
        "Find the right India distributor or channel partner through territory mapping, candidate identification, capability assessment, commercial-fit review, due diligence, and onboarding.",
    },
    h1: "Find India Distributors and Partners That Can Actually Sell Your Product",
    gradientWords: ["Distributors", "Product"],
    intro: [
      "The wrong distributor can block a territory for years. IndiGTM helps international companies identify, qualify, compare, and onboard distributors and partners based on territory coverage, customer fit, sales capability, technical support, commercial terms, and long-term suitability.",
      "The objective is not to find the biggest list of names. It is to find partners that have a credible ability and incentive to sell your product.",
    ],
    coverage: {
      heading: "From a Long List of Names to a Shortlist You Can Evaluate",
      intro: "",
      items: [
        { title: "A mapped view of distributor coverage across priority regions." },
        { title: "A qualified shortlist based on your product and target customer." },
        { title: "Assessment of customer overlap, technical capability, sales capacity, and conflicts." },
        { title: "Commercial-fit analysis covering margins, exclusivity, volumes, and payment expectations." },
        { title: "Structured outreach and initial qualification." },
        { title: "Supported meetings with shortlisted candidates." },
        { title: "Due-diligence support and red-flag identification." },
        { title: "Onboarding support after partner selection." },
      ],
    },
    decision: {
      heading: "Distributor Identification & Territory Mapping",
      body: [
        "We identify potential distributors and partners based on your product category, target industries, and geographic requirements using market mapping and direct industry outreach rather than relying only on a generic partner directory.",
        "India's distribution landscape is regional. A strong distributor in one state or region may not provide meaningful coverage elsewhere. We map territory coverage against your priority markets so you can see where one partner is sufficient and where complementary coverage may be required.",
      ],
    },
    editorial: {
      eyebrow: "Qualification & fit",
      heading: "Distributor Qualification and Capability Assessment",
      gradientWords: ["Capability", "Assessment"],
      body: "Candidates are evaluated against practical performance indicators including existing product lines, conflicts of interest, customer overlap with your ICP, sales-team capacity, technical capability, and experience representing comparable foreign principals.",
      bodyExtra:
        "We assess whether the partner can actually sell and support your product, including technical sales capability, after-sales infrastructure, warehousing and logistics where relevant, and financial ability to invest in the relationship.",
    },
    process: {
      heading: "Commercial Fit, Outreach & Meetings",
      body: "We evaluate margin expectations, minimum volume commitments, exclusivity requests, and payment terms against relevant market norms. This gives you a more informed basis for partner discussions. Once the shortlist is built, we run structured outreach and qualification calls to establish genuine interest and fit. We can arrange and join initial meetings, providing local business context where useful.",
    },
    example: {
      heading: "Due Diligence & Onboarding",
      body: [
        "Before commitment, we support reference checks, business verification, and identification of potential red flags such as legal disputes, financial instability, or conflicting product lines.",
        "After selection, onboarding support can include agreement-structure guidance, training coordination, and early account management to help the relationship gain momentum.",
      ],
    },
    faqIntro: undefined,
    faqs: [
      {
        q: "How many distributor candidates do you typically shortlist?",
        a: "Depending on category and territory needs, engagements typically present 5–15 qualified candidates per priority region before deeper evaluation.",
      },
      {
        q: "Can you assess an existing distributor that is underperforming?",
        a: "Yes. We can assess the relationship, identify likely causes of poor performance, and help improve the partnership or source a replacement.",
      },
      {
        q: "Do you negotiate the distributor agreement?",
        a: "We advise on commercial terms and relevant market norms. Final legal contract negotiation typically remains with your legal counsel, with our input on commercial considerations.",
      },
      {
        q: "How long does distributor search take?",
        a: "From initial mapping to a signed agreement, most engagements take 8–14 weeks, depending on territory complexity and the number of regions in scope.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "A distributor saying “yes” is not the same as a distributor being capable of selling your product. Our process looks at market coverage, customer fit, capability, commercial alignment, and the ability to support the relationship after signing.",
    related: [
      { label: "India Market Entry", href: "/services/market-entry-strategy" },
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "India Sales Representation", href: "/services/india-sales-representation" },
    ],
    cta: {
      heading: "Find Distributors and Partners Who Can Actually Sell Your Product in India",
      supporting: "Build a qualified partner network based on capability, coverage, customer fit, and commercial alignment.",
      label: "Find My India Partners",
    },
    serviceType: "India Distributor and Partner Search",
  },

  "market-research": {
    slug: "market-research",
    heroImage: {
      src: "/images/heroes/services/market-research.jpg",
      alt: "Analyst reviewing India market research data and opportunity assessment charts — IndiGTM",
    },
    eyebrow: "India Market Research",
    meta: {
      title: "India Market Research & Opportunity Assessment | IndiGTM",
      description:
        "Understand your India opportunity before you invest. IndiGTM provides market sizing, segmentation, industry analysis, competitor mapping, buyer research, and opportunity assessment.",
    },
    h1: "India Market Research That Tells You Where the Real Opportunity Is",
    gradientWords: ["Real", "Opportunity"],
    intro: [
      "Good India strategy starts with evidence. IndiGTM helps international companies understand the size of the opportunity, where demand is concentrated, who the buyers are, how competitors are positioned, and whether your product can realistically win in India.",
      "Instead of a generic market report, we build an opportunity view around your product, target customer, industry, and entry objectives — so you can decide where to focus before committing significant time and capital.",
    ],
    coverage: {
      heading: "Turn India Market Data Into a Clear Business Decision",
      intro: "",
      items: [
        { title: "A market-size view grounded in relevant industry and commercial data." },
        { title: "Priority segments, regions, industries, and use cases to pursue first." },
        { title: "A view of domestic and international competitors and alternatives." },
        { title: "Buyer research covering purchase criteria, decision-making, budgets, and objections." },
        { title: "A realistic TAM, serviceable market, and obtainable opportunity view." },
        { title: "A clear opportunity assessment with priorities, risks, and recommended next steps." },
      ],
    },
    decision: {
      heading: "Market Size & Segmentation",
      body: [
        "We size the addressable opportunity for your product category using industry data, import/export patterns, procurement volumes, and comparable-market benchmarks. Rather than stopping at a single national number, we break the opportunity down by region, buyer segment, and use case so you can understand what is realistically reachable during the first 12–24 months.",
        "Indian buyers do not behave uniformly across geography, company size, industry, or procurement style. We segment the opportunity around factors that can influence buying behavior, including regional concentration, company maturity, procurement style, and price sensitivity. The objective is to identify the segments most likely to convert first — not simply the largest theoretical market.",
      ],
    },
    process: {
      heading: "Industry Analysis & Competitor Mapping",
      body: "For priority industries, we assess growth trends, regulatory context, import dependency, local manufacturing capability, and where foreign suppliers currently succeed or struggle against domestic alternatives — the question is not only “Is this industry growing?” but “Is this industry structurally open to a foreign supplier like us?” We also map direct domestic and international competitors as well as indirect substitutes buyers may use instead of your product, including pricing benchmarks, positioning, distribution models, and available indicators of traction.",
    },
    example: {
      heading: "Customer Research & TAM / Opportunity Assessment",
      body: [
        "Desk research cannot answer every commercial question. We speak with relevant buyers and industry stakeholders to understand purchase criteria, budget cycles, decision-maker structures, objections, and the factors that influence real buying decisions. These conversations add market evidence that may not appear in published reports.",
        "We build a defensible TAM using verifiable data sources and develop a realistic serviceable and obtainable market view based on your entry model, capacity, and timeline. The final opportunity assessment identifies which segments to target first, what revenue may be realistically achievable in year one and year three, the biggest risks, and the evidence behind the conclusions.",
      ],
    },
    faqIntro: undefined,
    faqs: [
      {
        q: "How is India market research different from a generic market report?",
        a: "Generic reports describe the market broadly. IndiGTM research is built around your specific product and target customer, segments the opportunity around relevant buying behavior, and produces a decision-oriented opportunity assessment rather than data alone.",
      },
      {
        q: "How long does India market research take?",
        a: "A typical market sizing and opportunity assessment takes 4–6 weeks, depending on industry complexity and the amount of primary buyer research required.",
      },
      {
        q: "Can you research a niche industrial product?",
        a: "Yes. For specialized industrial categories, direct buyer and industry-stakeholder conversations can carry greater weight because desk research may provide limited detail.",
      },
      {
        q: "Do you provide ongoing market data?",
        a: "Most engagements begin with a one-time opportunity assessment. Ongoing research can be added as a company moves into GTM execution and needs updated competitive or pricing information.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "Off-the-shelf reports describe India in general terms. Our research starts with your product and commercial objective, segments the market around buying behavior, adds customer and stakeholder insight where needed, and ends with an actionable opportunity assessment designed to support the decisions that come next: market entry, GTM strategy, channel selection, and customer acquisition.",
    related: [
      { label: "India Market Entry", href: "/services/market-entry-strategy" },
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "Explore Industries", href: "/industries" },
    ],
    cta: {
      heading: "Get a Fact-Based View of Your India Opportunity Before You Invest",
      supporting: "Know where the opportunity is, what could prevent you from winning, and what evidence supports the next step.",
      label: "Assess Your India Opportunity",
    },
    serviceType: "India Market Research and Opportunity Assessment",
  },

  "india-gtm-strategy": {
    slug: "india-gtm-strategy",
    heroImage: {
      src: "/images/heroes/services/india-gtm-strategy.jpg",
      alt: "Strategy team mapping an India go-to-market plan on a whiteboard — IndiGTM",
    },
    eyebrow: "India GTM Strategy",
    meta: {
      title: "India Go-To-Market (GTM) Strategy Services | IndiGTM",
      description:
        "Build an India GTM strategy around real buyer behavior — ICP, segmentation, buyer personas, positioning, pricing, channels, sales model, and a 90-day launch plan.",
    },
    h1: "Build an India GTM Strategy Around How Indian Buyers Actually Buy",
    gradientWords: ["GTM", "Buy"],
    intro: [
      "A go-to-market strategy that works in your home market may not translate directly to India. IndiGTM builds an India-specific GTM strategy around your ideal customers, buyer behavior, positioning, pricing, channels, sales model, and launch priorities.",
      "The result is not a strategy document for its own sake. It is a practical plan designed to guide your first 90 days and the next stage of India growth.",
    ],
    coverage: {
      heading: "A GTM Plan Your Team Can Actually Execute",
      intro: "",
      items: [
        { title: "An India-specific ideal customer profile." },
        { title: "Prioritized market segments based on reachability and commercial potential." },
        { title: "Buyer personas and decision-maker mapping." },
        { title: "India-specific positioning and messaging." },
        { title: "Pricing and packaging considerations." },
        { title: "Channel and partner strategy." },
        { title: "A sales model matched to deal size and sales-cycle complexity." },
        { title: "A concrete 90-day launch plan with priority accounts, campaigns, activation steps, and milestones." },
      ],
    },
    decision: {
      heading: "Ideal Customer Profile & Segmentation",
      body: [
        "We define your India ICP using firmographic, behavioral, and procurement criteria relevant to the Indian market, including company size, regional concentration, industry sub-segment, and buying maturity. The objective is to avoid simply copying the customer profile from your home market and assuming the same buyers will be your best prospects in India.",
        "We prioritize segments based on reachability, deal size, competitive intensity, and sales-cycle length. This helps direct resources toward segments with a credible path to first-year revenue rather than the largest theoretical market.",
      ],
    },
    process: {
      heading: "Buyer Personas, Positioning & Pricing",
      body: "B2B buying committees can involve economic buyers, technical evaluators, procurement teams, and local agents or influencers. We map the decision-making unit and create messaging that addresses the priorities of each relevant stakeholder. We position your offer against domestic and international alternatives and address objections that may influence Indian buyers, including price versus domestic products, after-sales support, local compliance, and confidence in your long-term India commitment. Pricing strategy considers total cost of ownership, financing terms, competitive alternatives, and — where relevant — distributor margin structures.",
    },
    example: {
      heading: "Channels, Sales Model & 90-Day Launch Plan",
      body: [
        "We define the appropriate channel mix — direct sales, distributors, sales representation, or a hybrid — and the structure needed to support it, including territory design, partner tiering, and margin or incentive frameworks. We design the sales motion around your deal size and sales cycle, whether that means inside sales, field sales, distributor-led selling, or a hybrid approach, including sales stages, process definitions, and reporting cadence.",
        "The strategy concludes with a concrete launch plan covering priority accounts, first campaigns, channel activation, and milestones. This creates a direct bridge between GTM strategy and market execution.",
      ],
    },
    faqIntro: undefined,
    faqs: [
      {
        q: "How is an India GTM strategy different from our global GTM strategy?",
        a: "It starts with Indian buyer behavior, procurement norms, pricing sensitivity, competitive conditions, and channel structures rather than adapting a global template without testing its assumptions.",
      },
      {
        q: "Do you build the GTM strategy and help execute it?",
        a: "Both options are available. Many engagements move from strategy into customer acquisition, distributor search, or sales representation so the plan is connected to market activity.",
      },
      {
        q: "How long does an India GTM strategy take?",
        a: "A full ICP-to-launch-plan engagement typically takes 4–8 weeks, depending on the amount of market research already available.",
      },
      {
        q: "Can you build a GTM strategy for an early-stage India entry?",
        a: "Yes. The depth can range from a lightweight validation-focused strategy to a full multi-segment launch plan.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "The advantage of an India-specific GTM strategy is not simply localization of language or messaging. It is making commercial decisions around how Indian buyers, procurement teams, channels, and competitors actually operate. Where required, the strategy can move directly into customer acquisition, distributor search, or sales representation so the plan does not remain unused.",
    related: [
      { label: "India Market Entry", href: "/services/market-entry-strategy" },
      { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
      { label: "India Distributor & Partner Search", href: "/services/distributor-development" },
      { label: "India Sales Representation", href: "/services/india-sales-representation" },
    ],
    cta: {
      heading: "Build a GTM Strategy Designed for How India Actually Buys",
      supporting: "Turn market understanding into clear target customers, positioning, channels, sales priorities, and a launch plan.",
      label: "Build Your India GTM",
    },
    serviceType: "India Go-to-Market Strategy",
  },

  "india-customer-acquisition": {
    slug: "india-customer-acquisition",
    heroImage: {
      src: "/images/heroes/services/india-customer-acquisition.jpg",
      alt: "Sales development team building an India customer acquisition and lead pipeline — IndiGTM",
    },
    eyebrow: "India Customer Acquisition",
    meta: {
      title: "India Customer Acquisition & B2B Lead Generation | IndiGTM",
      description:
        "Identify, reach, and convert target accounts in India with ICP-based account selection, decision-maker research, India-specific outbound, qualified meetings, and pipeline development.",
    },
    h1: "Turn Your India Target Accounts Into Qualified Meetings and Sales Pipeline",
    gradientWords: ["Qualified", "Pipeline"],
    intro: [
      "A GTM strategy defines who you should sell to. Customer acquisition is how you get in front of them. IndiGTM builds and runs an India-focused outbound motion that connects target-account research with decision-maker outreach, qualified meetings, and pipeline development.",
      "The focus is not sending more emails. It is reaching the right organizations and people with a message relevant to how they buy in India.",
    ],
    coverage: {
      heading: "A Customer Acquisition Engine Built Around Your ICP",
      intro: "",
      items: [
        { title: "A verified target-account list aligned to your India ICP." },
        { title: "Relevant decision-maker and buying-committee research." },
        { title: "India-specific outreach messaging and sequences." },
        { title: "Multichannel outbound across appropriate channels." },
        { title: "Qualified meeting generation." },
        { title: "Opportunity follow-up and pipeline development." },
        { title: "Reporting against commercial metrics rather than activity volume." },
      ],
    },
    decision: {
      heading: "Target-Account Identification & Decision-Maker Research",
      body: [
        "We build a verified target-account list by industry, region, company size, and buying signals. Accounts are checked for fit before entering outreach instead of relying on a generic database export.",
        "For each account, we identify relevant people involved in evaluating, influencing, and approving purchases. Where appropriate, we map technical evaluators, economic buyers, procurement, and local agents or influencers.",
      ],
    },
    process: {
      heading: "India-Specific Outbound & Qualified Appointment Generation",
      body: "We run structured multichannel outreach across email, phone, LinkedIn, and where relevant, in-person or trade-event engagement. Messaging is tuned to India-specific buyer priorities and objections rather than simply translating a global campaign. The goal is qualified conversations, not activity volume — we qualify interest before meetings reach your team so the conversation is more likely to involve someone with relevant authority, need, and timing.",
    },
    example: {
      heading: "Pipeline Development & What Good Looks Like",
      body: [
        "Meetings alone do not create revenue. We help move qualified opportunities forward through follow-up, objection handling, proposal support, and CRM tracking so opportunities do not stall after the first conversation.",
        "Reporting focuses on metrics that connect activity to revenue: accounts contacted, response rates, qualified meetings, opportunities created, and pipeline value. The emphasis is on commercial progress rather than vanity metrics such as emails sent or impressions.",
      ],
    },
    faqIntro: undefined,
    faqs: [
      {
        q: "How quickly can outbound start?",
        a: "Once target accounts and messaging are approved, outbound typically launches within 1–2 weeks, with initial meetings usually booked within the first 30 days. Actual results depend on market, offer, targeting, and sales-cycle factors.",
      },
      {
        q: "Do you handle inbound leads?",
        a: "The core service focuses on proactive outbound account acquisition. Inbound lead handling can be added where demand generation is already running elsewhere.",
      },
      {
        q: "What size deals does this work best for?",
        a: "The service is designed for B2B and industrial sales with meaningful deal sizes and multi-stakeholder buying processes, rather than high-volume, low-value transactional sales.",
      },
      {
        q: "How is this different from a generic lead-generation agency?",
        a: "Targeting and messaging are built around India-specific market and buyer knowledge and then connected to actual outreach execution.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "A generic lead-generation agency can create activity without understanding which Indian accounts are relevant or how buying decisions are made. IndiGTM connects market knowledge, account selection, buyer research, and outbound execution.",
    related: [
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "India Market Entry", href: "/services/market-entry-strategy" },
      { label: "India Sales Representation", href: "/services/india-sales-representation" },
    ],
    cta: {
      heading: "Turn Your Target Accounts Into Real India Pipeline",
      supporting: "Reach the right companies, engage the right decision-makers, and build a pipeline your sales team can act on.",
      label: "Build Your India Pipeline",
    },
    serviceType: "India Customer Acquisition",
  },

  "india-sales-representation": {
    slug: "india-sales-representation",
    heroImage: {
      src: "/images/heroes/services/india-sales-representation.jpg",
      alt: "Local India sales representative meeting a customer on behalf of an international company — IndiGTM",
    },
    eyebrow: "India Sales Representation",
    meta: {
      title: "India Sales Representation Services | IndiGTM",
      description:
        "Build a local India sales presence without immediately setting up an entity — customer meetings, sales development, partner management, opportunity tracking, and reporting.",
    },
    h1: "Build a Local India Sales Presence Without Setting Up a Full Entity",
    gradientWords: ["Local", "Entity"],
    intro: [
      "Not every company is ready to hire a full India team or establish a legal entity on day one. IndiGTM provides local sales representation to help international companies build relationships, attend customer meetings, develop opportunities, support partners, and manage pipeline while keeping strategic control with your core team.",
      "It gives you a practical way to develop the market and gather commercial evidence before deciding whether to scale into a direct India operation.",
    ],
    coverage: {
      heading: "Local Execution Without the Immediate Overhead of a Full India Team",
      intro: "",
      items: [
        { title: "A local India presence representing your company in relevant commercial interactions." },
        { title: "Early-stage sales development and opportunity qualification." },
        { title: "Customer meeting scheduling, preparation, participation, and follow-up." },
        { title: "Partner and distributor relationship management." },
        { title: "Defined opportunity tracking and next steps." },
        { title: "Regular reporting on meetings, pipeline, partner activity, and agreed targets." },
      ],
    },
    decision: {
      heading: "Local Market Representation & Sales Development",
      body: [
        "Our team can represent your company in India through customer meetings, industry events, and site visits, communicating in a way local buyers understand while keeping you informed and involved in strategic decisions.",
        "We support the early-stage sales motion by qualifying inbound and outbound interest, running discovery conversations, and progressing opportunities until they are ready for deeper technical or commercial involvement from your core team.",
      ],
    },
    process: {
      heading: "Customer Meetings & Partner Development",
      body: "We schedule, prepare for, and where appropriate lead first and follow-up meetings — helping bridge time-zone, language, and business-culture gaps that can slow opportunities managed entirely from abroad. Where distributors or partners are part of the route to market, we can manage regular communication, performance tracking, and issue resolution so relationships remain active after initial onboarding.",
    },
    example: {
      heading: "Opportunity Management & Reporting",
      body: [
        "Active opportunities are tracked through defined sales stages with clear next steps, giving your team visibility into where each opportunity stands and what is required to move it forward.",
        "You receive structured updates covering meetings, pipeline, partner activity, and progress against agreed targets, with the cadence defined around your management requirements.",
      ],
    },
    faqIntro: undefined,
    faqs: [
      {
        q: "Is sales representation the same as hiring an employee in India?",
        a: "No. Representation is a service relationship that provides local presence and execution without directly employing staff or immediately establishing an entity.",
      },
      {
        q: "Can sales representation become a direct India team later?",
        a: "Yes. Some companies use representation to validate the market and build the business case before transitioning to a direct entity and local hires.",
      },
      {
        q: "What industries do you represent?",
        a: "The service focuses primarily on B2B, engineering, industrial, and manufacturing sectors where the team has direct operating experience.",
      },
      {
        q: "How is progress reported?",
        a: "Reporting covers meetings held, pipeline status, partner activity, and progress against agreed targets, with the cadence defined for each engagement.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "Sales representation can help you build relationships, validate demand, and develop revenue opportunities before committing to the cost and complexity of a full legal entity — and it can provide an evidence-based point at which to decide whether and when to build a direct India team. Representation works best when it is connected to a clear market, target customer, and route-to-market strategy.",
    related: [
      { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
      { label: "India Distributor & Partner Search", href: "/services/distributor-development" },
      { label: "India Market Entry", href: "/services/market-entry-strategy" },
    ],
    cta: {
      heading: "Get a Local India Sales Presence Without the Overhead of a Full Entity",
      supporting: "Build customer relationships, develop opportunities, and create commercial evidence before making a larger local investment.",
      label: "Explore India Sales Representation",
    },
    serviceType: "India Sales Representation",
  },
};

export const servicePageList = Object.values(servicePages).filter((s) => !s.hidden);
