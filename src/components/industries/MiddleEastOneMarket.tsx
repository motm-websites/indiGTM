import { AlertTriangle, BadgeIndianRupee, Cpu, FileSignature, Handshake, Landmark, Route, Ship, TrendingUp, X } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
const ROUTES = [
  { label: "Gulf capital", Icon: Landmark },
  { label: "Gulf trade", Icon: Ship },
  { label: "Israeli technology", Icon: Cpu },
];
const RISKS = [
  { label: "Partner strategy", Icon: Handshake },
  { label: "Deal structure", Icon: FileSignature },
  { label: "Sales process", Icon: TrendingUp },
  { label: "Investment assumptions", Icon: BadgeIndianRupee },
];

export function MiddleEastOneMarket({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: sentence 1 = the three routes, the rest = what goes wrong; recheck if the copy is rewritten.
  const [routes, ...risk] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="eyebrow mb-4">Common mistake</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <p className="mb-4 flex items-center justify-center gap-2 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">
          <Route className="h-4 w-4 text-[var(--color-accent-solid)]" /> Three different routes into India
        </p>
        <StaggerReveal className="mb-6 grid gap-5 sm:grid-cols-3">
          {ROUTES.map(({ label, Icon }, i) => (
            <StaggerItem key={label} index={i}>
              <div className="group flex h-full flex-col items-center gap-4 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <span className="gradient-rule flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg">
                  <Icon className="h-7 w-7" />
                </span>
                <span className="tabular-nums text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Route {String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-lg font-bold">{label}</h3>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
        {routes && <p className="mx-auto mb-10 max-w-3xl text-center text-sm leading-relaxed text-[var(--color-body)]">{withLinks(routes)}</p>}

        {risk.length > 0 && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
              <div>
                <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-xs text-white/50">
                  <X className="h-3 w-3" /> <span className="line-through">One generic market-entry model</span>
                </p>
                <p className="leading-relaxed text-white/75">{withLinks(risk.join(" "))}</p>
              </div>
              <div>
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">
                  <AlertTriangle className="h-4 w-4" /> Risks getting wrong
                </p>
                <ul className="grid grid-cols-2 gap-2">
                  {RISKS.map(({ label, Icon }) => (
                    <li key={label} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] p-3 text-sm font-medium text-white/90">
                      <Icon className="h-4 w-4 shrink-0 text-[var(--color-accent-to)]" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
