import { Gavel, Handshake, KeyRound, MapPin, Ruler, ShieldCheck } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the three approaches and decision factors named in the copy.
const ROUTES = [
  { title: "Partnership or joint venture", when: "With a local engineering or EPC firm", Icon: Handshake },
  { title: "Direct bidding", when: "For larger projects", Icon: Gavel },
  { title: "Technical licensing", when: "For specialized intellectual property", Icon: KeyRound },
];
const FACTORS = [
  { label: "Project scale", Icon: Ruler },
  { label: "Regulatory requirements", Icon: ShieldCheck },
  { label: "Local execution capability needed", Icon: MapPin },
];

export function EngineeringRoutes({ heading, body, background = "bg" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // Drop the "The source identifies" drafting lead-in if present.
  const text = body.map((p) => p.replace(/^The source identifies\s+/i, "The ").replace(/^The three main/, "There are three main"));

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
                <h3 className="mb-2 text-xl font-bold">{title}</h3>
                <p className="text-[var(--color-body)]">{when}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>

        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <div className="relative grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">The right model depends on</p>
              <p className="text-lg font-semibold text-white">Three factors decide which route fits.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3">
              {FACTORS.map(({ label, Icon }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4">
                  <span className="gradient-rule flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white">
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
