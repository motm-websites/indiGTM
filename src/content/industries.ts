export type IndustryFaq = {
  q: string;
  a: string;
};

export type ProseSection = {
  heading: string;
  body: string[];
};

export type IndustryPageContent = {
  slug: string;
  meta: { title: string; description: string };
  h1: string;
  gradientWords: string[];
  intro: string[];
  regulatory: ProseSection;
  distribution: ProseSection;
  commonMistakes: ProseSection;
  howWeHelpHeading: string;
  howWeHelp: string;
  warningNote?: string;
  faqIntro?: string;
  faqs: IndustryFaq[];
  related: { label: string; href: string }[];
  closingNote: string;
  ctaLabel: string;
};

export const hubMeta = {
  title: "Industries We Serve — India Market Entry by Category | IndiGTM",
  description:
    "Category-specific India market entry guidance — certification, duty structure, and distribution realities for automotive and auto components, industrial engineering and machinery, industrial automation and robotics, electrical and renewable energy, metal and material manufacturing, and industrial equipment, process and infrastructure.",
};

export const hubIntro =
  "No two categories enter India the same way. Certification requirements, duty structure, and how distribution actually works vary enough by industry that generic market entry advice tends to miss what matters most for your specific product. Below are the categories we work in most — each page covers the certification pathway, distribution structure, and common entry mistakes specific to that industry.";

const CTA_LABEL = "Book a Market Entry Consultation";

export const industryPages: Record<string, IndustryPageContent> = {
  "automotive-auto-components": {
    slug: "automotive-auto-components",
    meta: {
      title: "Automotive & Auto Components Market Entry India | IndiGTM",
      description:
        "OEM and aftermarket entry strategy, entity setup, and distributor development for automotive and auto component companies entering India.",
    },
    h1: "Entering India's Automotive & Auto Components Market",
    gradientWords: ["Automotive", "Components"],
    intro: [
      "India is now among the largest automotive markets in the world by volume — and one of the toughest to break into as an outsider. The size of the opportunity is real, but so is the depth of the domestic supply base standing in your way. Homegrown component makers have spent two decades embedded inside OEM development programs, and Tier-1 suppliers here know exactly how to compete on cost and delivery discipline. For a foreign automotive or component company, the real question usually isn't whether there's demand — there almost always is, somewhere in this market — it's whether you can find the right entry point into a system that already runs on long-standing, trust-based supplier relationships.",
      "Ask most first-time entrants what they're targeting and they'll say \"automotive,\" as if it's one market. It isn't. Selling into an OEM development program means multi-year commitments, engineering validation, and pricing negotiated down over the life of the program — a completely different rhythm from aftermarket, where distributors, retailers, and service chains move faster and care more about availability and brand trust than program-level sign-off. Deciding which of these you're actually pursuing, and when, shapes almost every decision that follows, from how you staff your India presence to which partners are worth approaching first.",
    ],
    regulatory: {
      heading: "Regulatory Considerations",
      body: [
        "If you're targeting OEM or Tier-1 supply, understand upfront that vendor qualification is not a formality. Expect documentation-heavy audits, plant visits, trial batches, and a process that frequently runs past a year before real volume shows up. Being technically capable isn't the bar — the bar is proving, under scrutiny, that you can hold that capability consistently, order after order. Suppliers who treat this stage casually, assuming a strong product will carry them through, are usually the ones who stall out mid-process.",
        "Many OEM programs carry explicit or unspoken local content expectations, tied both to cost competitiveness and, in some cases, to government production-linked incentive schemes. Foreign component suppliers who plan to serve Indian OEMs purely on an import basis often find themselves priced out, or quietly deprioritized, as local alternatives mature. If localization is realistically part of your path here, it's worth planning for from day one rather than treating it as a later-stage adjustment.",
      ],
    },
    distribution: {
      heading: "Distribution Realities",
      body: [
        "Cold outreach to an OEM procurement desk rarely gets you anywhere. The entry point that actually works is almost always a credible local presence — an entity, a technical team on the ground, or an established partner with existing OEM or Tier-1 relationships — well before the first serious sourcing conversation happens. Buyers here want to see commitment, not just a proposal.",
        "Aftermarket distribution in India is fragmented and, frankly, wary — it's a category with a real counterfeit problem, which makes distributors and retailers cautious about new suppliers regardless of how good the product looks on paper. Consistent supply, pricing discipline, and a distributor network that already has retailer relationships in the regions you care about tend to matter more here than an aggressive launch campaign.",
      ],
    },
    commonMistakes: {
      heading: "Common Entry Mistakes",
      body: [
        "The most common misstep isn't a bad product decision — it's trying to pursue OEM and aftermarket at the same time without a clear model for either, or underestimating how long localization and vendor qualification genuinely take. We've also seen companies choose an aftermarket distributor mainly on reach, without verifying whether that distributor actually has the technical credibility a category like this demands.",
      ],
    },
    howWeHelpHeading: "How We Help Automotive and Auto Component Companies Enter India",
    howWeHelp:
      "We start with market entry strategy — working through whether OEM, aftermarket, or a phased combination of both makes sense for your product and timeline, based on real qualification and localization realities rather than assumptions. Once that direction is set, we handle entity setup and incorporation so your India presence is structured the way your chosen model actually requires. We run market research and demand validation to identify which OEM programs or aftermarket segments are genuinely reachable in your first 12–18 months, rather than the broadest possible list. From there, we design a sales model suited to how automotive buyers in India actually make decisions — direct, through a technical partner, or a hybrid — and, where a channel partner is the right fit, we lead distributor development, vetting candidates on verifiable OEM or aftermarket relationships rather than a polished pitch.",
    faqs: [
      {
        q: "Should we target OEMs or aftermarket first?",
        a: "It depends on your product, your capital runway, and how quickly you need revenue — OEM programs pay off over years, aftermarket can generate earlier cash flow but demands its own distribution discipline. We help assess which fits your situation.",
      },
      {
        q: "How long does OEM vendor qualification typically take?",
        a: "Anywhere from several months to well over a year, depending on the component category and the OEM's own audit cycle. We give you a realistic estimate once we understand your specific product.",
      },
      {
        q: "Do we need a local manufacturing footprint to compete?",
        a: "Not always immediately, but for many OEM programs, a credible localization plan — even if phased — is close to a prerequisite for serious consideration.",
      },
      {
        q: "How do we avoid counterfeit and channel-trust issues in aftermarket?",
        a: "Largely through distributor selection — we vet for verifiable retailer relationships and a track record of protecting brand integrity, not just warehouse capacity.",
      },
    ],
    related: [
      { label: "Distributor Development", href: "/services/distributor-development" },
      { label: "Explore Industries", href: "/industries" },
    ],
    closingNote:
      "OEM and aftermarket are two different games in this category — knowing which one you're actually playing, and when, is what keeps localization, qualification, and distributor selection all pointed in the same direction.",
    ctaLabel: CTA_LABEL,
  },

  "industrial-equipment": {
    slug: "industrial-equipment",
    meta: {
      title: "Industrial Engineering & Machinery Market Entry India | IndiGTM",
      description:
        "Market entry strategy, entity setup, and sales model design for industrial engineering and machinery companies selling capital equipment into India.",
    },
    h1: "Entering India's Industrial Engineering & Machinery Market",
    gradientWords: ["Engineering", "Machinery"],
    intro: [
      "Selling machinery into India is rarely a single transaction — it's the opening of a relationship the buyer expects to last the working life of the equipment. Whether you're supplying process machinery, capital equipment, or specialized industrial systems, Indian buyers are evaluating you as much on how you'll support them five years from now as on how the machine performs on day one. That long-horizon thinking is what trips up a lot of first-time entrants who arrive expecting a straightforward sale.",
      "Capital equipment purchases in India move through budget approval, technical evaluation, and often multiple rounds of stakeholder sign-off before a decision gets made. Trying to compress this process usually backfires; buyers read urgency from a foreign seller as a red flag rather than a strength. The companies that do well here plan for a genuinely long cycle and use the time to build credibility instead of pushing for a faster close.",
    ],
    regulatory: {
      heading: "Regulatory Considerations",
      body: [
        "Indian industrial buyers think in terms of total cost of ownership — financing terms, energy efficiency, maintenance cost, and resale value — not just sticker price. Sellers who can speak fluently to this full picture, rather than leading with specifications alone, tend to move through the evaluation stage faster.",
        "Even before you're ready to commit to a full facility or large team, buyers respond differently to a foreign machinery supplier who has some form of credible local presence — a registered entity, a technical liaison, or an established partner — versus one operating purely from abroad. It signals you're planning to stay, which matters in a category built on long-term support expectations.",
      ],
    },
    distribution: {
      heading: "Distribution Realities",
      body: [
        "Direct sales, a local agent, or a full distributor model each suit a different kind of machinery business, and picking the wrong one early tends to cost more time to unwind than it would have taken to get right from the start. Complex, highly technical equipment often needs a direct technical sales presence; more standardized machinery frequently does better through an established distributor who already carries relationships with the buyers you're targeting.",
        "A machine that performs well in a demo means little if the buyer can't get it serviced, repaired, or supplied with spare parts once it's running in their facility. Service response time, local technical support, and parts availability often weigh as heavily in the buying decision as the machine's specifications — sometimes more, especially for buyers who've been burned before by suppliers who disappeared after the sale.",
      ],
    },
    commonMistakes: {
      heading: "Common Entry Mistakes",
      body: [
        "The machinery entries that stall usually aren't the ones with a weak product — they're the ones where the seller underestimated how much the after-sale relationship mattered, and treated the initial sale as the finish line rather than the starting point.",
      ],
    },
    howWeHelpHeading: "How We Help Industrial Engineering and Machinery Companies Enter India",
    howWeHelp:
      "We help industrial engineering and machinery companies build a market entry strategy grounded in how India's capital equipment buyers actually evaluate suppliers, not a generic playbook. Once the direction is clear, we manage entity setup and incorporation so your India presence supports the service and support commitments your buyers will expect. We run market research and demand validation to identify which segments and buyer types are realistically reachable given your product and timeline, then design a sales model — direct, agent-led, or distributor-based — that matches your equipment's complexity and support requirements. Where a channel partner makes sense, we lead distributor development, vetting candidates on technical capability and existing buyer relationships, not just territorial reach.",
    faqs: [
      {
        q: "How long does it typically take to close a first machinery sale in India?",
        a: "Often six months to well over a year, depending on the equipment's complexity and the buyer's internal approval process. We give you a realistic estimate based on your specific category.",
      },
      {
        q: "Do we need a service team on the ground before we start selling?",
        a: "Not necessarily on day one, but buyers will want a credible plan for service and support before committing — we help you sequence this so it's in place when it matters.",
      },
      {
        q: "Should we sell direct or through a distributor?",
        a: "It depends on how technical your equipment is and how much hands-on support the sale requires — we assess this specifically for your product line.",
      },
      {
        q: "What's the most common reason a machinery entry loses momentum?",
        a: "Underestimating the after-sale relationship — buyers remember suppliers who disappear once the invoice is paid, and word travels fast in this category.",
      },
    ],
    related: [
      { label: "Sales Model Design", href: "/services/sales-models" },
      { label: "Explore Industries", href: "/industries" },
    ],
    closingNote:
      "The machinery entries that go the distance treat the sale as the start of the relationship, not the finish line — service response and parts availability are what buyers are actually evaluating, long after the invoice is paid.",
    ctaLabel: CTA_LABEL,
  },

  fmcg: {
    slug: "fmcg",
    meta: {
      title: "Industrial Automation, Robotics & Electronics Market Entry India | IndiGTM",
      description:
        "Demand validation, sales model design, and distributor development for automation, robotics, and industrial electronics companies entering India.",
    },
    h1: "Entering India's Industrial Automation, Robotics & Electronics Market",
    gradientWords: ["Automation", "Robotics"],
    intro: [
      "Automation adoption in India is accelerating, driven by rising labor costs, tightening quality expectations, and a manufacturing base that's under real pressure to modernize. But the acceleration isn't even — a handful of large manufacturers are moving fast, while a much larger tier of mid-sized companies is still evaluating, still budgeting, still figuring out where automation actually pays for itself. Reading which segment you're really selling into matters more here than in most categories, because the buying behavior of these two groups barely resembles each other.",
      "Large, well-capitalized manufacturers — often multinational plants or leading domestic groups — buy automation and robotics with a clear ROI case and a dedicated engineering team to evaluate it. Everyone else is earlier in the journey, often testing the waters with a single line or a pilot cell before considering a broader rollout. Selling to both with the same pitch rarely works.",
      "\"Industrial automation, robotics, and electronics\" covers everything from PLCs and sensors to full robotic work-cells to industrial IoT platforms, and each of these sub-categories has different buyers, different integrators, and a different sales motion. Positioning yourself too broadly early on tends to dilute your credibility with the specific technical buyers you actually need to reach.",
    ],
    regulatory: {
      heading: "Regulatory Considerations",
      body: [
        "For hardware-heavy automation and electronics products, import duties, spare parts availability, and local technical support directly affect whether a buyer sees you as a viable long-term partner or a one-time purchase risk. This is especially true once a pilot succeeds and the buyer is thinking about scaling — they'll want confidence that support scales with them.",
      ],
    },
    distribution: {
      heading: "Distribution Realities",
      body: [
        "In a meaningful share of automation and robotics deals, you're not selling directly to the end manufacturer — you're selling to, or through, a systems integrator who specs, assembles, and commissions the final solution. Building relationships with credible integrators, and understanding how they choose which technology partners to work with, is frequently more important than direct outreach to plant owners.",
        "Very few Indian buyers in this category commit to a full deployment on the first order. Expect a pilot — a single cell, a single line — that has to prove itself on real production data before a larger rollout gets approved. Suppliers who treat the pilot as a minor formality, rather than the actual sales decision point it is, tend to lose the follow-on business to whoever supported that pilot better.",
      ],
    },
    commonMistakes: {
      heading: "Common Entry Mistakes",
      body: [
        "We see automation entries lose steam most often when a company wins a strong pilot result but doesn't have the local support structure or integrator relationships in place to convert that into a scaled rollout — the goodwill from the pilot quietly expires while the follow-up sale stays stuck in evaluation.",
      ],
    },
    howWeHelpHeading: "How We Help Automation, Robotics, and Electronics Companies Enter India",
    howWeHelp:
      "We start with market research and demand validation to identify which end industries and buyer segments are genuinely ready to adopt your specific automation, robotics, or electronics solution now, rather than in some future wave of adoption. From there, we build a market entry strategy that accounts for the integrator relationships and pilot-project dynamics this category runs on, and support entity setup and incorporation so you have the right local footing for ongoing technical support. We design a sales model suited to how your specific sub-category actually sells — direct to large manufacturers, through systems integrators, or a blend — and where channel partners make sense, we lead distributor development to find partners with real integration capability, not just a distribution agreement.",
    faqs: [
      {
        q: "Do we need a full India team to start selling automation solutions here?",
        a: "Not immediately — many companies start with a lean technical presence or the right integrator relationships and scale as pilots convert. We help you sequence this.",
      },
      {
        q: "How important are systems integrators, really?",
        a: "Often decisive — in many deals, the integrator's confidence in your technology matters as much as the end buyer's, since they're the ones specifying and standing behind the solution.",
      },
      {
        q: "What's a realistic timeline from pilot to scaled rollout?",
        a: "It varies widely by industry and use case, but several months to over a year between a successful pilot and a broader commitment is common — we help you plan around this rather than be surprised by it.",
      },
      {
        q: "Is India ready for advanced robotics, or mostly basic automation?",
        a: "Both, depending on the sector and company size — some plants are highly advanced, while a much larger group is still at an earlier stage. We help you find where your specific offering genuinely fits.",
      },
    ],
    related: [
      { label: "Distributor Development", href: "/services/distributor-development" },
      { label: "Explore Industries", href: "/industries" },
    ],
    closingNote:
      "Automation deals are won in the follow-through, not the pilot — the goodwill from a strong result expires fast without the integrator relationships and support structure to convert it into a scaled rollout.",
    ctaLabel: CTA_LABEL,
  },

  "healthcare-medical-devices": {
    slug: "healthcare-medical-devices",
    meta: {
      title: "Electrical, Power & Renewable Energy Market Entry India | IndiGTM",
      description:
        "Market entry strategy, entity setup, and distributor development for electrical equipment, power systems, and renewable energy companies entering India.",
    },
    h1: "Entering India's Electrical, Power & Renewable Energy Market",
    gradientWords: ["Power", "Renewable"],
    intro: [
      "India's power and renewable energy build-out is happening at a scale few markets can match — but the buyer base behind that scale is heavily institutional, which makes this a very different category from most industrial sales. Utilities, state electricity boards, public sector undertakings, and large EPC contractors dominate the demand side, and each operates with its own procurement rules, qualification criteria, and pace. Understanding who you're actually selling to, and how they buy, matters more here than almost anywhere else we work.",
      "Electrical and power equipment demand in India runs through a mix of government-linked utilities and PSUs, large EPC contractors executing infrastructure and industrial projects, and a growing base of private renewable energy developers. Each buyer type has different procurement rhythms — PSU tenders move on public timelines with strict documentation, while private developers can move considerably faster once they trust a supplier.",
    ],
    regulatory: {
      heading: "Regulatory Considerations",
      body: [
        "Electrical equipment destined for grid-connected use typically needs to meet specific technical and safety standards before it can even be considered for a project, and grid-code compliance requirements can vary by application and by state utility. Getting this sequencing wrong — pursuing sales conversations before certification is settled — tends to waste relationship-building time you can't easily get back.",
        "Solar, wind, and energy storage each carry additional considerations beyond standard electrical equipment — evolving policy incentives, state-specific renewable purchase obligations, and a developer base that's often more price-sensitive and schedule-driven than traditional utility buyers. Companies serving this segment need to track policy shifts closely, since incentive structures here move faster than in more established equipment categories.",
      ],
    },
    distribution: {
      heading: "Distribution Realities",
      body: [
        "For a large share of this category, especially anything touching public infrastructure or utility procurement, tendering isn't one route to market among several — it's the primary route. Tenders come with their own qualification criteria, technical documentation standards, and often a requirement for prior India experience or a local partnership before you're even eligible to bid.",
        "For many electrical and power equipment suppliers, the practical path to market runs through EPC contractors who specify and install equipment as part of larger projects, or through distributors who carry existing relationships with utilities and industrial buyers. Vetting these partners on actual project delivery history — not just their claimed relationships — is essential, because a weak partner in this category can cost you eligibility on future tenders, not just a single deal.",
        "Institutional and government-linked buyers in this space often operate on longer payment cycles than private industrial buyers elsewhere. Planning your working capital and cash flow around this reality upfront avoids an unpleasant surprise after your first few contracts land.",
      ],
    },
    commonMistakes: {
      heading: "Common Entry Mistakes",
      body: [
        "Treating a tender response as a formality, rather than a discipline with its own learning curve, is one of the fastest ways to lose to competitors who've done this many times before. A close second — and usually the real reason an entry stalls — is pursuing tenders or institutional relationships before certification and local structure actually qualify the company to compete.",
      ],
    },
    howWeHelpHeading: "How We Help Electrical, Power, and Renewable Energy Companies Enter India",
    howWeHelp:
      "We help electrical, power, and renewable energy companies build a market entry strategy grounded in which buyer segment — utility, EPC, or private developer — is realistically reachable first given your certification status and India track record. We handle entity setup and incorporation in a way that supports tender eligibility requirements from the outset, since structure decisions made early can affect which tenders you can bid on later. We run market research and demand validation to map which states and buyer segments align best with your equipment category, and where a channel or EPC partner is the right path, we lead distributor development, vetting candidates on genuine project delivery history rather than a capability presentation.",
    warningNote:
      "Verify current grid-code compliance, certification, and tender eligibility requirements against official CEA, state utility, and MNRE sources before relying on this content — requirements vary by state and are updated periodically.",
    faqs: [
      {
        q: "Do we need a local partner to bid on tenders in this category?",
        a: "Often yes, particularly for public and utility-linked tenders — the specific requirement varies by project type, and we assess this for your target opportunities directly.",
      },
      {
        q: "How long does it typically take to land a first project?",
        a: "It varies significantly by segment — private developer relationships can move in months, while utility and PSU tenders often take considerably longer given public procurement timelines.",
      },
      {
        q: "Is renewable energy an easier entry point than traditional power equipment?",
        a: "Not necessarily easier, but often faster-moving, given the pace of renewable capacity additions — though it comes with its own policy-tracking demands.",
      },
      {
        q: "What's the biggest reason entries in this category stall?",
        a: "Usually eligibility — companies pursue tenders or relationships before their certification and local structure actually qualify them to compete.",
      },
    ],
    related: [
      { label: "Distributor Development", href: "/services/distributor-development" },
      { label: "Explore Industries", href: "/industries" },
    ],
    closingNote:
      "Eligibility, not enthusiasm, decides who gets to compete in this category — get certification, entity structure, and tender qualification right before the first serious tender conversation, not after.",
    ctaLabel: CTA_LABEL,
  },

  "building-materials": {
    slug: "building-materials",
    meta: {
      title: "Metal, Plastic, Chemical & Material Manufacturing Market Entry India | IndiGTM",
      description:
        "Market research, sales model design, and distributor development for metal, plastic, chemical, and material manufacturing companies entering India.",
    },
    h1: "Entering India's Metal, Plastic, Chemical & Material Manufacturing Market",
    gradientWords: ["Material", "Manufacturing"],
    intro: [
      "This is a broad category by design — metal producers, plastic and polymer manufacturers, specialty chemical makers, and material suppliers all sit under one umbrella here, and the honest truth is that \"material manufacturing\" in India isn't one market so much as dozens of adjacent ones. What connects them is that you're selling to other manufacturers who will process, convert, or incorporate your material into their own products — which makes this fundamentally a technical, B2B relationship business rather than a branding exercise.",
      "A specialty polymer supplier, a metal alloy producer, and an industrial chemical manufacturer face genuinely different buyers, different qualification processes, and different competitive pressure — even though all three might get grouped under \"materials\" in a generic market overview. Getting specific about your actual sub-category, and the industries that consume it, is the first real step toward a workable entry plan.",
    ],
    regulatory: {
      heading: "Regulatory Considerations",
      body: [
        "Indian manufacturers buying metal, plastic, or chemical inputs typically run a formal qualification process on the material itself — sample testing, trial batches, consistency checks across multiple lots — before committing to volume purchasing. This process can take months even when the material performs well, because buyers are protecting their own downstream quality obligations, not just evaluating a new supplier relationship.",
        "Depending on the specific material, regulatory classification — hazardous substance status, environmental handling requirements, or end-use-specific rules — can affect your import pathway and even your entity structure. Sorting this out before you commit to a go-to-market plan saves you from discovering a constraint mid-negotiation with your first serious buyer.",
      ],
    },
    distribution: {
      heading: "Distribution Realities",
      body: [
        "Getting material into the hands of the manufacturers who need it usually runs through direct technical sales relationships or distributors who understand your specific application space, not general trading houses. A distributor who moves plastics for packaging operates completely differently from one serving automotive component makers, even if both describe themselves broadly as \"material distributors.\"",
        "Foreign material suppliers tend to do best where domestic and regional supply is thinner — specialty grades, tighter tolerance requirements, or materials tied to export-oriented manufacturing where the buyer's own end customers demand a documented, defensible supply chain. Positioning around what domestic supply doesn't fully cover, rather than trying to out-price it, tends to produce better long-term relationships.",
      ],
    },
    commonMistakes: {
      heading: "Common Entry Mistakes",
      body: [
        "The most common mistake is trying to compete head-on with India's deep, often cost-competitive domestic base across metals, plastics, and industrial chemicals — plus growing import competition from other Asian producers — on price alone. In commodity-grade materials, where the differences between suppliers are genuinely thin, that's a difficult position for most foreign entrants to win from every time.",
      ],
    },
    howWeHelpHeading: "How We Help Metal, Plastic, Chemical, and Material Manufacturing Companies Enter India",
    howWeHelp:
      "We start with market research and demand validation to identify which specific sub-segments and end-use industries are realistically winnable for your material, given the domestic and regional competition you're actually up against. From there, we design a sales model suited to how your category buys — direct technical sales, distributor-led, or a mix — and support entity setup and incorporation where your structure needs to account for classification-linked compliance obligations. Where a channel partner fits, we lead distributor development, vetting candidates on genuine relationships in your specific end-use industries rather than general trading capability.",
    warningNote:
      "Verify current hazardous substance classification, environmental handling, and import licensing requirements against official government sources before relying on this content — requirements vary by material category and are updated periodically.",
    faqs: [
      {
        q: "Can a foreign material supplier really compete against India's domestic industry?",
        a: "In commodity grades, price competition is genuinely tough. In specialized or tighter-tolerance materials, foreign suppliers can and do compete well — we help assess where your specific product falls.",
      },
      {
        q: "How long does material qualification with a new buyer typically take?",
        a: "Often several months, sometimes longer, because buyers are testing consistency across multiple batches, not just a single sample.",
      },
      {
        q: "What kind of distributor should we actually be looking for?",
        a: "One with existing, verifiable relationships in your specific end-use industry, not a general materials trading house — we vet for this directly.",
      },
      {
        q: "Is there a minimum scale needed to make sense of entering this market?",
        a: "Not necessarily — what matters more is whether your material genuinely fits an underserved niche, which is something we assess honestly before recommending you move forward.",
      },
    ],
    related: [
      { label: "Sales Model Design", href: "/services/sales-models" },
      { label: "Explore Industries", href: "/industries" },
    ],
    closingNote:
      "Foreign material suppliers rarely win by out-pricing India's domestic base — they win by positioning around what that supply doesn't fully cover: specialty grades, tighter tolerances, or a documented supply chain buyers can defend to their own customers.",
    ctaLabel: CTA_LABEL,
  },

  "specialty-chemicals": {
    slug: "specialty-chemicals",
    meta: {
      title: "Industrial Equipment, Process & Infrastructure Market Entry India | IndiGTM",
      description:
        "Market entry strategy, entity setup, and distributor development for industrial equipment, process technology, and infrastructure companies entering India.",
    },
    h1: "Entering India's Industrial Equipment, Process & Infrastructure Market",
    gradientWords: ["Process", "Infrastructure"],
    intro: [
      "This category covers process equipment, plant technology, and infrastructure-linked industrial systems — the kind of purchases that rarely happen off a catalog. Buyers here are usually project developers, EPC contractors, or plant owners making a decision tied to a specific facility or infrastructure build, which means your sale is almost never a standalone transaction. It's part of someone else's larger project, on their timeline, evaluated against that project's technical and commercial requirements.",
      "Unlike more transactional industrial equipment sales, purchases in this category are typically tied to a specific project — a new plant, a process line, an infrastructure build — with its own budget, timeline, and technical specification process. Your equipment or system has to fit into that project's plan, which means the sales conversation is really a project conversation.",
    ],
    regulatory: {
      heading: "Regulatory Considerations",
      body: [
        "When your equipment or system is part of a publicly funded or quasi-public infrastructure project, tendering rules apply, often with their own qualification criteria, documentation standards, and sometimes a requirement for local partnership or prior India experience before you're eligible to participate at all.",
      ],
    },
    distribution: {
      heading: "Distribution Realities",
      body: [
        "A large share of demand in this space flows through EPC contractors and project developers who specify equipment as part of a larger scope of work, rather than end owners buying directly. Building credibility with these intermediaries — who they trust, who they've worked with before, who they'll actually recommend — often matters more than reaching the end owner directly.",
        "For process and infrastructure equipment especially, buyers want confidence that you can support installation, commissioning, and ongoing service locally — not just ship a product and disappear. This is often as important to the buying decision as the equipment's technical specifications, particularly for anything that will be difficult or costly to service without local support.",
        "Because purchases are tied to project timelines that can run over a year from planning to commissioning, expect a sales cycle that moves at the project's pace, not yours. Trying to accelerate this rarely works and can actually undermine credibility with buyers who are used to a longer, more deliberate evaluation process.",
      ],
    },
    commonMistakes: {
      heading: "Common Entry Mistakes",
      body: [
        "The pattern we see most often isn't a technical mismatch — it's foreign equipment and process technology providers assuming a strong product and competitive pricing will carry them through, when project owners and EPC contractors are really looking for a credible local track record or partnership before they'll commit, especially on anything tied to critical infrastructure.",
      ],
    },
    howWeHelpHeading: "How We Help Industrial Equipment, Process, and Infrastructure Companies Enter India",
    howWeHelp:
      "We help industrial equipment, process, and infrastructure companies build a market entry strategy that accounts for how project-linked buying actually works in this category, and we manage entity setup and incorporation in a way that supports the local execution expectations your buyers will have. We run market research and demand validation to identify which project types and sectors are realistically reachable first, given your track record and offering. Where a local partner or EPC relationship is the right path in, we lead distributor development, vetting candidates on actual project delivery history rather than a capability presentation, and we help structure the relationship so accountability is clear from the start.",
    faqs: [
      {
        q: "Do we need a local partner to be considered for infrastructure-linked projects?",
        a: "Often, yes, particularly for public and quasi-public projects — the specific requirement varies by sector and project type, and we assess this for your target opportunities.",
      },
      {
        q: "How long does a typical project sales cycle run?",
        a: "Often a year or more from initial specification to commissioning, depending on the project's scale and funding source — we give you a realistic estimate once we understand your specific offering.",
      },
      {
        q: "How important is local service and installation capability, really?",
        a: "Very — for equipment tied to ongoing plant or infrastructure operations, buyers weigh this heavily, sometimes as much as the equipment's technical performance.",
      },
      {
        q: "What's the most common reason a project-linked entry loses momentum?",
        a: "Assuming product strength alone will win the project, without a credible local track record or partnership to back it — that gap tends to surface at exactly the wrong moment in the evaluation.",
      },
    ],
    related: [
      { label: "Distributor Development", href: "/services/distributor-development" },
      { label: "Explore Industries", href: "/industries" },
    ],
    closingNote:
      "A strong product and competitive pricing rarely close project-linked deals on their own — project owners and EPC contractors are looking for a credible local track record or partnership before they'll commit, especially on anything tied to critical infrastructure.",
    ctaLabel: CTA_LABEL,
  },
};

export const fullIndustrySlugs = Object.keys(industryPages);
