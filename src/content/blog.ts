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

/**
 * Block text (p, ul/ol items, table cells, callout text) may contain
 * **bold** spans and inline links written as [label](/href).
 */
export type ArticleBlock =
  | { type: "p"; text: string; italic?: boolean }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** rowHeaders: render the first cell of each row as a bold row header. */
  | { type: "table"; headers: string[]; rows: string[][]; rowHeaders?: boolean }
  | { type: "callout"; title: string; text: string; links: RelatedLink[] };

export type RelatedLink = {
  label: string;
  href: string;
};

export type FaqItem = {
  question: string;
  answer: string;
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
  /** Rendered after the body as "Frequently asked questions" and emitted as FAQPage JSON-LD. */
  faq?: FaqItem[];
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

  {
    slug: "india-manufacturing-pmi-foreign-industrial-suppliers",
    title: "India's Factory Activity Is at a 9-Month High: How Foreign Industrial Suppliers Should Read the Signal",
    category: "Industry News",
    excerpt:
      "India's manufacturing PMI rose to 55.7 in November, a 9-month high. Here is how foreign equipment and component suppliers should read that demand signal.",
    readTime: "4 min read",
    date: "2026-12-01",
    reviewer: "[Reviewer name/title — pending]",
    metaTitle: "India Factory Activity at 9-Month High | IndiGTM",
    metaDescription:
      "India's manufacturing PMI hit 55.7 in November, a 9-month high. Here is what foreign industrial suppliers should do with that demand signal.",
    thumbnail: "checklist",
    image: {
      src: "/images/blog/india-factory-floor-production-line.jpg",
      alt: "Factory floor with rows of automated production machines",
    },
    body: [
      {
        type: "p",
        text: "India's factories had a strong November. The HSBC India Manufacturing PMI, compiled by S&P Global, rose to 55.7 from 54.7 in October. That is its highest reading since February, when it stood at 56.9, and it was driven by stronger new orders and faster output growth, according to Business Standard.",
      },
      {
        type: "p",
        text: "For most readers, that is a headline. For a foreign equipment, component or technical-services company deciding whether and when to push into India, it is a useful timing signal, as long as you read it correctly.",
      },
      { type: "h2", text: "What the PMI Actually Measures" },
      {
        type: "p",
        text: "The PMI is a monthly survey of purchasing managers. A reading above 50 means conditions improved compared with the previous month, and the further above 50, the stronger the improvement. It tracks new orders, output, employment and input costs.",
      },
      {
        type: "p",
        text: "Two things matter for you. First, it is a survey of buyers, so it reflects the people who place orders for materials, parts and equipment. Second, it measures direction and momentum, not the size of any single opportunity. A strong reading tells you demand is moving up. It does not tell you which accounts will buy from you.",
      },
      { type: "h2", text: "Why a Demand Upswing Matters to a Foreign Supplier" },
      {
        type: "p",
        text: "When factory orders and output rise, plant managers and procurement teams get busier. That changes how they behave:",
      },
      {
        type: "ul",
        items: [
          "They have more reasons to evaluate new suppliers. Capacity pressure creates room for equipment, automation, tooling and service providers they have not used before.",
          "They are more open to shorter, practical conversations. Teams that are stretched respond to relevance and clarity, not long introductions.",
          "Competitors move faster too. Local and regional suppliers also see the same demand and tighten relationships with the best accounts.",
        ],
      },
      {
        type: "p",
        text: "The companies that gain from a good quarter are usually the ones that already know whom they want to approach.",
      },
      { type: "h2", text: "Three Practical Steps to Take Now" },
      { type: "h3", text: "1. Prioritise Segments, Not the Whole Country" },
      {
        type: "p",
        text: "A national PMI hides large differences between sectors and regions. Use this moment to rank the industries where your product solves a real problem, then rank the regions where those industries are concentrated. Start with the top two or three combinations.",
      },
      { type: "h3", text: "2. Build a Named Account List" },
      {
        type: "p",
        text: "Move from \"manufacturers in India\" to specific plants and companies, with a reason each one fits. For every account, note who influences the decision: the plant head, engineering, procurement and, in many cases, an external consultant or the owner. Technical purchases involve several people, so one contact is rarely enough.",
      },
      { type: "h3", text: "3. Avoid Betting on a Single Distributor" },
      {
        type: "p",
        text: "Strong demand makes it tempting to sign the first partner who shows interest. Coverage in India is regional, and one distributor seldom covers every market well. Vet partners on the accounts they already serve, not on the size of their pitch. Our earlier piece on a region-by-region distributor plan explains why.",
      },
      { type: "h2", text: "What a Good Month Does Not Prove" },
      {
        type: "p",
        text: "One reading is not a trend. The PMI moved from 55.1 in September to 54.7 in October before rising in November, so it can slip as easily as it rises. Treat it as a reason to prepare, not as a guarantee of orders. The sensible response is to do the groundwork that pays off in any market: research, shortlisting and partner checks. Then you are ready to move fast when conditions stay strong.",
      },
      { type: "h2", text: "FAQ" },
      { type: "h3", text: "Is a higher PMI a reason to enter India now?" },
      {
        type: "p",
        text: "It is a positive signal for demand, but the entry decision should rest on fit: whether your product suits Indian buyers, whether you have a route to them, and whether you can support orders locally.",
      },
      { type: "h3", text: "How often should I check the PMI?" },
      {
        type: "p",
        text: "Monthly, when it is released at the start of each month. Look at the trend over three to six months rather than one reading.",
      },
      { type: "h3", text: "What is the first step after seeing good demand data?" },
      {
        type: "p",
        text: "Narrow your target to a few industry and region combinations and build a named account list.",
      },
      {
        type: "p",
        text: "Not sure where your product fits in India's current demand? Take the 5-minute India GTM Assessment, or book a free India market call.",
      },
    ],
    related: [
      { label: "India Market Research", href: "/services/market-research" },
      { label: "Industrial industry", href: "/industries/industrial" },
      { label: "Manufacturing industry", href: "/industries/manufacturing" },
      { label: "India GTM Assessment", href: "/#assessment" },
      { label: "Region-by-region India distributor strategy", href: "/blog/region-by-region-india-distributor-strategy" },
      { label: "Book a free India market call", href: "/contact" },
    ],
  },

  {
    slug: "india-b2b-buying-committee-who-decides",
    title: "Who Really Decides in an Indian B2B Purchase? How to Map the Buying Committee",
    category: "Market Entry",
    excerpt:
      "Good calls with a purchase manager often go quiet because they were only one voice. Here is who really decides in an Indian industrial purchase, and how to reach them in the right order.",
    readTime: "7 min read",
    date: "2026-12-05",
    reviewer: "[Reviewer name/title — pending]",
    metaTitle: "India B2B Buying Process: Who Really Decides? | IndiGTM",
    metaDescription:
      "Selling technical products in India? Learn who influences each purchase, how to map the buying committee and how to reach the right people.",
    thumbnail: "routes",
    image: {
      src: "/images/blog/india-b2b-buying-committee-meeting.jpg",
      alt: "Business team in a Bengaluru meeting room listening to a colleague present a proposal",
    },
    body: [
      {
        type: "p",
        italic: true,
        text: "A European equipment maker spends three months talking to a purchase manager in India. The calls go well. The manager is polite, asks for a quote and promises to \"discuss internally\". Then nothing happens.",
      },
      {
        type: "p",
        text: "The product was fine. The problem is that the purchase manager was only one voice among several. The engineer who writes the specification, the plant head who will live with the equipment and the owner who signs off had never heard of the company.",
      },
      {
        type: "p",
        text: "This is one of the most common reasons good products stall in India. This guide explains the India B2B buying process, who influences each decision, and how to map the buying committee so you reach the right people in the right order.",
      },
      { type: "h2", text: "Why One Contact Is Never Enough" },
      {
        type: "p",
        text: "Technical products are rarely bought by one person. In most Indian industrial and engineering companies, a purchase involves several people with different priorities, and the sales cycle is longer than many foreign teams expect.",
      },
      {
        type: "p",
        text: "A single enthusiastic contact can open the door. But if that contact cannot influence the others, the deal goes quiet. Your job is to understand the whole group, not only the person who answers your email.",
      },
      { type: "h2", text: "The Six Roles in a Typical Indian Industrial Purchase" },
      {
        type: "p",
        text: "Titles differ from company to company, but these roles appear again and again:",
      },
      {
        type: "table",
        headers: ["Role", "What they care about", "How they influence", "What to give them"],
        rowHeaders: true,
        rows: [
          [
            "Plant or operations head (end user)",
            "Uptime, output, easy maintenance, service response",
            "Can support or block a purchase based on daily experience",
            "Application results, service plan, spares availability",
          ],
          [
            "Design or project engineer (specifier)",
            "Technical fit, performance, standards, compatibility",
            "Writes or approves the specification that decides which suppliers qualify",
            "Datasheets, drawings, test data, technical call",
          ],
          [
            "Procurement or purchase manager",
            "Price, delivery, payment terms, supplier reliability",
            "Runs quotes, comparisons and negotiation",
            "Clear pricing basis, lead times, references",
          ],
          [
            "Finance head",
            "Payment terms, cash flow, total cost",
            "Can slow or stop approvals on commercial terms",
            "Transparent terms and a total-cost view",
          ],
          [
            "Owner, MD or senior management",
            "Risk, long-term value, trust in the supplier",
            "Often approves high-value or first-time supplier decisions",
            "Credibility, proof of local commitment",
          ],
          [
            "External influencers (consultants, EPC contractors, existing suppliers)",
            "Project fit, their own relationships and risk",
            "Recommend or approve vendors on projects",
            "Early introductions and technical clarity",
          ],
        ],
      },
      { type: "h2", text: "How Decision Power Shifts by Company Type" },
      {
        type: "p",
        text: "The balance between these roles changes with the type of buyer. The patterns below are typical, not fixed rules, so always check them for each account.",
      },
      {
        type: "table",
        headers: ["Type of buyer", "What usually happens"],
        rowHeaders: true,
        rows: [
          [
            "Large, structured company",
            "Procurement runs a formal process, but the technical team often decides which suppliers are even allowed to quote.",
          ],
          [
            "Mid-sized, family-run company",
            "Procurement and engineering do the groundwork, but the owner or a senior family member often has the final say, especially on larger spends.",
          ],
          [
            "EPC or project-led buyer",
            "Project requirements, consultants and client approvals shape the approved vendor list. Getting on the list early matters more than winning the final quote.",
          ],
        ],
      },
      { type: "h2", text: "Four Mistakes Foreign Suppliers Make" },
      {
        type: "ol",
        items: [
          "**Pitching only to procurement.** A buyer can ask for your price, but cannot decide on the specification. Without an engineer who wants your product, a price quote is just one number in a comparison table.",
          "**Skipping the specifier.** If the specification is written around a competitor, you will be quoting against a document designed for someone else. Reach the technical team before the specification is fixed.",
          "**Ignoring the owner in mid-sized firms.** In many smaller and mid-sized companies, the final decision sits with one senior person. If you never reach them, you may be negotiating with someone who has no authority to say yes.",
          "**Treating silence as a no.** Long cycles mean quiet periods are normal. A planned, helpful follow-up keeps you visible until the buyer is ready.",
        ],
      },
      { type: "h2", text: "How to Map a Buying Committee in Five Steps" },
      {
        type: "ol",
        items: [
          "**Pick one target account.** Start with a company that clearly uses products like yours.",
          "**Identify the roles.** Use LinkedIn, the company website, trade directories and your local partners to find who sits in each role.",
          "**Write a one-line note for each person.** What does this person care about, and what would make their job easier?",
          "**Plan the order of contact.** For technical products, start with the engineer or user, bring in procurement once the fit is clear, and involve senior management when the commercial case is ready.",
          "**Track it in one place.** Keep a simple account map and update it after every conversation.",
        ],
      },
      { type: "p", text: "A simple account map you can copy:" },
      {
        type: "table",
        headers: ["Role", "Name and title", "Status", "Next step"],
        rows: [
          ["Plant head", "", "Not contacted / In touch / Champion", ""],
          ["Project engineer", "", "Not contacted / In touch / Champion", ""],
          ["Procurement", "", "Not contacted / In touch / Champion", ""],
          ["Finance", "", "Not contacted / In touch / Champion", ""],
          ["Owner or senior approver", "", "Not contacted / In touch / Champion", ""],
        ],
      },
      { type: "h2", text: "What to Say to Each Role" },
      {
        type: "p",
        text: "The same product needs a different message for each person. Keep it short and specific:",
      },
      {
        type: "ul",
        items: [
          "**To the engineer:** \"Here is how our product performs in applications like yours, with test data and drawings.\"",
          "**To the plant head:** \"Here is how we keep your line running: service response, spares and training.\"",
          "**To procurement:** \"Here is our price basis, lead time and a few references you can check.\"",
          "**To finance:** \"Here is our payment structure and what the total cost looks like over time.\"",
          "**To the owner:** \"Here is our commitment to India and how we will support you after the sale.\"",
        ],
      },
      { type: "h2", text: "Where Local Help Makes the Difference" },
      {
        type: "p",
        text: "Mapping the committee is only half the job. Reaching each person takes time, plant-level access and follow-up in the right time zone, often in Hindi or a regional language alongside English. That is hard to do from overseas.",
      },
      {
        type: "p",
        text: "Our [India GTM strategy](/services/india-gtm-strategy) work defines your target accounts and buyer personas. Our [India customer and partner acquisition](/services/india-customer-acquisition) team runs focused outreach to start real conversations, and our [India sales representation](/services/india-sales-representation) gives you people on the ground who follow up and report back. If you are still deciding on a route, read our guide to [choosing a first sales model for India](/blog/distributor-direct-or-hybrid-first-sales-model-india).",
      },
      { type: "h2", text: "The Bottom Line" },
      {
        type: "p",
        text: "In India, winning a technical B2B sale means winning a group of people, not one contact. Map who is involved, give each person what they need and reach them in the right order. Companies that do this stop wondering why good calls go quiet, and start building a pipeline they can predict.",
      },
      {
        type: "callout",
        title: "Not sure who to talk to first?",
        text: "Take the 5-minute India GTM Assessment, or book a free 30-minute call. We will point you to the right starting place, in your time zone.",
        links: [
          { label: "Take the India GTM Assessment", href: "/#assessment" },
          { label: "Book a free call", href: "/contact" },
        ],
      },
    ],
    faq: [
      {
        question: "Who makes the final purchasing decision in an Indian industrial company?",
        answer:
          "It varies by company size and the value of the purchase. Engineers and plant users usually shape the specification, procurement negotiates price and terms, and senior management or the owner approves higher-value or less familiar purchases. Treat the decision as a group effort, not one person's call.",
      },
      {
        question: "How many people are involved in a B2B purchase of technical equipment in India?",
        answer:
          "Often several, and more for high-value, custom or capital equipment. Expect at least a technical evaluator, a buyer from procurement and a senior approver, plus finance and outside advisors in some cases.",
      },
      {
        question: "Should I start with procurement or with engineering?",
        answer:
          "For technical products, it usually works better to start with the engineer or user who will specify and use the product, and bring in procurement once the technical fit is clear. Starting with a price conversation too early often shortens the conversation instead of moving it forward.",
      },
      {
        question: "How long are sales cycles for industrial products in India?",
        answer:
          "Plan for several months, and longer for capital equipment or project-led purchases. Build your pipeline and forecasts around that, and measure progress through meetings and qualified conversations, not just closed orders.",
      },
      {
        question: "Can I map buying committees without a local team?",
        answer:
          "You can start remotely with LinkedIn and company research, but plant-level access, local follow-up and relationship building are much easier with people on the ground in India.",
      },
    ],
    related: [
      { label: "India Market Research", href: "/services/market-research" },
      { label: "Engineering industry", href: "/industries/engineering" },
      { label: "Industrial industry", href: "/industries/industrial" },
      { label: "Manufacturing industry", href: "/industries/manufacturing" },
    ],
  },

  {
    slug: "how-indian-industrial-buyers-shortlist-foreign-suppliers",
    title: "Digital Plus Local: How Indian Industrial Buyers Shortlist Foreign Suppliers",
    category: "Industry News",
    excerpt:
      "Indian industrial buyers now research online but still decide on local trust. Here is what gets a foreign supplier shortlisted: proof, lead times, support and clear terms.",
    readTime: "7 min read",
    date: "2026-12-05",
    reviewer: "[Reviewer name/title — pending]",
    metaTitle: "How Indian Buyers Shortlist Foreign Suppliers | IndiGTM",
    metaDescription:
      "Indian industrial buyers research online but decide on local trust. See what gets a foreign supplier shortlisted: proof, lead times, support and clear terms.",
    thumbnail: "checklist",
    image: {
      src: "/images/blog/engineers-reviewing-supplier-data-laptop.jpg",
      alt: "Three engineers reviewing technical data on a laptop beside industrial equipment",
    },
    body: [
      {
        type: "p",
        italic: true,
        text: "Industrial buying in India has long run on relationships: people you know, suppliers you have used before and a phone number you can call when something breaks. That is still true. But there is a new layer on top of it.",
      },
      {
        type: "p",
        text: "Buyers now often research suppliers online before they pick up the phone. They check your website, your profile and your references first. Then they decide whether you are worth a call, and whether you will still be there after the sale.",
      },
      {
        type: "p",
        text: "For a foreign supplier, this changes the question from \"How do we get noticed?\" to \"How do Indian buyers choose suppliers, and what makes us shortlist-ready?\" This guide answers it.",
      },
      { type: "h2", text: "What Is Changing in Indian Industrial Buying" },
      { type: "p", text: "Three shifts matter for foreign companies:" },
      {
        type: "ul",
        items: [
          "**Online research comes first.** Commentary on Indian industrial procurement describes a move from purely relationship-led buying toward hybrid models that combine technology with human expertise. In short, digital plus local.",
          "**Procurement is about execution, not only price.** Buyers increasingly care about delivery coordination, visibility and reliability across projects and cities, not just the lowest quote.",
          "**Trust signals are checked early.** Buyers look for verified profiles, references and clear information before they invest time in a supplier.",
        ],
      },
      {
        type: "p",
        text: "The result is a two-step test. First, you must look credible and clear online. Then, you must prove you can deliver and support locally.",
      },
      { type: "h2", text: "Seven Things That Get a Foreign Supplier Shortlisted" },
      {
        type: "ol",
        items: [
          "**Clear, specific product information.** Datasheets, specifications, drawings and application examples that a technical buyer can use without emailing you first.",
          "**Proof from similar customers.** References, installed base and case studies. Proof from India or similar operating conditions is strongest.",
          "**Realistic lead times and stock.** \"When can I get it?\" often matters as much as \"How much is it?\" Say how long delivery takes and what you can hold locally.",
          "**A clear commercial basis.** State the price basis (for example, whether it is delivered to the buyer's site), minimum order quantities and payment terms, so buyers can compare you with local alternatives.",
          "**A reachable local contact.** Someone in Indian time who answers quickly, can visit the plant and speaks the buyer's language, whether English, Hindi or a regional language.",
          "**A service and spares plan.** How will a breakdown be handled? Who holds the spares? How fast do you respond?",
          "**Consistent trust signals.** A professional website, an active company profile, verified listings where relevant and references a buyer can actually call.",
        ],
      },
      { type: "h2", text: "What Buyers Ask and How to Answer" },
      {
        type: "p",
        text: "Every Indian buyer asks the same silent questions. Here is how weak and strong answers compare:",
      },
      {
        type: "table",
        headers: ["Buyer question", "Weak answer", "Strong answer"],
        rowHeaders: true,
        rows: [
          [
            "Can this supplier do the job?",
            "A generic global brochure",
            "Application-specific specs, drawings and results from similar conditions",
          ],
          ["How fast can I get it?", "\"Lead time on request\"", "A stated lead time, with what is stocked locally"],
          [
            "Who do I call if something goes wrong?",
            "An overseas email address",
            "A named local contact with a response-time commitment",
          ],
          [
            "Why are you more expensive?",
            "Silence, or a discount offer",
            "A total-cost view: uptime, quality and lifetime value",
          ],
          ["Can I trust you?", "\"We are a global leader\"", "Customer references, local presence and a clear plan"],
        ],
      },
      { type: "h2", text: "A Shortlist-Ready Checklist for Your Online Presence" },
      {
        type: "p",
        text: "Before you start outreach in India, check that a buyer who finds you can answer the questions above. At minimum:",
      },
      {
        type: "ul",
        items: [
          "An India-specific page or section that speaks to Indian applications and industries.",
          "Downloadable specification sheets and application stories, with no forced sign-up.",
          "A named India contact, a local phone number or WhatsApp number and a promised response time.",
          "Stated lead times, minimum order quantities and a clear pricing basis.",
          "An active LinkedIn company page that shows people, news and customer proof.",
          "A short service and spares section that explains who supports the product in India.",
        ],
      },
      { type: "h2", text: "An Illustrative Example" },
      {
        type: "p",
        text: "Imagine a European pump maker (an illustrative scenario, not a client). Two Indian buyers find it online. The first reaches a global website with no India information, a \"contact us\" form and no lead times. The second finds an India page with local application examples, stated lead times, a named contact in Pune and a service plan.",
      },
      {
        type: "p",
        text: "Both products may be equally good. Only one supplier gets the call. In a market where buyers research first and decide on trust, the supplier that is clear, reachable and local wins the shortlist.",
      },
      { type: "h2", text: "Where Foreign Suppliers Lose the Shortlist" },
      {
        type: "ul",
        items: [
          "**One global website for every market.** It tells Indian buyers nothing about how you will serve them.",
          "**Slow replies.** A two-day delay on a first enquiry signals slow support later.",
          "**No local support story.** Buyers fear being left alone after the sale.",
          "**Price without context.** Being higher than local alternatives is fine if you explain why. Silence is what loses the deal.",
          "**Relying on one contact.** As we explain in our guide to [mapping the buying committee](/blog/india-b2b-buying-committee-who-decides), several people shape the decision.",
        ],
      },
      { type: "h2", text: "A 30-Day Plan to Become Shortlist-Ready" },
      {
        type: "table",
        headers: ["Week", "What to do"],
        rowHeaders: true,
        rows: [
          ["Week 1", "Audit your website, profiles and sales material from an Indian buyer's point of view. List the gaps."],
          [
            "Week 2",
            "Build your India page, spec sheets and application stories. State lead times and commercial basis clearly.",
          ],
          [
            "Week 3",
            "Set up a local contact point: a local team, a representative or a partner you have checked. Our guide on [questions to ask before signing a distributor](/blog/five-questions-before-signing-india-distributor-agreement) helps with this.",
          ],
          [
            "Week 4",
            "Start focused outreach to 20 target accounts, using the role-specific messages from your buying-committee map.",
          ],
        ],
      },
      { type: "h2", text: "Why Local Execution Still Matters" },
      {
        type: "p",
        text: "Digital gets you noticed. Local gets you chosen. Buyers still want to meet the person who will answer when a line stops, and they still trust companies that show up. That is why strong online content works best when it is backed by people on the ground who follow up quickly.",
      },
      {
        type: "p",
        text: "Our [India market research](/services/market-research) helps you understand how your buyers search and decide. Our [India distributor and partner search](/services/distributor-development) finds and vets local partners, and our [India sales representation](/services/india-sales-representation) puts a team on the ground, with meetings, opportunities and pipeline reported back to you.",
      },
      {
        type: "callout",
        title: "Want to know if your company is shortlist-ready for India?",
        text: "Take the 5-minute India GTM Assessment. You get a readiness score for market fit, market readiness, channel readiness and sales readiness, plus a recommended next step.",
        links: [
          { label: "Take the India GTM Assessment", href: "/#assessment" },
          { label: "Book a Free India Market Call", href: "/contact" },
        ],
      },
    ],
    faq: [
      {
        question: "How do Indian industrial buyers find foreign suppliers?",
        answer:
          "Mostly through a mix of online research, referrals, existing suppliers and distributors, B2B marketplaces, LinkedIn and industry events. Buyers often look at a supplier's website and online profile before they take a call, so what they find there shapes whether you are shortlisted.",
      },
      {
        question: "Is price the main factor when Indian buyers choose a foreign supplier?",
        answer:
          "Price matters, but it is rarely the only factor. Lead time, local service and spares, proof from similar customers and a clear commercial basis often matter just as much. If your price is higher than local alternatives, explain the value, such as uptime, quality or total cost of ownership.",
      },
      {
        question: "Do I need a dedicated India page on my website?",
        answer:
          "It is not required, but it helps. An India page with specifications, applications, a named local contact and realistic lead times shows buyers that you are serious about the market and makes it easier to shortlist you.",
      },
      {
        question: "How quickly should I respond to enquiries from Indian buyers?",
        answer:
          "Aim to respond within the same business day in Indian time. Slow replies tell a buyer that support after the sale will also be slow.",
      },
      {
        question: "Can a foreign company build trust with Indian buyers remotely?",
        answer:
          "It is possible to start remotely, but trust grows faster with a local presence. A reachable local contact, plant visits and quick follow-up make a real difference, which is why many foreign companies work with a local team or partner.",
      },
    ],
    related: [
      { label: "Who really decides in an Indian B2B purchase?", href: "/blog/india-b2b-buying-committee-who-decides" },
      { label: "Region-by-region India distributor strategy", href: "/blog/region-by-region-india-distributor-strategy" },
      { label: "India GTM Strategy", href: "/services/india-gtm-strategy" },
      { label: "Book a free India market call", href: "/contact" },
    ],
  },
];

// Backlog — future post titles only. Do NOT render as live cards until fully written.
export const blogBacklog: { title: string; category: ArticleCategory }[] = [
  { title: "What Recent GST Changes Mean for Foreign Brands Selling Through Indian Distributors", category: "Regulation & Compliance" },
  { title: "BIS Certification Delays: What's Changed and How to Plan Around Them", category: "Regulation & Compliance" },
  { title: "Direct Sales vs. Distributor-Led: What Changed for Foreign FMCG Brands This Year", category: "Industry News" },
];
