import { AlertTriangle, BadgeCheck, Check, Handshake, Headphones, Network, PackageOpen, Search, Ship, Warehouse, Wrench } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the requirement types and timing named in the copy.
const REQUIREMENTS = [
  { label: "Certification", Icon: BadgeCheck },
  { label: "Import", Icon: Ship },
  { label: "Service", Icon: Wrench },
  { label: "Stocking", Icon: Warehouse },
  { label: "Support", Icon: Headphones },
];
const TIMELINE = [
  { label: "Market research", note: "We check requirements here", Icon: Search, state: "check" as const },
  { label: "Choose entry model", note: "Informed by what we found", Icon: Network, state: "neutral" as const },
  { label: "Appoint partner", note: "Too late to find a blocker", Icon: Handshake, state: "late" as const },
];

export function IndustrialRegulations({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="eyebrow mb-4">Compliance check</p>
          <MaskedHeading text={heading} as="h2" className="mb-5 text-2xl font-bold sm:text-3xl" />
          {body.map((p) => (
            <p key={p} className="leading-relaxed text-[var(--color-body)]">
              {withLinks(p)}
            </p>
          ))}
        </div>

        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-body)]">Requirements vary by product</p>
        <StaggerReveal className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {REQUIREMENTS.map(({ label, Icon }, i) => (
            <StaggerItem key={label} index={i} className={i === REQUIREMENTS.length - 1 ? "col-span-2 sm:col-span-1" : ""}>
              <div className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-black/5 bg-[var(--color-card)] p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-[var(--color-heading)]">{label}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>

        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
          <p className="relative mb-8 text-center text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">When we check</p>
          <div className="relative">
            <div className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-white/15 sm:block" aria-hidden />
            <ol className="grid gap-8 sm:grid-cols-3">
              {TIMELINE.map(({ label, note, Icon, state }) => (
                <li key={label} className="flex flex-col items-center text-center">
                  <span
                    className={`relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-[var(--color-dark)] ${
                      state === "check"
                        ? "gradient-rule text-white shadow-[0_12px_30px_-8px_rgba(205,62,45,0.7)]"
                        : state === "late"
                          ? "bg-[#262626] text-white/40"
                          : "bg-[#262626] text-white/80"
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className={`mb-2 font-bold ${state === "late" ? "text-white/50" : "text-white"}`}>{label}</p>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      state === "check"
                        ? "bg-[var(--color-accent-solid)]/20 text-[var(--color-accent-to)]"
                        : state === "late"
                          ? "border border-white/15 text-white/45"
                          : "text-white/50"
                    }`}
                  >
                    {state === "check" && <Check className="h-3 w-3" strokeWidth={3} />}
                    {state === "late" && <AlertTriangle className="h-3 w-3" />}
                    {note}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <PackageOpen className="pointer-events-none absolute -bottom-8 -right-8 h-40 w-40 text-white/[0.03]" aria-hidden />
        </div>
      </div>
    </section>
  );
}
