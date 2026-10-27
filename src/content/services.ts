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

/** A sentence containing one inline link. */
export type InlineLink = { before: string; label: string; href: string; after: string };

export type ServicePage = {
  slug: string;
  eyebrow: string;
  meta: { title: string; description: string };
  h1: string;
  gradientWords: string[];
  intro: string[];
  /** Extra hero paragraph containing one inline link. */
  introCrossLink?: InlineLink;
  secondaryCtaLabel?: string;
  /** Hero image shown beside the intro on the service subpage. Drop the file at the given path. */
  heroImage?: { src: string; alt: string };
  whoFor?: { heading: string; intro: string; items: ServiceCard[] };
  whoNotFor?: { heading: string; intro: string; items: ServiceCard[] };
  coverage?: { heading: string; intro: string; items: ServiceCard[] };
  evidence?: { heading: string; intro?: string; items: ServiceCard[] };
  models?: { heading: string; intro: string; items: ServiceCard[] };
  decision?: { heading: string; body: string[]; bullets?: string[]; bodyAfter?: string[] };
  process?: { heading: string; body: string };
  editorial?: {
    eyebrow: string;
    heading: string;
    gradientWords: string[];
    body: string;
    bullets?: string[];
    bodyExtra?: string;
  };
  timeline?: { heading: string; intro?: string; steps: ServiceCard[]; durationNote?: string };
  comparisonTable?: {
    heading: string;
    intro?: string;
    columns: string[];
    rows: { label: string; values: string[] }[];
    footnote?: string;
    footnoteLink?: InlineLink;
  };
  example?: { heading: string; body: string[]; bullets?: string[] };
  followUp?: { heading: string; body: string[] };
  warningNote?: string;
  faqHeading?: string;
  faqIntro?: string;
  faqs: Faq[];
  closingNote: string;
  related?: ServiceRelatedLink[];
  cta: { heading: string; supporting: string; label: string };
  serviceType: string;
  /** Not part of the PDF content set — retained but excluded from primary nav/footer/hub. */
  hidden?: boolean;
};

export const servicesHubMeta = {
  title: "India Market Entry & Sales Services | IndiGTM",
  description:
    "Market research, entry strategy, distributor search, customer acquisition and sales representation for companies entering India.",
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
      title: "India Market Entry Strategy & Consulting | IndiGTM",
      description:
        "India market entry consulting for B2B and industrial exporters: choose your entry model, test demand with real buyers and build a pipeline.",
    },
    h1: "India Market Entry Strategy for Companies That Want Customers, Not Just a Plan",
    gradientWords: ["Customers", "Plan"],
    intro: [
      "Most India market entry strategy work ends with a slide deck. Ours is meant to end with buyer conversations. IndiGTM is an India market entry consulting team for B2B, engineering, industrial and manufacturing companies. We help you decide where to start, how to enter and who to talk to first, and then we stay involved to help you get meetings and build a real pipeline.",
      "If you are still asking “should we enter India at all?”, that is a perfectly good place to begin. If you are already in India and the pipeline is not moving, we can pick up from where you are.",
    ],
    secondaryCtaLabel: "Talk to an India Market Entry Expert",
    coverage: {
      heading: "What you will know by the end of the first phase",
      intro: "",
      items: [
        { title: "Where in India your product has the best chance of selling, and where it probably does not." },
        { title: "Which industries, regions, accounts and buyers to go after first." },
        { title: "How your pricing and positioning are likely to land with Indian buyers." },
        { title: "Which entry model fits your budget, timeline, appetite for risk and need for control." },
        { title: "What demand really looks like, based on conversations with target accounts and not desk research alone." },
        { title: "What your priorities should be for the next 12 months." },
      ],
    },
    decision: {
      heading: "Why India market entry often goes wrong",
      body: ["We see the same mistakes again and again. Almost none of them are about the product."],
      bullets: [
        "Starting without a clear first customer segment.",
        "Taking a global go-to-market plan and assuming it will work as is. Buying committees, procurement steps and price expectations in India are different.",
        "Choosing a distributor or agent because of who you know, rather than coverage, capability and fit.",
        "Underestimating how long enterprise and government-linked sales cycles can take.",
        "Treating India as one market. A buyer in Pune, one in Chennai and one in Delhi NCR can behave very differently.",
        "Paying for an office or staff before checking that anyone will buy.",
      ],
      bodyAfter: ["The fix is simple, if not always easy: reduce the uncertainty first, then increase the investment."],
    },
    timeline: {
      heading: "Our India market entry process, step by step",
      intro:
        "There is no single best way into India, so we work through five stages and match each decision to your product economics, sales complexity, budget, timeline and the level of control you want.",
      steps: [
        {
          title: "Market assessment",
          description:
            "We check whether real demand exists and where your opportunity is strongest, using market sizing, segmentation, competitor mapping and buyer behaviour. You get: a clear view of priority markets, key risks and whether to proceed, and where to start.",
        },
        {
          title: "Entry model selection",
          description:
            "We compare the realistic options for your business: a direct subsidiary, a distributor-led route, local sales representation, a joint venture or a mix. You get: a recommended entry model and the reasoning behind it.",
        },
        {
          title: "Market validation",
          description:
            "Before you scale spending, we test demand through structured conversations with defined target accounts. Surveys and desk research alone rarely tell you what a buyer will really do. You get: buyer feedback and evidence you can use to make the entry decision.",
        },
        {
          title: "India GTM planning",
          description:
            "Once the opportunity and entry model are clear, we turn the findings into an operating plan: ideal customer profile, buyer personas, positioning, pricing approach, channel structure and priority accounts. You get: a 12-month India plan your team can run.",
        },
        {
          title: "Market execution",
          description:
            "A strategy only matters once it reaches the market. We can stay on for customer and distributor outreach, meeting generation, account engagement and reporting against agreed milestones. You get: active market development and a pipeline you can measure, within the scope you agree with us.",
        },
      ],
      durationNote:
        "How long does it take? Initial market assessment and validation usually take 6–10 weeks. Building a working revenue pipeline after that generally takes another 6–12 months, depending on the entry model, deal size, industry and sales-cycle length. These are indicative timelines, not guarantees.",
    },
    comparisonTable: {
      heading: "Which India entry model is right for your business?",
      intro:
        "Distributor, direct, joint venture or something in between? The right model depends on your product, who buys it, how long the sale takes, how much you can invest upfront and how much control you need.",
      columns: ["Entry model", "Speed", "Upfront cost", "Control", "Often a fit when"],
      rows: [
        {
          label: "Direct subsidiary",
          values: ["Slower", "Higher", "High", "You are committing to India long term and want full control of customers and brand."],
        },
        {
          label: "Distributor-led",
          values: ["Faster", "Lower", "Lower / shared", "Your product sells through channels, or you need regional coverage and local stock quickly."],
        },
        {
          label: "Sales representation",
          values: ["Fast", "Lower", "Medium", "You want to validate demand and cover key accounts before setting up an entity."],
        },
        {
          label: "Joint venture",
          values: ["Slower", "Shared", "Shared", "You need a local partner for capital, licences, manufacturing or market access."],
        },
        { label: "Hybrid", values: ["Medium", "Medium", "Mixed", "Different regions or segments need different routes."] },
      ],
      footnoteLink: {
        before:
          "A common pattern is to start with sales representation or a distributor in one region, learn what works, and decide on an entity once there is real demand to support it. If a distributor is part of your plan, see our guide to ",
        label: "distributor partner search in India",
        href: "/services/distributor-development",
        after: ".",
      },
    },
    example: {
      heading: "What does it cost to enter India?",
      body: [
        "Costs vary a lot, so we would rather explain what drives them than quote a figure that does not fit you. The main factors are:",
      ],
      bullets: [
        "The entry model you choose, and whether you need a legal entity.",
        "How many regions and customer segments you target at once.",
        "How much local hiring, travel and on-the-ground support you need.",
        "Certification, import and compliance requirements for your product.",
        "The length of your sales cycle, which decides how long you fund the pipeline before revenue arrives.",
        "How much of the work you want us to handle and how much your own team will do.",
      ],
    },
    whoFor: {
      heading: "Who this is for",
      intro:
        "IndiGTM works mostly with B2B, engineering, industrial and manufacturing companies, where products are technical, several people are involved in each purchase and the right channel makes a big difference. This service is a good fit if you:",
      items: [
        { title: "Have a product that sells well elsewhere and want to know whether India is next." },
        { title: "Are already in India but not getting the pipeline you expected." },
        { title: "Need to choose between direct sales, distributors, representation or a mix." },
        { title: "Want help finding the right Indian customers or partners." },
        { title: "Want local execution without building a large India team straight away." },
      ],
    },
    faqHeading: "India market entry: common questions",
    faqIntro: undefined,
    faqs: [
      {
        q: "How long does India market entry take?",
        a: "Initial market assessment and validation usually take 6–10 weeks. Building a working revenue pipeline after that generally takes another 6–12 months, depending on your entry model, deal size, industry and how long buyers in your sector take to decide. Those are indicative timelines, not promises.",
      },
      {
        q: "Do I need a legal entity to enter India?",
        a: "Not always. Many companies begin by selling through a distributor or a local representative and do not need an entity on day one. A wholly owned subsidiary, a branch or liaison office, or a joint venture become relevant when you want to invoice directly, hire locally or have more control. The right route depends on your sector, the foreign investment rules that apply to it and your tax position, so speak to a chartered accountant or lawyer before you decide. We can help you work out whether you need an entity yet, but we do not replace that advice.",
      },
      {
        q: "How much does India market entry cost?",
        a: "It depends on scope, so we would rather not quote a number that does not fit your situation. The main drivers are the entry model, how many regions you target, how much local execution you want us to handle and how long your sales cycle runs. A short call is usually enough for us to give you a realistic ballpark.",
      },
      {
        q: "Should I use a distributor or sell directly in India?",
        a: "It depends on your product. Distributors give you speed, regional coverage and lower fixed costs, but you share control and margin. Selling direct gives you control and customer insight, but takes more investment and time. Many companies end up with a hybrid: a distributor in some regions or segments and direct coverage for key accounts. Your deal size, how technical the sale is and how much after-sales support buyers expect usually decide it.",
      },
      {
        q: "What are the best market entry strategies for India?",
        a: "There is no single best strategy. The main options are selling through distributors, using local sales representation, setting up a subsidiary, forming a joint venture or combining two of these. A lower-priced, higher-volume product often suits a distributor. A technical, high-value product with a long sales cycle may need direct involvement or a hybrid. The best strategy is the one that fits your economics, timeline and need for control, and that you have tested with real buyers before committing.",
      },
      {
        q: "Can you help us validate India before we invest heavily?",
        a: "Yes, and we would encourage it. Validation usually means structured conversations with defined target accounts, plus a look at competitors, pricing and channel options, so you decide based on what buyers say and not on assumptions.",
      },
      {
        q: "What industries does IndiGTM specialise in?",
        a: "B2B, engineering, industrial and manufacturing companies. These are sectors where products are technical, several people take part in the buying decision and the right channel partner makes a real difference.",
      },
      {
        q: "What happens after the initial assessment?",
        a: "You will have a clear recommendation on where to focus and how to enter. From there you can take the plan and run with it internally, or ask us to stay on for customer and distributor outreach, meetings and pipeline reporting against agreed milestones.",
      },
    ],
    closingNote:
      "After reading this page, the visitor should be able to answer six questions without contacting IndiGTM first: What does IndiGTM do? Is it relevant to my company? What problem does it solve? How does the engagement work? What will I get from it? What should I do next? The page should leave the visitor with one clear idea: “I can use IndiGTM to reduce uncertainty about entering India, validate the opportunity, choose the right way to enter, and get help executing the plan.”",
    related: [
      { label: "India market research", href: "/services/market-research" },
      { label: "India GTM strategy", href: "/services/india-gtm-strategy" },
      { label: "India customer acquisition", href: "/services/india-customer-acquisition" },
      { label: "Distributor and partner search", href: "/services/distributor-development" },
      { label: "India sales representation", href: "/services/india-sales-representation" },
    ],
    cta: {
      heading: "Ready to plan your India market entry?",
      supporting:
        "You do not need another strategy deck gathering dust. You need to know where the opportunity is, who to target, how to reach them and how to execute. Tell us about your product and your India plans, and we will tell you honestly what we think the first step should be.",
      label: "Get My India Entry Roadmap",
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
    closingNote:
      "The right model rarely stays fixed forever — most brands revisit this decision as volume grows, as new regions come into scope, or as a category matures from “testing demand” to “defending market position.” Getting the starting model right, and naming the conditions under which you'd reconsider it, is what makes that later revisit a planned step rather than a scramble.",
    related: [
      { label: "Distributor partner search in India", href: "/services/distributor-development" },
      { label: "India market entry strategy", href: "/services/market-entry-strategy" },
    ],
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
      title: "Distributor Partner Search in India | IndiGTM",
      description:
        "Find and vet distributors in India. Partner identification, due diligence and a qualified shortlist of 5–15 candidates per region for exporters.",
    },
    h1: "India Distributor Identification and Partner Search for Exporters",
    gradientWords: ["Partner", "Search"],
    intro: [
      "The wrong distributor can block a territory for years. That is why distributor partner identification in India is less about the size of a contact list and more about finding companies that can, and want to, sell your product. IndiGTM runs distribution partner search in India for exporters and manufacturers. We find candidates, check whether they can really sell and support your product, and set up meetings with the ones worth your time.",
    ],
    coverage: {
      heading: "What you get from the engagement",
      intro: "",
      items: [
        { title: "A map of distributor coverage across your priority regions." },
        { title: "A qualified shortlist matched to your product and target customer." },
        { title: "An assessment of customer overlap, technical capability, sales capacity and conflicts of interest." },
        { title: "A commercial-fit review covering margins, exclusivity, volumes and payment terms." },
        { title: "Structured outreach and first-round qualification calls." },
        { title: "Support at meetings with shortlisted candidates." },
        { title: "Due-diligence support, including red-flag checks." },
        { title: "Onboarding help once you have chosen a partner." },
      ],
    },
    decision: {
      heading: "Distributor partner identification in India",
      body: [
        "We build the candidate list from your product category, target industries and the regions that matter to you. That means market mapping and direct conversations across the industry, not just copying names from a generic directory.",
        "India's distribution landscape is regional. A strong distributor in Maharashtra may have no real reach in Tamil Nadu or Delhi NCR. We map each candidate's coverage against your priority markets so you can see where one partner is enough and where you may need a second.",
      ],
    },
    process: {
      heading: "Distribution partner search: from a long list to a shortlist",
      body: "A long list is easy to produce. A shortlist you can act on takes more work. We contact candidates, ask the practical questions (what they already sell, who their customers are, how big the sales team is) and narrow the field to the ones that fit. Depending on category and territory, we typically present 5–15 qualified candidates per priority region before you go deeper with any of them.",
    },
    editorial: {
      eyebrow: "Qualification & fit",
      heading: "Vetting and due diligence",
      gradientWords: ["due", "diligence"],
      body: "Before you sign anyone, we assess whether the partner can actually sell and support your product. We look at:",
      bullets: [
        "Existing product lines, and any that compete with yours.",
        "Customer overlap with your target buyers.",
        "Sales team capacity and technical ability.",
        "After-sales service, warehousing and logistics, where your product needs them.",
        "Financial strength to invest in a new principal.",
        "Experience representing comparable foreign companies.",
      ],
      bodyExtra:
        "We also support reference checks and business verification, and flag red flags early: legal disputes, financial instability or conflicting product lines.",
    },
    example: {
      heading: "General trade and modern trade distribution in India",
      body: [
        "“General trade” usually refers to India's traditional network of independent wholesalers, stockists, dealers and small retailers. “Modern trade” covers organised chains, large-format buyers and e-commerce. For many B2B and industrial products the equivalent question is whether you reach customers through regional stockists and dealers, direct to large enterprise accounts, or both.",
        "The right mix depends on your product and who buys it. A consumable or spare part bought on short notice may rely on dense dealer coverage. A high-value system sold to a few large plants may need a technical partner with strong key-account relationships. We help you work out which model fits, then find partners who operate that way.",
      ],
    },
    comparisonTable: {
      heading: "What a distributor shortlist looks like",
      intro:
        "Each shortlisted candidate comes with a short profile so you can compare partners side by side. A typical profile covers:",
      columns: ["Section", "What it tells you"],
      rows: [
        { label: "Company overview", values: ["Size, ownership, years in business, locations."] },
        { label: "Territory coverage", values: ["States and cities covered, and where gaps remain."] },
        { label: "Product lines", values: ["Brands carried, and any conflicts with your product."] },
        { label: "Customer fit", values: ["Industries served and overlap with your target buyers."] },
        { label: "Sales and technical capacity", values: ["Team size, technical skills, after-sales support."] },
        { label: "Infrastructure", values: ["Warehousing, logistics and service capability."] },
        { label: "Commercial expectations", values: ["Margin, exclusivity, volume and payment-term expectations."] },
        { label: "Our assessment", values: ["Strengths, risks and a recommended next step."] },
      ],
    },
    timeline: {
      heading: "How the search works, step by step",
      steps: [
        { title: "Brief", description: "We agree your product, target customers, priority regions and the kind of partner you want." },
        { title: "Map", description: "We identify distributors and partners in those regions and check their coverage." },
        { title: "Qualify", description: "Outreach and calls to confirm interest, fit and capability." },
        { title: "Shortlist", description: "You receive profiles and our assessment of the strongest candidates." },
        { title: "Meet", description: "We arrange and join first meetings, with local business context where it helps." },
        { title: "Verify and onboard", description: "Reference checks, red-flag review and support after you choose a partner." },
      ],
    },
    followUp: {
      heading: "Already have a distributor in India?",
      body: [
        "If a current distributor is underperforming, we can review their coverage, activity, customer overlap and product conflicts, and compare them with alternatives. That helps you decide whether to coach, add a second partner or make a change.",
      ],
    },
    faqHeading: "Distributor search in India: common questions",
    faqIntro: undefined,
    faqs: [
      {
        q: "What is the difference between distributor identification and partner search?",
        a: "Identification is finding who is out there and could work. Partner search goes further: we contact candidates, qualify them and narrow the list through calls and meetings. We do both, so you get a shortlist and not just a list of names.",
      },
      {
        q: "How many distributor candidates do you typically shortlist?",
        a: "Depending on category and territory needs, engagements typically present 5–15 qualified candidates per priority region before deeper evaluation.",
      },
      {
        q: "Can you assess an existing distributor that is underperforming?",
        a: "Yes. We can review their coverage, activity, customer overlap and product conflicts, and benchmark them against other options, so you can decide whether to support, supplement or replace them.",
      },
      {
        q: "Do you negotiate the distributor agreement?",
        a: "We give guidance on commercial terms and agreement structure, such as margins, exclusivity, minimum volumes and payment terms, and we can join early discussions. Contract drafting and legal review should come from your own lawyer.",
      },
      {
        q: "How long does distributor search take?",
        // PDF asks to confirm the range; 8–14 weeks is carried over from the previous copy.
        a: "Most engagements take 8–14 weeks from initial mapping to a signed agreement. Timing depends on how many regions and product categories are in scope and how quickly shortlisted partners respond.",
      },
      {
        q: "Do you only look for distributors?",
        a: "No. Depending on your product, we also search for channel partners, agents and strategic partners. The aim is the same: find the organisation with the capability and the incentive to sell your product well.",
      },
    ],
    closingNote:
      "A distributor saying “yes” is not the same as a distributor being capable of selling your product. Our process looks at market coverage, customer fit, capability, commercial alignment, and the ability to support the relationship after signing.",
    related: [
      { label: "India market entry strategy", href: "/services/market-entry-strategy" },
      { label: "India GTM strategy", href: "/services/india-gtm-strategy" },
      { label: "Sales representation without an entity", href: "/services/india-sales-representation" },
      { label: "India industrial market entry", href: "/industries/industrial" },
    ],
    cta: {
      heading: "Find distributors who can actually sell your product in India",
      supporting:
        "Tell us what you sell and where you want to sell it. We will tell you what kind of partner is likely to work and what a realistic search looks like.",
      label: "Request a Distributor Shortlist",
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
      title: "Market Research for Exporters in India | IndiGTM",
      description:
        "Understand demand, competitors and pricing before you enter India. Practical market research built around your product and buyers.",
    },
    h1: "India Market Research for Exporters: Find Out Where You Can Actually Win",
    gradientWords: ["Actually", "Win"],
    intro: [
      "Good India strategy starts with evidence. IndiGTM does market research for exporters and manufacturers who want to know how big the opportunity is, where demand is concentrated, who buys, how competitors are positioned and whether their product can realistically win.",
      "You will not get a generic market report. We build the picture around your product, your target customer and your entry plans, so you can decide where to focus before you commit time and money.",
    ],
    coverage: {
      heading: "Market research for exporters: what we cover",
      intro: "Every project is shaped by the decision you need to make. Most include some or all of the following:",
      items: [
        {
          title: "Market sizing",
          description:
            "The addressable market for your product category, built from industry data, import and export patterns, procurement volumes and comparable markets, then split by region, segment and use case.",
        },
        {
          title: "Segmentation",
          description:
            "Which buyers are most likely to convert first, based on region, company maturity, procurement style and price sensitivity.",
        },
        {
          title: "Industry analysis",
          description:
            "Growth, regulation, import dependence, local manufacturing capability, and whether the industry is truly open to a foreign supplier.",
        },
        {
          title: "Competitor mapping",
          description:
            "Domestic and international competitors, plus the substitutes buyers might choose instead, with pricing, positioning and distribution.",
        },
        {
          title: "Buyer research",
          description:
            "Conversations with buyers and industry people about purchase criteria, budgets, decision makers and objections.",
        },
        {
          title: "Opportunity assessment",
          description:
            "A realistic view of what is reachable in the first 12–24 months, the main risks and what to do next.",
        },
      ],
    },
    decision: {
      heading: "What you receive",
      body: [],
      bullets: [
        "A written opportunity assessment with priorities, risks and recommended next steps.",
        "A segment and region shortlist showing where to start.",
        "A competitor and pricing benchmark.",
        "A summary of buyer feedback, including the objections you should expect.",
        "A realistic view of year-one and year-three revenue potential, with the evidence behind it.",
      ],
    },
    faqHeading: "Questions about India market research",
    faqIntro: undefined,
    faqs: [
      {
        q: "How is India market research different from a generic market report?",
        a: "Generic reports describe a market in broad strokes. Ours is built around your product and target customer, splits the opportunity by how buyers actually behave, and ends with a decision-ready assessment instead of a pile of data.",
      },
      {
        q: "How long does India market research take?",
        // PDF asks to confirm the range; 4–6 weeks is carried over from the previous copy.
        a: "Most projects take 4–6 weeks. The timing depends on how many industries and regions are in scope and how many buyer conversations you want us to run.",
      },
      {
        q: "Can you research a niche industrial product?",
        a: "Yes. Niche categories are often where tailored research matters most, because published reports rarely cover them in useful detail. We lean more on trade data, supplier and buyer conversations and competitor checks.",
      },
      {
        q: "Do you provide ongoing market data?",
        // PDF: confirm the refresh offer before publishing.
        a: "Our research is project-based and built around a specific decision. If you need periodic updates, we can scope a refresh.",
      },
    ],
    closingNote:
      "Off-the-shelf reports describe India in general terms. Our research starts with your product and commercial objective, segments the market around buying behavior, adds customer and stakeholder insight where needed, and ends with an actionable opportunity assessment designed to support the decisions that come next: market entry, GTM strategy, channel selection, and customer acquisition.",
    related: [
      { label: "Market entry in India", href: "/services/market-entry-strategy" },
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "Selling industrial equipment in India", href: "/industries/industrial" },
      { label: "Explore Industries", href: "/industries" },
    ],
    cta: {
      heading: "Get a fact-based view of your India opportunity before you invest",
      supporting: "Know where the opportunity is, what could stop you winning and what evidence supports your next step.",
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
      title: "India Go-To-Market Strategy for B2B Exporters | IndiGTM",
      description:
        "Build an India go-to-market strategy around real buyer behaviour: ICP, positioning, pricing, channels and a 90-day launch plan.",
    },
    h1: "India Go-To-Market Strategy Built Around How Indian Buyers Actually Buy",
    gradientWords: ["Go-To-Market", "Buy"],
    intro: [
      "A go-to-market strategy that works at home often does not travel well to India. IndiGTM builds an India go-to-market strategy around your ideal customers, how they buy, how you position and price, which channels you use and what your first 90 days should look like. It is a sales and channel plan your team can pick up and run.",
    ],
    introCrossLink: {
      before: "Still deciding whether and how to enter? Start with ",
      label: "India market entry strategy",
      href: "/services/market-entry-strategy",
      after: ". Already decided? This is the next step.",
    },
    comparisonTable: {
      heading: "Market entry or GTM strategy: which do you need?",
      columns: ["", "India market entry strategy", "India GTM strategy"],
      rows: [
        {
          label: "The question",
          values: ["Should we enter India, where, and through which route?", "How do we win customers now that we are going in?"],
        },
        {
          label: "Main outputs",
          values: [
            "Opportunity view, entry model recommendation, validation evidence.",
            "ICP, buyer personas, messaging, pricing, channel plan, 90-day launch plan.",
          ],
        },
        {
          label: "Best when",
          values: [
            "You are still deciding or comparing routes.",
            "You have chosen a route, or are already in India and not getting traction.",
          ],
        },
      ],
    },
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
    faqHeading: "Questions about India GTM strategy",
    faqIntro: undefined,
    faqs: [
      {
        q: "How is an India GTM strategy different from our global GTM strategy?",
        a: "It starts from Indian buyer behaviour, procurement norms, price sensitivity, competition and channel structures, instead of adapting a global template and hoping the assumptions hold. Often the ideal customer in India is not the one you sell to at home.",
      },
      {
        q: "Do you build the GTM strategy and help execute it?",
        a: "Yes. Some clients take the plan and run it with their own team. Others ask us to stay involved through customer and distributor outreach, meetings and pipeline reporting. You choose.",
      },
      {
        q: "How long does an India GTM strategy take?",
        // PDF asks to confirm the range; 4–8 weeks is carried over from the previous copy.
        a: "A full ICP-to-launch-plan engagement typically takes 4–8 weeks. It depends on how many segments and regions are in scope and whether market research already exists.",
      },
      {
        q: "Can you build a GTM strategy for an early-stage India entry?",
        a: "Yes. For early-stage entries we usually keep the plan focused on one or two segments and a small set of priority accounts, so you can learn quickly before spreading resources.",
      },
    ],
    closingNote:
      "The advantage of an India-specific GTM strategy is not simply localization of language or messaging. It is making commercial decisions around how Indian buyers, procurement teams, channels, and competitors actually operate. Where required, the strategy can move directly into customer acquisition, distributor search, or sales representation so the plan does not remain unused.",
    related: [
      { label: "India market entry consulting", href: "/services/market-entry-strategy" },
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
    closingNote:
      "A generic lead-generation agency can create activity without understanding which Indian accounts are relevant or how buying decisions are made. IndiGTM connects market knowledge, account selection, buyer research, and outbound execution.",
    related: [
      { label: "Go-to-market strategy for India", href: "/services/india-gtm-strategy" },
      { label: "How to enter India", href: "/services/market-entry-strategy" },
      { label: "Local sales representation in India", href: "/services/india-sales-representation" },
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
        "Local sales representation in India: buyer meetings, lead follow-up and pipeline reporting on your behalf, without setting up an entity.",
    },
    h1: "Build a Local India Sales Presence Without Setting Up a Full Entity",
    gradientWords: ["Local", "Entity"],
    intro: [
      "Not every company is ready to hire an India team or register a legal entity on day one. Our India sales representation service gives you a local presence that attends customer meetings, follows up leads, supports your distributors and tracks your pipeline, while your core team keeps control of strategy. It is also a practical way to gather real commercial evidence before you decide whether to invest in a direct operation.",
    ],
    coverage: {
      heading: "What sales representation in India includes",
      intro: "",
      items: [
        { title: "A local representative acting for your company in relevant commercial conversations." },
        { title: "Early-stage sales development: qualifying inbound and outbound interest and running discovery calls." },
        {
          title:
            "Customer meetings: scheduling, preparation, attendance and follow-up. Where it makes sense, we lead the first meetings.",
        },
        { title: "Distributor and partner management: regular contact, performance tracking and problem solving." },
        { title: "Opportunity tracking through defined sales stages, with clear next steps." },
        { title: "Regular reports on meetings, pipeline, partner activity and progress against agreed targets." },
      ],
    },
    timeline: {
      heading: "How an engagement works",
      steps: [
        {
          title: "Scope and targets",
          description: "We agree your priority accounts, regions, products and what success looks like.",
        },
        {
          title: "Onboarding",
          description: "We learn your product, pricing and sales materials, and agree who decides what.",
        },
        {
          title: "In-market activity",
          description: "Outreach, meetings, site visits and events, with you kept informed and involved in strategic decisions.",
        },
        { title: "Reporting", description: "Structured updates on a cadence that suits your management team." },
        {
          title: "Review",
          description:
            "At agreed points we look at the evidence together and decide whether to continue, expand or move to a direct team.",
        },
      ],
    },
    decision: {
      heading: "When this works well",
      body: [
        "Sales representation suits companies that want to test India before building a team, need help bridging time-zone, language and business-culture gaps, or already have distributors that need closer day-to-day support. It is less suited to companies that already have a large, active India team.",
      ],
    },
    faqHeading: "Questions about India sales representation",
    faqIntro: undefined,
    faqs: [
      {
        q: "Is sales representation the same as hiring an employee in India?",
        a: "No. Representation is a service relationship. You get local presence and execution without directly employing staff or immediately setting up an entity.",
      },
      {
        q: "Can sales representation become a direct India team later?",
        // PDF: confirm and describe any handover support offered.
        a: "Yes, and for many companies that is the plan. The pipeline, relationships and market knowledge built during representation carry over when you move to a direct operation.",
      },
      {
        q: "What industries do you represent?",
        a: "B2B, engineering, industrial and manufacturing companies, particularly those with technical products and longer, multi-stakeholder sales cycles.",
      },
      {
        q: "How is progress reported?",
        a: "You receive structured updates covering meetings held, pipeline, partner activity and progress against agreed targets. The reporting rhythm is set around how your management team works.",
      },
    ],
    closingNote:
      "Sales representation can help you build relationships, validate demand, and develop revenue opportunities before committing to the cost and complexity of a full legal entity — and it can provide an evidence-based point at which to decide whether and when to build a direct India team. Representation works best when it is connected to a clear market, target customer, and route-to-market strategy.",
    related: [
      { label: "India Customer Acquisition", href: "/services/india-customer-acquisition" },
      { label: "Distribution partner search in India", href: "/services/distributor-development" },
      { label: "Entering the Indian market", href: "/services/market-entry-strategy" },
    ],
    cta: {
      heading: "Get a local India sales presence without the overhead of a full entity",
      supporting: "Build customer relationships and create commercial evidence before you make a bigger local investment.",
      label: "Explore India Sales Representation",
    },
    serviceType: "India Sales Representation",
  },
};

export const servicePageList = Object.values(servicePages).filter((s) => !s.hidden);
