import { BadgeIndianRupee, Building2, KeyRound, Layers, Ship, Truck, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the three routes and decision factors named in the copy.
const ROUTES = [
  { title: "Direct enterprise sales", when: "Large capital equipment", Icon: Building2 },
  { title: "Technical distributors", when: "Mid-market components and machinery", Icon: Truck },
  { title: "Licensing or local assembly", when: "Where import economics don't work", Icon: KeyRound },
];
const FACTORS = [
  { label: "Product complexity", Icon: Layers },
  { label: "Deal size", Icon: TrendingUp },
  { label: "Duties", Icon: Ship },
  { label: "Price sensitivity", Icon: BadgeIndianRupee },
];

export function ManufacturingRoutes({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // Reword the "The source identifies" drafting lead-in if present.
  const text = body.map((p) => p.replace(/^The source identifies\s+/i, "The main routes are "));

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Route to market</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <StaggerReveal className="mb-6 grid gap-6 md:grid-cols-3">
          {ROUTES.map(({ title, when, Icon }, i) => (
            <StaggerItem key={title} index={i}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <span className="gradient-rule absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" aria-hidden />
                <div className="mb-6 flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span className="tabular-nums text-sm font-semibold text-black/20">Route {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mb-3 text-xl font-bold">{title}</h3>
                <p className="mt-auto inline-flex self-start rounded-full bg-[var(--color-accent-solid)]/10 px-3 py-1 text-sm font-medium text-[var(--color-accent-solid)]">
                  Best for: {when}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>

        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">What should guide the decision</p>
              <p className="text-lg font-semibold text-white">Four factors point to the right route.</p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FACTORS.map(({ label, Icon }) => (
                <li key={label} className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-4 text-center">
                  <span className="gradient-rule flex h-9 w-9 items-center justify-center rounded-lg text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-semibold leading-tight text-white">{label}</span>
                </li>
              ))}
            </ul>
          </div>
          {text.map((p) => (
            <p key={p} className="relative mt-6 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/55">
              {withLinks(p)}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
