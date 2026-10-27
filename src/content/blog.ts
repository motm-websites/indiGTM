export type ArticleCategory =
  | "Market Entry"
  | "Regulation & Compliance"
  | "Distributor Management"
  | "Industry News"
  | "Case Studies";

export const articleCategories: ArticleCategory[] = [
  "Market Entry",
  "Regulation & Compliance",
  "Distributor Management",
  "Industry News",
  "Case Studies",
];

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] };

export type RelatedLink = {
  label: string;
  href: string;
};

export type ThumbnailVariant = "routes" | "checklist" | "fork";

export type BlogPost = {
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  readTime: string;
  date: string;
  reviewer: string;
  /** Full <title> tag; defaults to "<title> | IndiGTM Blog". */
  metaTitle?: string;
  metaDescription: string;
  thumbnail: ThumbnailVariant;
  /** Optional photo shown on the blog card in place of the illustrated thumbnail. */
  image?: { src: string; alt: string };
  body: ArticleBlock[];
  related: RelatedLink[];
};

export const blogHubMeta = {
  title: "India Market Entry News & Commentary | IndiGTM Blog",
  description:
    "Timely commentary on India market entry — regulatory updates, distributor market shifts, and sector news for foreign companies evaluating or operating in India.",
};

export const blogHero = {
  eyebrow: "Blog",
  h1: "India Market Entry — News, Commentary & Distributor-Market Insight",
};

export const blogPosts: BlogPost[] = [
  {
    slug: "region-by-region-india-distributor-strategy",
    title: "Why Your India Distributor Strategy Needs a Region-by-Region Plan, Not One Distributor",
    category: "Distributor Management",
    excerpt:
      "The single most expensive mistake foreign brands make in India is treating one distributor relationship as national coverage.",
    readTime: "6 min read",
    date: "2026-08-08",
    reviewer: "[Reviewer name/title — pending]",
    metaTitle: "Region-by-Region India Distributor Strategy | IndiGTM",
    metaDescription:
      "How to build an India distributor strategy region by region: coverage, partner types and where to start.",
    thumbnail: "routes",
    image: {
      src: "/images/blog/region-by-region-highway-interchange.jpg",
      alt: "Aerial view of a multi-directional highway interchange in Mumbai, India",
    },
    body: [
      {
        type: "p",
        text: "The single most common — and most expensive — mistake foreign brands make when entering India is signing one distributor agreement and treating it as a national go-to-market. It rarely is. A distributor who dominates in one state can have effectively no presence, warehousing, or last-mile relationships two states over, and by the time that gap becomes visible, a full selling season has often already been lost.",
      },
      {
        type: "h2",
        text: "India Is Roughly Thirty Markets, Not One",
      },
      {
        type: "p",
        text: "It's tempting to treat India the way you'd treat a mid-sized European country: pick a capable partner, sign an agreement, and let them run the market. India doesn't work that way. It's a federation of states with meaningfully different consumer behavior, retail structures, languages, and — for regulated categories — compliance requirements that vary enough by state and sector that a single national playbook rarely survives contact with the actual market unchanged.",
      },
      {
        type: "h3",
        text: "Reach and Warehousing Rarely Extend Beyond One or Two States",
      },
      {
        type: "p",
        text: "Most India-based distributors, even well-established ones, operate within a genuinely limited geographic footprint. Their warehousing, their last-mile delivery relationships, and their on-the-ground sales presence are typically concentrated in one or two states — sometimes a single metro and its surrounding region. A distributor based in Maharashtra with strong Mumbai and Pune coverage may have no meaningful reach into Tamil Nadu or West Bengal, regardless of what the initial conversation implied about their \"pan-India\" capability.",
      },
      {
        type: "h3",
        text: "Business Culture and Language Differences Compound the Gap",
      },
      {
        type: "p",
        text: "Layered on top of the geographic reality is a business-culture one. Negotiation style, payment-term norms, and day-to-day operating rhythm can differ meaningfully from one region to another, and language differences affect everything from packaging and point-of-sale materials to how a sales conversation actually happens on the ground. A single distributor, however capable within their home region, is rarely equipped to navigate that variation across the country on your behalf.",
      },
      {
        type: "h2",
        text: "What a Coverage Gap Actually Costs You",
      },
      {
        type: "p",
        text: "The real cost of this mistake isn't just the regions you never reach — it's the false sense of coverage in the meantime. A brand that believes it has \"an India distributor\" often stops actively planning for the rest of the country, only to discover a year or two later that large parts of a genuinely large addressable market were never actually being served. Worse, without a way to independently verify what a distributor is actually doing on the ground, underperformance in a supposedly covered region can go unnoticed for months, quietly costing sales that a foreign head office assumed were happening.",
      },
      {
        type: "h2",
        text: "The Alternative: A Phased, Region-Prioritized Build",
      },
      {
        type: "p",
        text: "The brands that get real coverage in India don't treat distributor sourcing as a single event — they treat it as a deliberate, ongoing build, sequenced region by region. In practice, that looks like:",
      },
      {
        type: "ul",
        items: [
          "Starting with one to three priority regions, chosen by demand signal and distribution readiness rather than convenience.",
          "Vetting each regional candidate independently — reach, warehousing, and existing product-line conflicts don't transfer from one region's distributor to the next.",
          "Onboarding with structure, so each new distributor is selling correctly from day one rather than learning your product and positioning by trial and error.",
          "Expanding to additional regions only once the first phase is generating consistent, trackable performance — not on a fixed calendar regardless of results.",
        ],
      },
      {
        type: "h2",
        text: "Managing Performance Once Distributors Are Live",
      },
      {
        type: "p",
        text: "A region-by-region build only pays off if performance is actually managed once distributors are live, not just at the point of signing. That means agreed targets, regular scorecards, and — critically — a defined escalation path for underperformance: additional enablement, renegotiated terms, or, where necessary, a transition to a new partner in that region. Without that structure, a growing distributor network is really just a growing number of unverified relationships, which is the exact problem a region-by-region plan is meant to solve.",
      },
      {
        type: "p",
        text: "None of this requires slowing down your entry. It requires being honest, from the first distributor conversation onward, about what one relationship can and can't cover — and building the process that closes the gap deliberately, rather than discovering it by accident eighteen months in.",
      },
    ],
    related: [
      { label: "Distributor partner search in India", href: "/services/distributor-development" },
      { label: "Market entry in India", href: "/services/market-entry-strategy" },
    ],
  },

  {
    slug: "five-questions-before-signing-india-distributor-agreement",
    title: "Five Questions to Ask Before Signing an Indian Distributor Agreement",
    category: "Distributor Management",
    excerpt:
      "A practical vetting checklist for foreign brands — because a signed agreement is not the same thing as a working sales channel.",
    readTime: "6 min read",
    date: "2026-08-14",
    reviewer: "[Reviewer name/title — pending]",
    metaDescription:
      "Five practical questions foreign brands should ask before signing any India distributor agreement, covering reach, financial standing, conflicts, logistics, and performance.",
    thumbnail: "checklist",
    image: {
      src: "/images/blog/distributor-agreement-signing.jpg",
      alt: "Business partners shaking hands over a signed distribution agreement",
    },
    body: [
      {
        type: "p",
        text: "A signed distributor agreement feels like progress. It isn't, on its own, a working sales channel — and the gap between the two is exactly where most foreign brands run into trouble in India. Before any agreement gets signed, five practical questions are worth answering properly. None of them require specialist regulatory knowledge; they require asking the right thing and verifying the answer rather than taking it at face value.",
      },
      {
        type: "p",
        text: "It's worth saying upfront why this matters as much as it does. Unlike a domestic distribution deal in a market you already understand, an India distributor agreement is often signed at a distance — over video calls, through an introduction, sometimes without ever seeing the actual warehouse or sales operation in person. That distance is exactly where optimistic claims go unchallenged, and where a foreign brand ends up discovering the real picture only after volumes disappoint.",
      },
      {
        type: "h2",
        text: "1. What's Their Real Regional Reach — Versus Claimed?",
      },
      {
        type: "p",
        text: "\"Pan-India\" is one of the most overused phrases in an India distributor pitch, and it's rarely literally true. Ask specifically which states or cities a candidate actively serves today — not where they say they \"can\" reach with effort — and ask for evidence: existing accounts, warehousing locations, or delivery routes. A distributor with genuinely strong reach in two or three states is a legitimate, valuable partner for those regions. The problem is treating that regional strength as if it were national coverage.",
      },
      {
        type: "h2",
        text: "2. What's Their Financial Standing and Payment-Term Track Record?",
      },
      {
        type: "p",
        text: "A distributor's financial health directly affects your business: it determines whether they can carry adequate inventory, extend reasonable credit terms to their own retail network, and weather a slow sales quarter without pulling back on your product in favor of a faster-moving line. Ask for basic financial references and be direct about how they've historically handled payment terms with other principals. This isn't about distrust by default — it's the same diligence you'd expect any serious partner to welcome.",
      },
      {
        type: "h2",
        text: "3. What Competing or Conflicting Product Lines Do They Already Carry?",
      },
      {
        type: "p",
        text: "A distributor who already carries a close competitor's product rarely prioritizes yours, no matter how the initial conversation goes. Ask for a full list of the product lines and brands they currently represent, and look specifically for direct category overlap. Some adjacency is normal and even useful — it signals category expertise — but a direct competing line in the same price band is a real conflict worth surfacing before signing, not after volumes disappoint.",
      },
      {
        type: "h2",
        text: "4. What Warehousing, Logistics, and After-Sales Capability Do They Actually Have?",
      },
      {
        type: "p",
        text: "For most categories, and especially for anything technical, warehousing and logistics capability is not a nice-to-have — it's the difference between a distributor who can actually fulfil demand and one who generates orders they can't reliably serve. For technical or industrial categories specifically, after-sales service and spares capability often matters as much to the end buyer as the initial sale. Ask to see the physical setup where possible, not just a description of it — a warehouse address on a slide deck and a warehouse you can actually verify are not the same claim.",
      },
      {
        type: "h2",
        text: "5. How Will Performance Be Measured — and What Happens If They Underperform?",
      },
      {
        type: "p",
        text: "This is the question most foreign brands skip, and it's arguably the most important one. Before signing, agree on what success actually looks like — specific, trackable targets, not a vague expectation — and agree on what happens if those targets aren't met: additional support, renegotiated terms, or an exit path. A distributor relationship without a defined performance process isn't really being managed; it's being hoped for.",
      },
      {
        type: "h2",
        text: "Vetting Is Ongoing Management, Not a One-Time Signature",
      },
      {
        type: "p",
        text: "It's worth being clear about what these five questions are actually for. They're not a one-time gate you clear before a signature and then forget about — they're the start of an ongoing management relationship. Reach can change, financial standing can shift, and a distributor who was conflict-free at signing might take on a competing line eighteen months later. Revisiting these same five questions periodically, not just at the outset, is what turns a signed agreement into a channel you can actually rely on.",
      },
      {
        type: "p",
        text: "None of this is about assuming bad faith. Most India distributors are legitimate operators who will answer these questions honestly when asked directly and specifically — the risk isn't dishonesty, it's a foreign brand never asking in the first place, and mistaking an enthusiastic pitch for a verified fact. Building the habit of asking, checking, and revisiting is the actual work of managing a distributor-led entry, not a formality that ends once the contract is signed.",
      },
    ],
    related: [
      { label: "India distributor partner identification", href: "/services/distributor-development" },
      { label: "India entry strategy", href: "/services/market-entry-strategy" },
      { label: "Distributor Vetting Template", href: "/resources" },
    ],
  },

  {
    slug: "distributor-direct-or-hybrid-first-sales-model-india",
    title: "Distributor, Direct, or Hybrid: Choosing a First Sales Model for India",
    category: "Market Entry",
    excerpt:
      "How a first-time entrant should reason through the four common India sales models — and why most brands don't start with direct.",
    readTime: "7 min read",
    date: "2026-08-20",
    reviewer: "[Reviewer name/title — pending]",
    metaTitle: "Distributor, Direct or Hybrid: India Sales Models | IndiGTM",
    metaDescription:
      "Compare distributor-led, direct and hybrid sales models for India, with the trade-offs, costs and control involved.",
    thumbnail: "fork",
    image: {
      src: "/images/blog/distribution-warehouse.jpg",
      alt: "Industrial distribution warehouse with stocked pallet racking",
    },
    body: [
      {
        type: "p",
        text: "Foreign brands evaluating India almost always ask some version of the same question early: should we go direct, or work through a distributor? It's a reasonable place to start, but it's the wrong frame — the real decision usually isn't binary. Most first-time entrants are choosing between four workable structures, and the right one depends less on preference and more on category, capital, margin sensitivity, and how much control the brand actually needs to protect.",
      },
      {
        type: "h2",
        text: "The Four Models on the Table",
      },
      {
        type: "h3",
        text: "Distributor / Channel Model",
      },
      {
        type: "p",
        text: "Working through a distributor is the fastest route to regional coverage and carries the lowest upfront capital exposure, since it doesn't require a local entity or a hired sales team on day one. The trade-off is real: you give up direct control over pricing consistency, service quality, and end-customer data, and you're relying on a partner's execution rather than your own. For most first-time entrants, this is where India distribution begins — not because it's the only serious option, but because it's the one that doesn't require betting heavily before demand is proven.",
      },
      {
        type: "h3",
        text: "Direct Sales Team",
      },
      {
        type: "p",
        text: "A direct model offers maximum control and margin capture, but it requires an India entity, local hiring, and meaningfully more time before first revenue. For a brand with no existing India presence, this is rarely the right starting model — the operational lift is significant, and without validated demand, it's a large commitment made on assumption rather than evidence. Direct sales tends to become realistic once volume in a category or region already justifies the entity and headcount cost, not before.",
      },
      {
        type: "h3",
        text: "Hybrid Model",
      },
      {
        type: "p",
        text: "A hybrid approach — distributor-led in secondary markets and regions where the brand lacks reach, direct in strategic metros or key accounts — is the most common structure among mid-sized foreign brands once they've cleared initial entry. It lets a brand protect the relationships and accounts that matter most while still achieving broader coverage through partners elsewhere. The trade-off is operational complexity: running two structures at once requires clear rules for which channel serves which region or account type, or the two can end up quietly competing for the same customer.",
      },
      {
        type: "h3",
        text: "Marketplace-First Model",
      },
      {
        type: "p",
        text: "Using established Indian or pan-Asian marketplaces to test demand and build initial sales velocity is a genuinely lower-commitment way to validate a category before committing to a distributor or direct build-out. It's particularly relevant for categories — consumer electronics among them — where a meaningful share of purchase behavior already happens online. The limitation is control: brand presentation and pricing are constrained by the marketplace's rules, and the relationship with the end customer is mediated by the platform rather than owned directly.",
      },
      {
        type: "h2",
        text: "What Actually Drives the Choice",
      },
      {
        type: "p",
        text: "Category matters more than almost anything else. A technical, relationship-driven category — industrial equipment, for instance — tends to reward a distributor or hybrid model with genuine technical credibility on the ground, since buyers evaluate the seller's service capability as part of the purchase decision. A price-sensitive, high-volume consumer category may be well suited to a marketplace-first test before a bigger structural commitment.",
      },
      {
        type: "p",
        text: "Capital and margin sensitivity matter just as much. Distributor and marketplace models typically compress margin by the channel's markup; direct sales protects margin but shifts real cost into local operations and headcount. Neither is free — the cost simply shows up in a different place on the P&L, and the right trade-off depends on how much margin a brand can genuinely afford to give up in year one versus how much operational investment it can absorb up front.",
      },
      {
        type: "h2",
        text: "Why Most Brands Validate Before Going Direct",
      },
      {
        type: "p",
        text: "Across categories, a consistent pattern holds: most foreign brands validate demand through a distributor or marketplace-first approach before layering in direct sales, rather than starting there. Sourcing and onboarding a first regional distributor typically takes somewhere in the range of eight to twelve weeks, with pan-India coverage more realistically built as a multi-phase effort over twelve to eighteen months — directional timelines, not guarantees, and highly category-dependent. That sequencing lets a brand learn how Indian buyers in its category actually behave before committing to the higher fixed cost of a direct operation.",
      },
      {
        type: "p",
        text: "None of the four models is inherently the correct answer. The mistake isn't picking distributor-led, direct, hybrid, or marketplace-first — it's picking one without naming the specific reasons, and the conditions under which the brand would revisit that decision as the India business grows.",
      },
    ],
    related: [
      { label: "Sales Models", href: "/services/sales-models" },
      { label: "Finding distributors in India", href: "/services/distributor-development" },
      { label: "How to enter India", href: "/services/market-entry-strategy" },
    ],
  },
];

// Backlog — future post titles only. Do NOT render as live cards until fully written.
export const blogBacklog: { title: string; category: ArticleCategory }[] = [
  { title: "What Recent GST Changes Mean for Foreign Brands Selling Through Indian Distributors", category: "Regulation & Compliance" },
  { title: "BIS Certification Delays: What's Changed and How to Plan Around Them", category: "Regulation & Compliance" },
  { title: "Direct Sales vs. Distributor-Led: What Changed for Foreign FMCG Brands This Year", category: "Industry News" },
];
