// Custom layouts for individual sections of the B2B industry page.
// Tags and labels restate what the copy already names; paragraph text is always shown in full.
import {
  ArrowRight,
  BadgeIndianRupee,
  Building2,
  Compass,
  Cpu,
  Factory,
  Globe2,
  Handshake,
  HelpCircle,
  Landmark,
  Layers,
  MapPin,
  Package,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wrench,
  X,
} from "lucide-react";
import Link from "next/link";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";
import type { IndustryBlockItem } from "@/content/industries";

type Bg = "bg" | "alt";
type ProseProps = { heading: string; body: string[]; background?: Bg };
type BulletProps = { heading: string; intro?: string; items: IndustryBlockItem[]; background?: Bg };

function Shell({ eyebrow, heading, background = "bg", children }: { eyebrow: string; heading: string; background?: Bg; children: React.ReactNode }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">{eyebrow}</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>
        {children}
      </div>
    </section>
  );
}

/* 1. What This Means for Your India GTM (bullets) */
export function B2bGtmImplications({ heading, items, background }: BulletProps) {
  return (
    <Shell eyebrow="Your action list" heading={heading} background={background}>
      <ActionGrid items={items} />
    </Shell>
  );
}

export function ActionGrid({ items }: { items: IndustryBlockItem[] }) {
  return (
      <StaggerReveal className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"}`}>
        {items.map((item, i) => {
          // Bold the opening verb ("Map", "Build", …) so the list scans as actions.
          const [verb, ...rest] = item.title.split(" ");
          return (
            <StaggerItem key={item.title} index={i} className={i === items.length - 1 && items.length % 2 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <div className="group flex h-full flex-col rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <div className="mb-5 flex items-center justify-between">
                  <span className="tabular-nums gradient-text text-3xl font-bold leading-none">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowRight className="h-4 w-4 text-[var(--color-accent-solid)] transition-transform group-hover:translate-x-1" />
                </div>
                <p className="leading-relaxed text-[var(--color-body)]">
                  <span className="font-bold text-[var(--color-heading)]">{verb}</span> {rest.join(" ")}
                </p>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerReveal>
  );
}

/* A former section folded into another one: keeps its heading as an h3, then its text and any visual. */
export function MergedSub({ heading, body = [], placement = "lead", children }: { heading: string; body?: string[]; placement?: "lead" | "footer"; children?: React.ReactNode }) {
  return (
    <div className={placement === "footer" ? "mt-16 border-t border-black/5 pt-14" : "mb-14"}>
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <h3 className="mb-3 text-xl font-bold sm:text-2xl">{heading}</h3>
        {body.map((p) => (
          <p key={p} className="mb-2 leading-relaxed text-[var(--color-body)] last:mb-0">
            {withLinks(p)}
          </p>
        ))}
      </div>
      {children}
    </div>
  );
}

/* 2. How Global B2B Companies Can Compete in India */
const RIVALS = [
  { label: "Established Indian suppliers", Icon: Factory },
  { label: "Global companies already in India", Icon: Globe2 },
  { label: "Lower-cost alternatives", Icon: BadgeIndianRupee },
];
const WIN_ON = ["Specialized capability", "Technical performance", "Service quality", "Compliance credentials", "Reliability", "Technology"];

type CompeteProps = ProseProps & { rivals?: { label: string; Icon: typeof Search }[]; winOn?: string[]; avoid?: string };

export function B2bCompete({ heading, body, background, rivals: rivalList = RIVALS, winOn = WIN_ON, avoid = "Competing on price alone" }: CompeteProps) {
  const [rivals, strategy, ...extra] = body;
  return (
    <Shell eyebrow="Competition" heading={heading} background={background}>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="flex flex-col rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">You&apos;re up against</p>
          <h3 className="mb-6 text-xl font-bold">Three kinds of competitor</h3>
          <ul className="mb-6 flex flex-col gap-3">
            {rivalList.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-[var(--color-heading)]">{label}</span>
              </li>
            ))}
          </ul>
          <p className="mb-5 inline-flex items-center gap-2 self-start rounded-full border border-black/10 px-3 py-1 text-xs text-[var(--color-body)]">
            <X className="h-3 w-3" /> <span className="line-through">{avoid}</span>
          </p>
          {rivals && <p className="mt-auto text-sm leading-relaxed text-[var(--color-body)]">{withLinks(rivals)}</p>}
        </div>

        <div className="relative flex flex-col overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Win on</p>
          <h3 className="relative mb-6 text-xl font-bold !text-white">Differentiated value</h3>
          <ul className="relative mb-6 grid grid-cols-2 gap-2">
            {winOn.map((v, i) => (
              <li key={v} className={`flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-sm font-medium text-white/90 ${i === winOn.length - 1 && winOn.length % 2 ? "col-span-2" : ""}`}>
                <Sparkles className="h-4 w-4 shrink-0 text-[var(--color-accent-to)]" />
                {v}
              </li>
            ))}
          </ul>
          {strategy && <p className="relative mt-auto text-sm leading-relaxed text-white/65">{withLinks(strategy)}</p>}
        </div>
      </div>
      {extra.map((p) => (
        <p key={p} className="mx-auto mt-8 max-w-3xl leading-relaxed text-[var(--color-body)]">
          {withLinks(p)}
        </p>
      ))}
    </Shell>
  );
}

/* Region page: europe "Make the European Value Premium Easy to Understand" — rivals and value points named in that copy */
export function EuropeCompete(props: ProseProps) {
  return (
    <B2bCompete
      {...props}
      rivals={[
        { label: "Established global brands", Icon: Globe2 },
        { label: "Capable Indian manufacturers", Icon: Factory },
        { label: "Lower-cost Asian suppliers", Icon: BadgeIndianRupee },
      ]}
      winOn={["Measurable performance", "Lifecycle cost", "Reliability", "Compliance", "Service", "Productivity", "Reduced operational risk"]}
      avoid="Relying on reputation alone"
    />
  );
}

/* Region page: asia-pacific "Quality Alone Is Not Enough" — rivals and value points named in that copy */
export function AsiaPacificCompete(props: ProseProps) {
  return (
    <B2bCompete
      {...props}
      rivals={[
        { label: "Regional suppliers already established in India", Icon: Globe2 },
        { label: "Western companies competing on technology and brand", Icon: Cpu },
        { label: "Indian manufacturers competing on price and availability", Icon: Factory },
      ]}
      winOn={["Quality & reliability", "Competitive commercial terms", "Responsive sales execution", "Credible local support"]}
      avoid="Quality alone"
    />
  );
}

/* 3. The Key Question */
export function B2bKeyQuestion({ heading, body, background }: ProseProps) {
  const text = body.join(" ");
  // The copy contrasts two quoted questions; fall back to plain text if the quotes change.
  const [narrow, better] = Array.from(text.matchAll(/“([^”]+)”/g), (m) => m[1]);
  return (
    <section className={`px-6 py-20 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[var(--color-dark)] px-7 py-14 text-center text-white sm:px-14">
        <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
        <span className="relative mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white/70">
          <HelpCircle className="h-3.5 w-3.5 text-[var(--color-accent-to)]" />
          {heading}
        </span>
        {narrow && better ? (
          <div className="relative">
            <p className="mb-2 text-sm uppercase tracking-[0.14em] text-white/40">Don&apos;t ask only</p>
            <p className="mb-8 text-xl text-white/45 line-through decoration-[var(--color-accent-to)]/60 sm:text-2xl">“{narrow}”</p>
            <p className="mb-3 text-sm uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Ask</p>
            <p className="mx-auto max-w-3xl text-2xl font-bold leading-snug text-white sm:text-4xl">
              “<span className="gradient-text">{better}</span>”
            </p>
          </div>
        ) : (
          <p className="relative mx-auto max-w-3xl text-2xl font-bold leading-snug text-white">{withLinks(text)}</p>
        )}
      </div>
    </section>
  );
}

/* 4. Choose the Right India B2B Route to Market */
const FACTORS = [
  { label: "Deal size", Icon: TrendingUp },
  { label: "Product complexity", Icon: Layers },
  { label: "Customer type", Icon: Users },
  { label: "Geographic reach", Icon: MapPin },
  { label: "Procurement requirements", Icon: Landmark },
  { label: "Local support needed", Icon: Wrench },
];
const BALANCE = [
  { label: "Reach", Icon: Compass },
  { label: "Control", Icon: ShieldCheck },
  { label: "Cost", Icon: BadgeIndianRupee },
  { label: "Customer access", Icon: Handshake },
];

export function B2bRouteToMarket({ heading, body, background }: ProseProps) {
  const [factorsText, balanceText, ...extra] = body;
  return (
    <Shell eyebrow="Route to market" heading={heading} background={background}>
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,7fr)_auto_minmax(0,5fr)]">
        <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">What decides it</p>
          <h3 className="mb-6 text-xl font-bold">No single route fits every company</h3>
          <ul className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {FACTORS.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
              </li>
            ))}
          </ul>
          {factorsText && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(factorsText)}</p>}
        </div>

        <span className="gradient-rule mx-auto hidden h-11 w-11 items-center justify-center self-center rounded-full text-white shadow-lg lg:flex" aria-hidden>
          <ArrowRight className="h-5 w-5" />
        </span>

        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">What you&apos;re balancing</p>
          <h3 className="relative mb-6 flex items-center gap-2 text-xl font-bold !text-white">
            <Scale className="h-5 w-5 text-[var(--color-accent-to)]" /> The best fit, not the familiar one
          </h3>
          <ul className="relative mb-6 grid grid-cols-2 gap-2">
            {BALANCE.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-sm font-medium text-white/90">
                <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-to)]" />
                {label}
              </li>
            ))}
          </ul>
          {balanceText && <p className="relative text-sm leading-relaxed text-white/65">{withLinks(balanceText)}</p>}
        </div>
      </div>
      {extra.map((p) => (
        <p key={p} className="mx-auto mt-8 max-w-3xl leading-relaxed text-[var(--color-body)]">
          {withLinks(p)}
        </p>
      ))}
    </Shell>
  );
}

/* Five Priorities for Entering the Market (bullets) */
// Bold the lead clause (before "rather than" / ", not" / " so ") so each priority scans fast.
function splitPriority(text: string) {
  const m = text.match(/^(.*?)(\s(?:rather than|so)\s|,\s(?:not)\s|\snot\s)(.*)$/);
  return m ? { lead: m[1], rest: m[2] + m[3] } : { lead: text, rest: "" };
}

export function B2bPriorities({ heading, intro, items, background }: BulletProps) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-14">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-8 text-white lg:sticky lg:top-28 lg:self-start sm:p-10">
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <p className="relative mb-6 text-xs font-medium uppercase tracking-[0.14em] text-white/60">Start here</p>
          <p className="gradient-text relative mb-4 text-8xl font-bold leading-none">{items.length}</p>
          <MaskedHeading text={heading} as="h2" className="relative mb-4 text-2xl font-bold leading-tight !text-white sm:text-3xl" />
          <p className="relative text-sm leading-relaxed text-white/60">
            {intro ?? "Get these right and the rest of your India entry gets much easier."}
          </p>
        </div>

        <StaggerReveal className="flex flex-col">
          {items.map((item, i) => {
            const { lead, rest } = splitPriority(item.title);
            return (
              <StaggerItem key={item.title} index={i} className="border-b border-black/10 last:border-b-0">
                <div className="group flex items-start gap-6 py-7">
                  <span className="tabular-nums w-16 shrink-0 text-5xl font-bold leading-none text-black/10 transition-colors duration-300 group-hover:text-[var(--color-accent-solid)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-1 text-lg leading-relaxed text-[var(--color-body)]">
                    <span className="font-semibold text-[var(--color-heading)]">{lead}</span>
                    {rest}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}

/* How IndiGTM Helps (bullets) */
// Keyed by item title so each card links to its service page.
const SERVICES: Record<string, { href: string; Icon: typeof Search }> = {
  "Market Research": { href: "/services/market-research", Icon: Search },
  "India GTM Strategy": { href: "/services/india-gtm-strategy", Icon: Compass },
  "Distributor & Partner Search": { href: "/services/distributor-development", Icon: Handshake },
  "Customer Acquisition": { href: "/services/india-customer-acquisition", Icon: Target },
  "Sales Representation": { href: "/services/india-sales-representation", Icon: Users },
};

export function B2bHowWeHelp({ heading, intro, items, background, lead, footer }: BulletProps & { lead?: React.ReactNode; footer?: React.ReactNode }) {
  return (
    <Shell eyebrow="Our services" heading={heading} background={background}>
      {intro && <p className="mx-auto -mt-6 mb-12 max-w-3xl text-center leading-relaxed text-[var(--color-body)]">{withLinks(intro)}</p>}
      {lead}
      <div className="relative">
        <div className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-gradient-to-r from-transparent via-[var(--color-accent-solid)]/40 to-transparent lg:block" aria-hidden />
        <StaggerReveal className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5"}`}>
          {items.map((item, i) => {
            const svc = SERVICES[item.title];
            const Icon = svc?.Icon ?? Sparkles;
            const card = (
              <div className="group flex h-full flex-col items-center rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <span className="gradient-rule relative z-10 -mt-12 mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-[var(--color-alt)] text-white shadow-lg">
                  <Icon className="h-6 w-6" />
                </span>
                <p className="tabular-nums mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">0{i + 1}</p>
                <h3 className="mb-2 text-base font-bold leading-snug">{item.title}</h3>
                {item.description && <p className="mb-4 text-sm leading-relaxed text-[var(--color-body)]">{item.description}</p>}
                {svc && (
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent-solid)]">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                )}
              </div>
            );
            return (
              <StaggerItem key={item.title} index={i} className={`pt-7 ${i === items.length - 1 && items.length % 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                {svc ? (
                  <Link href={svc.href} className="block h-full">
                    {card}
                  </Link>
                ) : (
                  card
                )}
              </StaggerItem>
            );
          })}
        </StaggerReveal>
      </div>
      {footer}
    </Shell>
  );
}

/* Common Approaches (bullets) */
// Keyed by item title: icon, a mini "how the sale flows" diagram, and any platforms the copy names.
const APPROACHES: Record<string, { Icon: typeof Search; flow: string[][]; tags?: string[] }> = {
  "Direct enterprise sales": { Icon: Building2, flow: [["You", "Buyer"]] },
  "Channel partners or resellers": { Icon: Handshake, flow: [["You", "Partner", "Buyer"]] },
  "Digital B2B marketplaces": { Icon: Globe2, flow: [["You", "Platform", "Buyer"]], tags: ["IndiaMART", "TradeIndia", "GeM"] },
  "Hybrid models": { Icon: Layers, flow: [["You", "Key accounts"], ["You", "Partner", "Others"]] },
  // Region pages
  "Direct enterprise sales with local representation": { Icon: Building2, flow: [["You", "Buyer"]] },
  "Distributor or channel model": { Icon: Handshake, flow: [["You", "Distributor", "Buyer"]] },
  "Sales representation": { Icon: Users, flow: [["You", "Sales rep", "Buyer"]] },
  "Hybrid model": { Icon: Layers, flow: [["You", "Key accounts"], ["You", "Partner", "Others"]] },
  "Distributor or channel partner": { Icon: Handshake, flow: [["You", "Distributor", "Buyer"]] },
  "Direct sales": { Icon: Building2, flow: [["You", "Buyer"]] },
  "Local sales representation": { Icon: Users, flow: [["You", "Sales rep", "Buyer"]] },
  "Joint venture": { Icon: Landmark, flow: [["You + local partner", "JV", "Buyer"]] },
};

function Flow({ rows }: { rows: string[][] }) {
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      {rows.map((row, r) => (
        <div key={r} className="flex flex-wrap items-center gap-1">
          {row.map((node, i) => (
            <span key={i} className="flex items-center gap-1">
              <span
                className={`whitespace-nowrap rounded-md px-1.5 py-1 text-[0.68rem] font-semibold ${
                  i === 0 ? "gradient-rule text-white" : "border border-black/10 bg-[var(--color-card)] text-[var(--color-heading)]"
                }`}
              >
                {node}
              </span>
              {i < row.length - 1 && <ArrowRight className="h-3 w-3 text-[var(--color-accent-solid)]" />}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function B2bApproaches({ heading, intro, items, background, lead }: BulletProps & { lead?: React.ReactNode }) {
  return (
    <Shell eyebrow="Route options" heading={heading} background={background}>
      {intro && <p className="mx-auto -mt-6 mb-12 max-w-2xl text-center leading-relaxed text-[var(--color-body)]">{intro}</p>}
      {lead}
      <StaggerReveal className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
        {items.map((item, i) => {
          const cfg = APPROACHES[item.title];
          const Icon = cfg?.Icon ?? Compass;
          return (
            <StaggerItem key={item.title} index={i} className={i === items.length - 1 && items.length % 2 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <div className="group flex h-full flex-col rounded-2xl border border-black/5 bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="tabular-nums text-sm font-semibold text-black/20">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mb-2 text-lg font-bold leading-snug">{item.title}</h3>
                {item.description && <p className="mb-5 text-sm leading-relaxed text-[var(--color-body)]">{item.description}</p>}
                {cfg?.tags && (
                  <ul className="mb-5 flex flex-wrap gap-1.5">
                    {cfg.tags.map((t) => (
                      <li key={t} className="rounded-full bg-[var(--color-accent-solid)]/10 px-2.5 py-0.5 text-xs font-medium text-[var(--color-accent-solid)]">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {cfg && (
                  <div className="mt-auto rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                    <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-body)]">How the sale flows</p>
                    <Flow rows={cfg.flow} />
                  </div>
                )}
              </div>
            </StaggerItem>
          );
        })}
      </StaggerReveal>
    </Shell>
  );
}

/* Direct, Partner-Led, or Hybrid? (region pages) — same layout as B2bRouteToMarket, chips taken from that copy */
const MODEL_FACTORS = [
  { label: "Deal size", Icon: TrendingUp },
  { label: "Product complexity", Icon: Layers },
  { label: "Geography", Icon: MapPin },
  { label: "Customer type", Icon: Users },
  { label: "Local service needs", Icon: Wrench },
];
const MODELS = [
  { label: "Direct", Icon: Building2 },
  { label: "Partner-led", Icon: Handshake },
  { label: "Hybrid", Icon: Layers },
];

type Chip = { label: string; Icon: typeof Search };
type ModelChoiceProps = ProseProps & {
  factorsLabel?: string;
  factorsTitle?: string;
  factors?: Chip[];
  optionsLabel?: string;
  optionsTitle?: string;
  options?: Chip[];
};

export function B2bModelChoice({ heading, background, ...props }: ModelChoiceProps) {
  return (
    <Shell eyebrow="Entry model" heading={heading} background={background}>
      <ModelChoiceBody {...props} />
    </Shell>
  );
}

export function ModelChoiceBody({
  body,
  factorsLabel = "What decides it",
  factorsTitle = "The model follows the business",
  factors = MODEL_FACTORS,
  optionsLabel = "Your options",
  optionsTitle = "No default channel",
  options = MODELS,
}: Omit<ModelChoiceProps, "heading" | "background">) {
  const [factorsText, modelText, ...extra] = body;
  return (
    <>
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,7fr)_auto_minmax(0,5fr)]">
        <div className="rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">{factorsLabel}</p>
          <h3 className="mb-6 text-xl font-bold">{factorsTitle}</h3>
          <ul className={`mb-6 grid grid-cols-2 gap-3 ${factors.length === 4 ? "" : "sm:grid-cols-3"}`}>
            {factors.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-3">
                <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                <span className="text-sm font-medium leading-tight text-[var(--color-heading)]">{label}</span>
              </li>
            ))}
          </ul>
          {factorsText && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(factorsText)}</p>}
        </div>

        <span className="gradient-rule mx-auto hidden h-11 w-11 items-center justify-center self-center rounded-full text-white shadow-lg lg:flex" aria-hidden>
          <ArrowRight className="h-5 w-5" />
        </span>

        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">{optionsLabel}</p>
          <h3 className="relative mb-6 flex items-center gap-2 text-xl font-bold !text-white">
            <Scale className="h-5 w-5 text-[var(--color-accent-to)]" /> {optionsTitle}
          </h3>
          <ul className={`relative mb-6 grid gap-2 ${options.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
            {options.map(({ label, Icon }) => (
              <li key={label} className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-center text-sm font-medium text-white/90">
                <Icon className="h-5 w-5 text-[var(--color-accent-to)]" />
                {label}
              </li>
            ))}
          </ul>
          {modelText && <p className="relative text-sm leading-relaxed text-white/65">{withLinks(modelText)}</p>}
        </div>
      </div>
      {extra.map((p) => (
        <p key={p} className="mx-auto mt-8 max-w-3xl leading-relaxed text-[var(--color-body)]">
          {withLinks(p)}
        </p>
      ))}
    </>
  );
}

/* Region page: asia-pacific "Choose a Partner Model". One paragraph: sentence 1 = common models, the rest = the caveat. */
export function AsiaPacificModelChoice({ body, ...props }: ModelChoiceProps) {
  const [common, ...caveat] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);
  return (
    <B2bModelChoice
      {...props}
      body={[common, caveat.join(" ")]}
      factorsLabel="Common in the region"
      factorsTitle="Partner-led models"
      factors={[
        { label: "Distributors", Icon: Package },
        { label: "Channel partners", Icon: Handshake },
        { label: "Joint ventures", Icon: Landmark },
        { label: "Local representation", Icon: Users },
      ]}
      optionsLabel="Most useful where these matter"
      optionsTitle="Not automatic"
      options={[
        { label: "Technical support", Icon: Wrench },
        { label: "Customer relationships", Icon: Building2 },
      ]}
    />
  );
}

/* Region page: middle-east "Choose the Structure That Fits the Opportunity" */
export function MiddleEastModelChoice(props: ModelChoiceProps) {
  return (
    <B2bModelChoice
      {...props}
      factorsLabel="Large infrastructure & energy"
      factorsTitle="Project structures"
      factors={[
        { label: "Joint ventures", Icon: Landmark },
        { label: "Consortiums", Icon: Users },
        { label: "Strategic partnerships", Icon: Handshake },
        { label: "Other project structures", Icon: Layers },
      ]}
      optionsLabel="A distributor is only one route"
      optionsTitle="Where it may not fit"
      options={[
        { label: "Investment-led", Icon: BadgeIndianRupee },
        { label: "Technology partnerships", Icon: Cpu },
      ]}
    />
  );
}

/* From India B2B Market Understanding to Customer Acquisition */
// The three stages are named in the copy ("from market understanding to market access and sales execution").
const PATH = [
  { label: "Market understanding", Icon: Search },
  { label: "Market access", Icon: Handshake },
  { label: "Sales execution", Icon: TrendingUp },
];

export function B2bConnectedPath({ heading, body, background }: ProseProps) {
  const [intro, ...rest] = body;
  return (
    <section className={`px-6 py-20 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[var(--color-dark)] px-7 py-14 text-white sm:px-12">
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
        <div className="absolute inset-0 blueprint-grid opacity-50" aria-hidden />

        <div className="relative mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-white/60">One connected path</p>
          <MaskedHeading text={heading} as="h2" className="mb-4 text-2xl font-bold !text-white sm:text-3xl" />
          {intro && <p className="leading-relaxed text-white/65">{withLinks(intro)}</p>}
        </div>

        <div className="relative">
          <div className="absolute left-[16.66%] right-[16.66%] top-8 hidden h-0.5 rounded-full sm:block" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <StaggerReveal className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {PATH.map(({ label, Icon }, i) => (
              <StaggerItem key={label} index={i}>
                <div className="flex flex-col items-center text-center">
                  <span
                    className={`relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-[var(--color-dark)] ${
                      i === PATH.length - 1 ? "gradient-rule text-white shadow-[0_12px_30px_-8px_rgba(205,62,45,0.7)]" : "bg-[#262626] text-[var(--color-accent-to)]"
                    }`}
                  >
                    <Icon className="h-7 w-7" />
                  </span>
                  <p className="tabular-nums mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-white/40">0{i + 1}</p>
                  <p className="text-lg font-bold text-white">{label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>

        {rest.map((p) => (
          <p key={p} className="relative mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-white/55">
            {withLinks(p)}
          </p>
        ))}
      </div>
    </section>
  );
}

/* 5. For Global B2B Companies That Want to Build Business in India */
const SITUATIONS = [
  { label: "Evaluating India", sub: "Deciding whether and where to start", Icon: Search },
  { label: "Improving an existing India sales motion", sub: "Already selling, but not getting traction", Icon: Target },
];
const ENVIRONMENTS = [
  { label: "Enterprise", Icon: Building2 },
  { label: "Mid-market", Icon: Package },
  { label: "Industrial", Icon: Factory },
  { label: "Technology", Icon: Cpu },
  { label: "Infrastructure", Icon: Landmark },
  { label: "Professional services", Icon: Users },
];

export function B2bAudience({ heading, body, background }: ProseProps) {
  return (
    <Shell eyebrow="Who this is for" heading={heading} background={background}>
      {body.map((p) => (
        <p key={p} className="mx-auto -mt-6 mb-12 max-w-3xl text-center leading-relaxed text-[var(--color-body)]">
          {withLinks(p)}
        </p>
      ))}
      <div className="mb-8 grid gap-5 md:grid-cols-2">
        {SITUATIONS.map(({ label, sub, Icon }) => (
          <div key={label} className="group flex items-center gap-5 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
            <span className="gradient-rule flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-md">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="mb-1 text-lg font-bold">{label}</h3>
              <p className="text-sm text-[var(--color-body)]">{sub}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">Selling into</p>
      <ul className="flex flex-wrap justify-center gap-3">
        {ENVIRONMENTS.map(({ label, Icon }) => (
          <li key={label} className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-[var(--color-card)] px-4 py-2 text-sm font-medium text-[var(--color-heading)] shadow-sm">
            <Icon className="h-4 w-4 text-[var(--color-accent-solid)]" />
            {label}
          </li>
        ))}
      </ul>
    </Shell>
  );
}
