import type { Faq } from "@/content/services";

export const homepageMeta = {
  title: "India Market Entry Consulting & Sales Execution | IndiGTM",
  description:
    "A Pune-based India market entry team for B2B, engineering and industrial companies. Market research, GTM strategy, distributor search and local sales support.",
  ogTitle: "Enter India with a clear plan and real buyers",
  ogDescription:
    "We help international B2B and industrial companies work out if India makes sense, where to start, and who to talk to. Then we do the groundwork with you.",
  heroImageAlt: "International business executive reviewing an India market-entry and sales roadmap",
};

export const hero = {
  eyebrow: "For international B2B, engineering, industrial & manufacturing companies",
  heading: "India Market Entry Consulting That Gets You in Front of Real Buyers",
  subhead:
    "Setting up in India is one thing. Getting buyers to take your call is another. We’re a Pune-based team that helps international B2B, engineering, industrial and manufacturing companies work out whether India makes sense, where to start and who to talk to. Then we stay and do the groundwork with you.",
  primaryCta: "Book a Free India Market Call",
  secondaryCta: "Take the India GTM Assessment (5 minutes)",
  smallPrint: "Free 30-minute call. No obligation. We’ll schedule it in your time zone.",
};

export const trustStatements = [
  { title: "Know the market", description: "Understand it before you commit serious money." },
  { title: "Find the right buyers", description: "Know exactly who to target, and why." },
  { title: "Pick the right route", description: "Direct, through partners, or both, based on how your product really sells." },
  { title: "Work locally", description: "Get in front of the right customers and partners." },
  { title: "See real progress", description: "Track meetings and pipeline, not activity." },
];

// Indian states removed: there are no state pages to link them to.
export const marqueeChips = [
  "B2B",
  "Engineering",
  "Industrial",
  "Manufacturing",
  "North America",
  "Europe",
  "Asia Pacific",
  "Middle East",
];

// Statistics intentionally omitted until sourced figures are confirmed.
export const whyIndia = {
  eyebrow: "Why India",
  heading: "Why so many companies are looking at India",
  body: "India is one of the few large markets still adding industrial and infrastructure capacity at speed. That’s the opportunity.",
  // Phrases of `body` given the accent gradient in the statement.
  highlights: ["industrial and infrastructure capacity", "at speed"],
  bridge: "A big market isn’t the same as an easy one. Here’s why.",
  // Restates the body sentence as four signals; no figures until sourced statistics are confirmed.
  signals: [
    { title: "Scale", description: "One of the few large markets still expanding its base." },
    { title: "Industrial capacity", description: "New production capacity is still being added." },
    { title: "Infrastructure", description: "Infrastructure capacity is still being built out." },
    { title: "Pace", description: "It’s happening at speed, not gradually." },
  ],
};

export const problemSection = {
  eyebrow: "The real problem",
  heading: "Entering India Isn’t the Same as Winning in India",
  body: [
    "Setting up an entity, hiring someone local or signing a distributor gives you a presence. It doesn’t give you customers.",
    "We see companies spend months chasing the wrong accounts, the wrong partners or the wrong channel before they realise it. Different industries, regions and buyers all work differently, and a strong product can stall for reasons that have nothing to do with the product.",
    "We help you avoid that. We point your India budget at the opportunities most likely to turn into revenue.",
  ],
  // Restates the first two paragraphs as a side-by-side contrast.
  contrast: {
    presence: { label: "Gives you a presence", items: ["An Indian entity", "A local hire", "A signed distributor"] },
    customers: { label: "Wins you customers", items: ["The right accounts", "The right partners", "The right channel"] },
  },
};

export const questionsSection = {
  heading: "The Questions We Help You Answer",
  intro:
    "We work mainly with international B2B, engineering, industrial and manufacturing companies. Your products are technical, several people are involved in every buying decision, and sales cycles are long. If that sounds like you, these are probably the questions on your desk:",
  items: [
    {
      question: "Which market should we enter first?",
      answer: "We compare regions and segments so you can start where the opportunity is strongest.",
      link: { label: "India Market Research", href: "/services/market-research" },
    },
    {
      question: "Which industries and accounts fit us best?",
      answer: "We build a shortlist of target sectors and named accounts, with reasons.",
      link: { label: "India Market Research", href: "/services/market-research" },
    },
    {
      question: "Who actually makes and influences the buying decision?",
      answer: "We map the engineers, procurement teams, consultants and owners who shape a purchase.",
      link: { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
    },
    {
      question: "Which route to market will work for our product?",
      answer: "We test direct, partner and hybrid models against how your product is really bought.",
      link: { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
    },
    {
      question: "Should we sell direct, through partners, or both?",
      answer: "We lay out the trade-offs in control, margin and speed so you can decide with confidence.",
      link: { label: "India Market Entry Strategy", href: "/services/market-entry-strategy" },
    },
    {
      question: "How do we get qualified meetings and a pipeline we can repeat?",
      answer: "We find the right accounts and partners and run focused outreach that starts real conversations.",
      link: { label: "India Customer & Partner Acquisition", href: "/services/india-customer-acquisition" },
    },
    {
      question: "How do we run things locally without losing control?",
      answer: "Our local team represents you and reports back on what is happening, so you stay in charge.",
      link: { label: "India Sales Representation", href: "/services/india-sales-representation" },
    },
  ],
  cta: {
    title: "Not sure which question comes first?",
    text: "The 5-minute India GTM Assessment points you to the right starting place.",
    label: "Take the India GTM Assessment",
    href: "#assessment",
  },
};

export const pillarsOverview = {
  eyebrow: "What we do",
  heading: "Everything You Need to Build Your India Business",
  intro:
    "Market research, strategy, partner search and local sales usually sit with different providers, and things get lost between them. We do all four under one roof, so the plan you approve is the plan that gets carried out.",
  items: [
    {
      title: "India Market Entry Strategy",
      href: "/services/market-entry-strategy",
      description:
        "Decide where to enter, which route to take and what to do first. We lay out your options, the trade-offs and a recommended path.",
    },
    {
      title: "India Market Research",
      href: "/services/market-research",
      description:
        "Find out where the opportunity is before you spend heavily. We look at market potential, segments, competitors and how customers buy.",
    },
    {
      title: "India GTM Strategy",
      href: "/services/india-gtm-strategy",
      description:
        "Turn what you’ve learned into a plan you can follow. We define your ideal customer, buyer personas, positioning, pricing approach and channel strategy.",
    },
    {
      title: "India Customer & Partner Acquisition",
      href: "/services/india-customer-acquisition",
      description:
        "Get in front of the right organisations. We identify target accounts and run focused outreach that leads to real meetings.",
    },
    {
      title: "India Distributor & Partner Search",
      href: "/services/distributor-development",
      description: "Find and vet distributors and channel partners before you commit to them.",
    },
    {
      title: "India Sales Representation",
      href: "/services/india-sales-representation",
      description:
        "Have people on the ground without setting up an entity. We handle local representation, pipeline, account follow-up and reporting.",
    },
  ],
};

// Step timings omitted until confirmed.
export const processSection = {
  eyebrow: "How it works",
  heading: "A Practical Path From “Not Sure About India” to Real Revenue",
  intro:
    "Five steps. Most companies don’t need all of them at once, and we’ll tell you honestly which ones you need.",
  steps: [
    { title: "Discover", description: "We learn about your business, product, goals and what you already have in India." },
    {
      title: "Diagnose",
      description:
        "We assess market attractiveness, customer fit, competition and your route-to-market options. You get a shortlist of segments worth pursuing.",
    },
    {
      title: "Design",
      description:
        "We build your India plan around the right customers, positioning, channels and partners. You get a clear set of priorities.",
    },
    {
      title: "Activate",
      description:
        "We approach target customers and partners, set up meetings and work on live opportunities with you, on the ground.",
    },
    {
      title: "Scale",
      description:
        "We look at what’s working, strengthen the pipeline and expand the channels that perform, so growth becomes repeatable.",
    },
  ],
};

export const engagementOptions = {
  heading: "Where most companies start",
  intro: "There’s no single way into India, so we start from where you are.",
  // Descriptions use [label](/href) inline links.
  items: [
    {
      title: "Not sure India is right yet?",
      description: "Start with [India market research](/services/market-research) to see where the real opportunity is.",
    },
    {
      title: "Ready to plan the move?",
      description:
        "Our [India market entry strategy](/services/market-entry-strategy) work helps you choose where to enter and which route to take.",
    },
    {
      title: "Need local partners?",
      description:
        "We run [distributor and partner search in India](/services/distributor-development) and vet candidates before you commit.",
    },
    {
      title: "Want people on the ground?",
      description:
        "Our [India sales representation](/services/india-sales-representation) gives you a local presence without setting up an entity.",
    },
    {
      title: "Already in India but stuck?",
      description:
        "Our [India GTM strategy](/services/india-gtm-strategy) work rebuilds your sales and channel plan around how Indian buyers actually buy.",
    },
  ],
  closing: "Still not sure which one fits? Take the 5-minute India GTM Assessment and we’ll point you to the right starting place.",
  closingCta: { label: "Take the India GTM Assessment", href: "#assessment" },
};

export const industriesSection = {
  eyebrow: "Industries",
  heading: "India Expertise for Technical B2B Markets",
  intro:
    "We work with companies whose products are technical, whose buyers include several decision-makers, and where the right channel makes a big difference. We don’t use a generic India playbook. We build the plan around your product and your buyers.",
};

export const internationalReach = {
  eyebrow: "International reach",
  heading: "Your Company Can Be Global. Your India Plan Needs to Be Local.",
  intro:
    "We work with companies from North America, Europe, Asia Pacific and the Middle East. Wherever you’re based, the goal is the same: understand India, reach the right buyers and get things moving on the ground. We schedule calls in your time zone.",
};

export const whyIndiGTM = {
  eyebrow: "Why IndiGTM",
  statement: "Not Just Advice. Not Just a Distributor. Not Just Lead Generation.",
  supporting: [
    "India growth often falls apart in the gaps. One firm does the research, another writes the strategy, a distributor takes the product, and nobody owns the result. Or a company is handed a plan and left to carry it out alone.",
    "We keep it together, so the research feeds the strategy, the strategy points at real buyers, and the buyers turn into a pipeline you can see.",
  ],
  bullets: [
    { title: "Research that leads to action.", description: "Every finding ends in a decision about who to approach and how." },
    {
      title: "Strategy tied to real buyers.",
      description: "Your target account list comes straight from the customer profile we define together.",
    },
    { title: "Partner search that leads to sales.", description: "We help partners start selling, not just sign an agreement." },
    {
      title: "Local sales you can measure.",
      description: "You see meetings, opportunities and pipeline, not a report on activity.",
    },
  ],
  closing: "One India-focused team from first question to first order.",
  comparison: {
    caption: "How we compare with typical alternatives",
    note: "Typical offerings by type of provider.",
    columns: ["Research firm", "Distributor", "Lead-gen agency", "IndiGTM"],
    rows: [
      { label: "Market research", values: ["Yes", "Rarely", "No", "Yes"] },
      { label: "India GTM strategy", values: ["Sometimes", "No", "No", "Yes"] },
      { label: "Partner search and vetting", values: ["No", "Own network only", "No", "Yes"] },
      { label: "Local sales support", values: ["No", "Yes, for their own range", "Outreach only", "Yes"] },
      { label: "Reporting on pipeline", values: ["No", "Varies", "Leads only", "Yes"] },
    ],
  },
};

// Titled "How we measure progress" until real client results and case studies can be published.
export const proofSection = {
  eyebrow: "Progress",
  heading: "How We Measure Progress",
  intro:
    "We measure India expansion by business progress, not by how busy everyone looks. These are the measures we track and report to every client.",
  items: [
    { title: "Target accounts identified" },
    { title: "Qualified conversations started" },
    { title: "Customer meetings secured" },
    { title: "Partners identified and onboarded" },
    { title: "Opportunities developed" },
    { title: "Pipeline generated" },
  ],
};

export const assessment = {
  eyebrow: "Assessment",
  heading: "How Ready Is Your Company for India?",
  intro:
    "Before you spend more time or money, find out how prepared you really are. The India GTM Assessment takes about five minutes and gives you a readiness score in four areas:",
  categories: [
    { title: "Market fit", question: "Does your product suit Indian buyers?" },
    { title: "Market readiness", question: "Do you know enough about the market to commit?" },
    { title: "Channel readiness", question: "Do you have a route to the customer?" },
    { title: "Sales readiness", question: "Can you win and support orders locally?" },
  ],
  note: "You’ll also get a recommended next step based on your answers.",
  cta: "Start the India GTM Assessment",
};

export const howWeWork = {
  eyebrow: "Engagements",
  heading: "How We Work With You",
  intro: "Every company starts in a different place, so we don’t sell one fixed package.",
  // The original two paragraphs, laid out as the path an engagement follows.
  steps: [
    { title: "Book the free first call", text: "The first call is free. There’s no fixed package to sign up for." },
    { title: "Get our recommendation", text: "You’ll leave knowing what we’d recommend and roughly what it would involve." },
    {
      title: "Start where it makes sense",
      text: "Some clients start with market research and strategy, others with partner search or local sales.",
      links: [
        { label: "Market research and strategy", href: "/services/market-research" },
        { label: "Partner search", href: "/services/distributor-development" },
        { label: "Local sales", href: "/services/india-sales-representation" },
      ],
    },
  ],
  pricing: "Pricing depends on your sector, the regions you want to cover and the scope of work.",
  cta: "Book a Free India Market Call",
};

// Questions whose answers still need confirmed facts (timing, vetting process, confidentiality) are held back.
export const homepageFaqs: Faq[] = [
  {
    q: "Do we need an Indian entity before we start selling?",
    a: "Not always. Many companies start with local representation or a distributor and decide on an entity later. The right answer depends on your product, volumes and risk appetite, and your legal and tax advisors should confirm it. We can walk you through the options.",
  },
  {
    q: "Should we sell direct, through distributors, or both?",
    a: "It depends on your order sizes, how much technical support buyers need and how concentrated the buyers are. We’ll compare the options for your product, including control, margin and speed, and give you a clear recommendation.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on scope: your sector, the regions you want to cover and the work involved. The first call is free, so you can get a realistic picture before deciding.",
  },
  {
    q: "How will we know it’s working?",
    a: "We report on real business measures: target accounts identified, conversations started, meetings secured, partners onboarded, opportunities developed and pipeline generated.",
  },
  {
    q: "We’re already in India but not growing. Can you help?",
    a: "Yes. We review your current sales and channel plan against how Indian buyers actually buy, then rebuild the route to market and the pipeline.",
  },
];

export const faqSection = {
  heading: "Frequently Asked Questions",
  intro: "Straight answers to what founders and sales leaders ask us most before entering India.",
  footer: "Have a question that isn’t here?",
  cta: "Book a Free India Market Call",
};

export const closingCta = {
  heading: "Ready to Find Out What India Could Mean for Your Business?",
  supporting:
    "You don’t need another strategy deck gathering dust. You need to know where the opportunity is, who to talk to, how to reach them and who will do the work on the ground. That’s what we help with.",
  primaryCta: "Book a Free India Market Call",
  secondaryCta: "Take the India GTM Assessment",
  smallPrint: "Free 30-minute call. No obligation. Scheduled in your time zone.",
};
