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
  whoFor?: { heading: string; intro: string; items: ServiceCard[] };
  whoNotFor?: { heading: string; intro: string; items: ServiceCard[] };
  coverage?: { heading: string; intro: string; items: ServiceCard[] };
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
  faqIntro: string;
  faqs: Faq[];
  proof: { title: string; description: string };
  closingNote: string;
  related?: ServiceRelatedLink[];
  cta: { heading: string; supporting: string; label: string };
  serviceType: string;
};

export const servicesHubMeta = {
  title: "India Market Entry Services | IndiGTM",
  description:
    "Market entry strategy, sales model design, and distributor development for foreign companies entering India — one team across the full journey.",
};

export const servicesHubIntro =
  "Whether you're deciding if India is worth entering, choosing how to sell once you're in, or building the distributor network to cover it, each service below is built to hand off cleanly into the next.";

export const servicePages: Record<string, ServicePage> = {
  "market-entry-strategy": {
    slug: "market-entry-strategy",
    eyebrow: "Market Entry Strategy",
    meta: {
      title: "India Market Entry Strategy for Foreign Companies | IndiGTM",
      description:
        "A structured market entry roadmap for foreign brands entering India — demand validation, regulatory pathway, and a realistic go-to-market plan before you commit capital.",
    },
    h1: "Know Whether — and How — India Actually Fits Your Business Before You Commit",
    gradientWords: ["India", "Commit"],
    intro: [
      "This service is built for foreign companies with no India presence yet, or those whose first attempt stalled without a clear diagnosis of why. We turn “should we enter India, and how?” into a specific, defensible roadmap — grounded in real demand data and India's regulatory reality, not general market-sizing slides.",
      "Most foreign teams researching India end up with two extremes: a generic market report that reads the same for every country, or a single local contact's opinion presented as strategy. Neither tells you which regions are actually worth entering first, what the realistic regulatory pathway looks like for your specific category, or how to sequence capital commitment against validated demand. This engagement exists to close that gap before you spend on entity setup, inventory, or a distributor relationship you can't yet evaluate.",
      "Think of it as the diligence phase most foreign brands skip because it isn't glamorous — the unglamorous work of confirming demand region by region, understanding which regulatory requirements actually apply to your category, and deciding where to spend your first year of India effort before anyone signs anything. It's the difference between entering India on purpose and entering India by accident, one opportunistic introduction at a time.",
      "None of this requires you to have already decided how you'll sell in India. That decision — distributor-led, direct, hybrid, or marketplace-first — comes later, and is its own service. What this engagement resolves first is whether India is worth that decision at all for your category, and if so, which regions deserve your attention before the rest.",
    ],
    whoFor: {
      heading: "Who This Is For",
      intro:
        "This engagement fits three broad starting points — all of them pre-commitment, all of them foreign teams who'd rather resolve the uncertainty now than discover it eighteen months and a warehouse lease into an entry that isn't working.",
      items: [
        {
          title: "Foreign brands evaluating India as a new market for the first time.",
          description: "No existing India presence, no prior distributor relationship — starting from a genuine blank slate.",
        },
        {
          title: "Companies whose earlier India attempt stalled and need an honest diagnosis before trying again.",
          description: "Something was tried — a distributor, an agent, a launch — and it didn't produce the traction expected.",
        },
        {
          title: "Investors assessing India market viability ahead of a capital commitment.",
          description: "Evaluating a portfolio company's India opportunity, or India as a standalone thesis, before capital is deployed.",
        },
      ],
    },
    whoNotFor: {
      heading: "Who This Isn't For",
      intro:
        "Two situations are better served elsewhere in our services, and we'll say so directly if that's where you are rather than sell you an assessment you don't need.",
      items: [
        {
          title:
            "Companies that already have a working India go-to-market and simply need distributor sourcing — see Distributor Development instead.",
        },
        {
          title:
            "Businesses wanting a generic “India market report” with no execution component — our output is a roadmap built to be acted on.",
        },
      ],
    },
    coverage: {
      heading: "What This Service Covers",
      intro:
        "Four workstreams, each answering a question you need resolved before capital moves — not a template applied to every category regardless of fit, but an assessment built around the specifics of what you sell and where you're starting from.",
      items: [
        {
          title: "Market & Demand Assessment",
          description:
            "Real demand signals for your category across India's key regions, not a single national number that hides where the actual opportunity sits. We look at regional purchasing patterns, existing competitive presence, and where demand is concentrated versus merely theoretical. The goal is a demand picture specific enough to act on, not a headline market-size figure copied from a generic report.",
        },
        {
          title: "Regulatory & Entity Pathway",
          description:
            "Import-duty exposure, licensing, and entity-structure options (liaison office, subsidiary, distributor-only route) mapped to your specific product category. Regulatory specifics are verified against official Indian sources for your category rather than assumed from general India commentary. Where a requirement is genuinely ambiguous or category-dependent, we say so rather than guess.",
        },
        {
          title: "Regional Prioritization",
          description:
            "Which states or metro clusters to enter first, sequenced by demand, competitive density, and distribution readiness. This is what turns “India” from one undifferentiated market into a realistic, phased sequence of specific regions. It's also what stops a first entry from spreading too thin across a country where a single distributor rarely covers more than one or two states.",
        },
        {
          title: "Go-to-Market Roadmap",
          description:
            "A phased plan connecting this assessment to a specific sales model and, where relevant, a distributor-development timeline. You leave with a document your team can act on, not a set of slides that gets filed away. It's written to be handed to whoever executes next, whether that's an internal team or us.",
        },
      ],
    },
    timeline: {
      heading: "How This Engagement Runs",
      intro:
        "A fixed sequence rather than an open-ended retainer — you know what happens next and when the roadmap lands, so internal stakeholders can plan around a real delivery date instead of an indefinite engagement.",
      steps: [
        { title: "Discovery Call", description: "We learn your category, current India presence (if any), what's already been tried, and what a successful outcome would look like for your team." },
        { title: "Market & Regulatory Assessment", description: "Demand signals and the regulatory pathway mapped specifically to your product category, region by region rather than as a single national figure." },
        { title: "Roadmap Delivery", description: "A documented, region-sequenced entry plan you own — independent of any single relationship, and built to be acted on rather than filed away." },
        { title: "Handoff to Execution", description: "If you continue with us, a clean handoff into Sales Models and/or Distributor Development, with no work duplicated between phases." },
      ],
      durationNote: "Typical duration: 4–6 weeks for the assessment and roadmap phase.",
    },
    faqIntro:
      "The questions below come up in almost every discovery call — if yours isn't here, it's a good one to raise directly with us.",
    faqs: [
      {
        q: "Do we need to set up a legal entity in India before we start?",
        a: "No — this assessment happens before that decision. We help you determine whether an entity is even the right move, or whether a distributor-only route lets you enter without one, and lay out what each path costs you in time, control, and complexity. Most first-time entrants are better served delaying the entity question until demand is validated.",
      },
      {
        q: "How is this different from just hiring a local consultant or agent?",
        a: "A local agent typically sells you their own network and opinion. This engagement is structured, documented, and regulatory-grounded — you get a roadmap you own, independent of any single relationship, that your team can hand to a new hire or a board member and have it still make sense. It doesn't disappear if the relationship with the agent ends.",
      },
      {
        q: "What does this typically cost?",
        a: "Scope-dependent — we quote after the discovery call once we understand your category, target regions, and current India presence (if any). We won't give you a figure before we understand what you actually need assessed, because the right scope for a single-category consumer brand looks very different from a multi-category industrial one.",
      },
      {
        q: "How long before we could realistically be selling in India?",
        a: "Highly category-dependent; the roadmap itself takes 4–6 weeks, with realistic first-sale timelines discussed as part of that roadmap rather than promised upfront. Regulatory categories with certification requirements will naturally run longer than those without, and we'll flag that early rather than late.",
      },
      {
        q: "We tried entering India once and it didn't work — can you help diagnose why?",
        a: "Yes — this is a common starting point. Part of the assessment is understanding what went wrong the first time — wrong region, wrong sales model, an unvetted distributor relationship, or a regulatory misstep — before proposing a new approach. Diagnosing the actual failure point matters more than starting over from scratch.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "Whatever the assessment concludes, you'll have something concrete to work from: either a documented case for a specific, sequenced entry, or an honest, evidence-based reason to hold off — which is worth knowing before capital, not after. Either outcome is a legitimate result of this engagement.",
    cta: {
      heading: "Ready to Find Out Whether India Fits?",
      supporting:
        "Tell us about your category and what you've tried so far. We'll tell you honestly what a real assessment would cover — and just as honestly if this isn't the right starting point for you.",
      label: "Book a Market Entry Consultation",
    },
    serviceType: "Market Entry Strategy Consulting",
  },

  "entity-setup": {
    slug: "entity-setup",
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
  },

  "sales-models": {
    slug: "sales-models",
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
  },

  "distributor-development": {
    slug: "distributor-development",
    eyebrow: "Distributor Development",
    meta: {
      title: "Distributor Development in India for Foreign Companies | IndiGTM",
      description:
        "Sourcing, vetting, onboarding, and performance management for your India distributor network — built on a validated sales model, not a cold list.",
    },
    h1: "A Distributor Network You Can Actually Verify and Manage",
    gradientWords: ["Verify", "Manage"],
    intro: [
      "Finding a distributor in India isn't the hard part — finding one whose claimed reach matches their real reach, from outside the country, is. Distributor Development covers the full lifecycle: sourcing candidates that fit the sales model already validated, vetting their actual capability and coverage rather than taking self-reported numbers at face value, onboarding them properly, and managing performance on an ongoing basis so the relationship doesn't quietly stall six months in.",
      "This is where most distributor-led entries actually succeed or quietly fail — not at the point of signing, but in the months after, when a relationship that looked promising on a call either compounds into real regional coverage or slowly stalls without anyone noticing until a selling season is already gone.",
      "If you haven't yet validated which commercial model fits your category — distributor-led, direct, hybrid, or marketplace-first — that decision belongs to Sales Model Design, the step that comes before this one. What follows assumes the model is already set, and focuses purely on execution: finding the right partners and keeping them accountable once they're live.",
      "It's also the engagement that gets called in after a brand has already learned the hard way that one promising relationship, however well it looked at signing, was never going to cover a country of this size on its own. If that's your situation, the fix isn't finding one better distributor — it's building the sourcing, vetting, and performance process that finds and manages several of them properly, region by region.",
    ],
    editorial: {
      eyebrow: "Why it matters",
      heading: "Why Performance Management Is the Real Ongoing Challenge",
      gradientWords: ["Challenge"],
      body: "Signing a distributor is a milestone, not a finish line. The more common failure mode isn't a bad initial choice — it's a relationship that starts reasonably well and then drifts, with no structured way to catch underperformance until revenue has already stalled. Foreign brands managing this from outside India, without a local presence, often don't find out a distributor has gone quiet until a quarter has passed. Ongoing performance management, not just onboarding, is what actually determines whether a distributor relationship compounds or fades.",
      bodyExtra:
        "That drift is rarely dramatic. It looks like a distributor who was enthusiastic in month one gradually deprioritizing your line in favor of something that's moving faster for them, or a regional partner who quietly stops opening new accounts once the easy ones are covered. None of that shows up as a crisis — it shows up as a number that's a little lower than expected, quarter after quarter, until someone finally asks why.",
    },
    coverage: {
      heading: "What's Included",
      intro:
        "Four workstreams that run in sequence for each region, and continue on an ongoing basis for as long as distributors are live.",
      items: [
        {
          title: "Sourcing",
          description:
            "Identifying distributor candidates that match your category, target regions, and the sales model already validated. We work from a shortlist built around fit, not a generic directory of anyone willing to take a call. Candidates who don't match the model — wrong tier, wrong category focus, wrong region — get filtered out before you ever spend time on a call with them.",
        },
        {
          title: "Vetting",
          description:
            "Verifying claimed reach, warehousing capability, and category experience against what's actually on the ground, not just what's presented in a pitch. A candidate who can't substantiate their numbers doesn't move forward, regardless of how the conversation went. This includes checking for conflicts with competing brands already in a candidate's portfolio.",
        },
        {
          title: "Onboarding",
          description:
            "Structuring the agreement, initial order terms, and launch support so the relationship starts on clear expectations. This is where most early friction gets removed before it becomes a pattern that's expensive to unlearn. It also sets the performance expectations both sides will be held to once tracking starts.",
        },
        {
          title: "Performance Management",
          description:
            "Ongoing tracking against agreed targets, with a structured process for addressing underperformance before it becomes a lost quarter — additional support, renegotiation, or, where necessary, replacement. The scorecard exists so a problem is caught in a quarter, not discovered a year later in declining sales you can no longer trace to a cause.",
        },
      ],
    },
    decision: {
      heading: "How Distribution Actually Layers in India",
      body: [
        "India's distribution structure is layered, not single-tier, in most categories: a national or regional distributor typically sells to a network of sub-distributors or super-stockists, who in turn supply the general trade — the independent retail outlets that still account for a large share of volume outside major metros. A candidate who looks strong on paper because they hold a national distribution agreement may still have thin coverage at the general-trade level in the regions that actually matter for your category.",
        "Understanding which tier a candidate genuinely operates at — and how deep their reach actually goes below that tier — is part of the vetting process itself, not a separate exercise. It's also why self-reported coverage numbers need to be checked against what's verifiable on the ground, rather than accepted as given.",
        "This is also why a network built for pan-India coverage is rarely one distributor per region — it's often a distributor plus the sub-distributor and general-trade relationships underneath them, all of which affect how deep your product actually reaches. We map that structure as part of sourcing, not after a candidate has already been onboarded.",
      ],
    },
    process: {
      heading: "Our Process",
      body: "Distributor Development starts from the sales model validated in Sales Model Design — we source candidates against that model rather than a generic distributor list. Each candidate is vetted for real reach and category fit, not just self-reported coverage claims. Once you've selected a partner, we structure onboarding and initial terms, then move into ongoing performance tracking so the relationship is actively managed rather than left to check in on itself.",
    },
    faqIntro:
      "These are the questions we hear most from brands who are either choosing distributor development for the first time or fixing a network that isn't performing.",
    faqs: [
      {
        q: "How do you verify a distributor's claimed reach from outside India?",
        a: "Through a combination of on-ground verification, category-specific reference checks, and cross-referencing claimed coverage against known regional retail and industrial buyer structures — not by taking a pitch deck's numbers at face value. Where a claim can't be substantiated, we say so rather than let it pass because it made a document look good. That verification happens before onboarding, not after a first order has already been placed.",
      },
      {
        q: "What happens if a distributor underperforms after onboarding?",
        a: "Performance management is built into the engagement from the start — we track against agreed targets and flag underperformance early enough to intervene, rather than discovering it a quarter later. The response depends on the cause: additional enablement, renegotiated terms, or, if the relationship genuinely isn't working, a transition to a new partner in that region. Either way, the decision is based on a documented track record, not a gut feeling.",
      },
      {
        q: "Do you handle the distributor agreement itself?",
        a: "The commercial structure and onboarding terms are handled here; the legal drafting of the agreement — including IP and brand-protection clauses — is a separate legal engagement that runs in close coordination with this one, so the commercial terms we agree on and the language in the contract actually match.",
      },
      {
        q: "Can this run before my entity is fully incorporated?",
        a: "Often, yes — a distributor-led entry can begin before incorporation depending on your category and invoicing structure. That sequencing question belongs to Market Entry Strategy, and it's usually resolved before this engagement starts, not during it.",
      },
      {
        q: "Do you work with distributors we've already identified ourselves, or only new candidates you source?",
        a: "Both — if you've already got candidates in conversation, we vet them against the same criteria we'd apply to a sourced shortlist before you sign anything. Plenty of engagements start with a distributor a founder met at a trade show; the vetting step is what turns that lead into an informed decision either way.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "A distributor network that performs isn't the product of one good sourcing decision — it's the product of a repeatable process, applied region by region, with someone accountable for catching problems before they show up as a missed selling season.",
    related: [
      { label: "Sales Model Design", href: "/services/sales-models" },
      { label: "Explore Industries", href: "/industries" },
    ],
    cta: {
      heading: "Ready to Build a Network You Can Actually Verify?",
      supporting:
        "Tell us your priority regions and category. We'll walk through what sourcing, vetting, and onboarding would look like for you.",
      label: "Book a Market Entry Consultation",
    },
    serviceType: "Distributor Sourcing and Management",
  },

  "market-research": {
    slug: "market-research",
    eyebrow: "Market Research & Demand Validation",
    meta: {
      title: "India Market Research & Demand Validation for Foreign Companies | IndiGTM",
      description:
        "Regional demand signals, competitive landscape mapping, and category feasibility for India — validated before you commit capital to entity setup or distributor sourcing.",
    },
    h1: "Know the Demand Before You Commit",
    gradientWords: ["Demand", "Commit"],
    intro: [
      "Every decision that follows — entity structure, sales model, distributor sourcing — is easier and cheaper to get right when it's built on real regional demand data instead of a national assumption. India's category-level demand varies significantly by region, income tier, and existing competitive presence, and a plan built on \"India is a big market\" rather than \"this specific region shows real demand for this specific category\" tends to cost far more to correct later than it would have cost to validate properly up front.",
    ],
    decision: {
      heading: "How We Actually Read Demand, Region by Region",
      body: [
        "This is the part clients ask about most, so it's worth spelling out rather than leaving as a black box. We pull from three overlapping sources rather than any single one. Trade and import data gives us a hard baseline on what's already moving into a category or a close substitute for it, region by region, which is particularly useful for categories with meaningful import volume. Competitive landscape mapping tells us who's already serving the category, at what price points, and through which channels — a region with strong demand but three entrenched local competitors reads very differently than one with the same demand and an open field. And where the first two sources leave a genuine gap, we run targeted validation conversations directly with potential buyers or channel partners in-region, rather than relying on desk research alone to answer a question that really needs a human on the other end of a call.",
        "None of these three sources is reliable on its own. Trade data can miss emerging demand that hasn't shown up in import volumes yet. Competitive mapping can overstate a market that looks crowded but is actually being served poorly. And conversations alone, without the data underneath them, can overweight whoever happened to be enthusiastic on a call. Cross-referencing all three is what gets us to a demand picture we're comfortable putting a client's capital behind.",
        "It's also worth noting what this process deliberately doesn't do: it doesn't extrapolate national demand from a single metro city's behavior, which is one of the more common shortcuts in lower-quality market research and one of the more reliably misleading ones. Buyer behavior, price sensitivity, and even basic category awareness can differ substantially between, say, Mumbai and a tier-two city in the same state, let alone between states. Treating one as representative of the other is how brands end up with a national launch plan built on a data point that only ever described one city.",
      ],
    },
    coverage: {
      heading: "What's Included",
      intro: "Four workstreams that turn a national assumption into a region-by-region demand picture you can act on.",
      items: [
        {
          title: "Regional Demand Signal Analysis",
          description: "Where genuine buyer demand exists for your category, broken down by region rather than assumed uniform across the country.",
        },
        {
          title: "Category Feasibility Assessment",
          description: "Whether your specific product fits India's regulatory, pricing, and competitive environment as currently structured, not as it might be in three years.",
        },
        {
          title: "Competitive Landscape Mapping",
          description: "Who's already serving this category in India, at what price points, and through which channels.",
        },
        {
          title: "Direct Input Into Market Entry Strategy",
          description: "Findings feed straight into region sequencing and entity-route decisions in Market Entry Strategy, rather than sitting as a standalone report nobody acts on.",
        },
      ],
    },
    process: {
      heading: "Our Process",
      body: "We start with your category and product specifics, then assess demand signals region by region rather than treating India as a single market with one answer. This includes competitive landscape mapping — who else is serving this category, at what price point, through what channels — and a feasibility read on how your product fits the current regulatory and pricing environment. The output is a demand and feasibility report that either stands alone as a decision-making document, or feeds directly into a full Market Entry Strategy engagement if you're ready to move from evidence to plan.",
    },
    faqIntro: "The questions below come up most once a demand validation engagement is actually on the table.",
    faqs: [
      {
        q: "Is this the same as Market Entry Strategy?",
        a: "Market Research is the evidence base; Market Entry Strategy is the plan built from it. Some clients need both — others already have a solid demand picture from prior activity in the market and start directly at Strategy instead.",
      },
      {
        q: "How do you assess regional demand without a physical presence?",
        a: "Through a combination of trade and import data, competitive landscape signals, category-specific market intelligence, and, where useful, targeted validation conversations with potential buyers or channel partners in-region — not a single desk-research pass.",
      },
      {
        q: "What if the research shows weak demand for my category?",
        a: "That's a genuinely valid and valuable outcome. Knowing before you commit capital to entity setup and distributor sourcing is the entire point of doing this first. We report findings honestly, including a \"not yet\" recommendation where the data actually supports it, rather than softening a weak read to keep an engagement moving.",
      },
      {
        q: "How long does a demand validation engagement usually take?",
        a: "Typically three to five weeks, depending on how many regions are in scope and how much category-specific data is publicly available versus needing to be gathered through direct conversations.",
      },
      {
        q: "Can this be run for more than one category at once, if we're evaluating a few product lines?",
        a: "Yes — it's common for clients entering with a small portfolio to want a comparative read across two or three categories before deciding where to focus first. We scope this as a slightly larger engagement rather than running each category as a fully separate project.",
      },
      {
        q: "Does the research account for how demand might shift over the next few years, or just current conditions?",
        a: "Both, to the extent the data supports it. Current demand and competitive presence form the core of the report, since that's what a launch decision has to be made against today. Where trade data shows a clear directional trend — a category growing steadily in import volume, or a region where competitive presence has thinned out over recent years — we flag that trajectory alongside the current snapshot, so the recommendation isn't purely a photograph of the market as it happens to look this quarter.",
      },
    ],
    proof: {
      title: "Client outcomes coming soon",
      description: "Real case results will be published here once available — no placeholder figures.",
    },
    closingNote:
      "Validated demand is the cheapest insurance policy in the entire entry process — a few weeks of research is a rounding error next to the cost of entity setup and distributor sourcing built on a region that never actually wanted the product.",
    related: [
      { label: "Market Entry Strategy", href: "/services/market-entry-strategy" },
      { label: "Explore Industries", href: "/industries" },
    ],
    cta: {
      heading: "Ready to Know the Demand Before You Commit?",
      supporting:
        "Tell us your category and the regions you're considering. We'll walk through what a real demand picture would take to build.",
      label: "Book a Market Entry Consultation",
    },
    serviceType: "Market Research and Demand Validation",
  },
};

export const servicePageList = Object.values(servicePages);
