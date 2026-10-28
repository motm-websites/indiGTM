import { Clock, ClipboardList, Cog, HardHat, Headphones, PackageCheck, Wrench, Check } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Restates the buyer groups named in the copy.
const BUYERS = [
  { label: "Plant & maintenance managers", Icon: Wrench },
  { label: "Procurement & purchasing teams", Icon: ClipboardList },
  { label: "Technical & engineering staff", Icon: Cog },
  { label: "EPC contractors & OEMs", Icon: HardHat },
];
// Icons for the "Label: question" bullets, matched by label.
const FACTOR_ICONS: Record<string, typeof Check> = { Availability: PackageCheck, "Lead time": Clock, Support: Headphones };

export function IndustrialBuyers({
  heading,
  body,
  bullets = [],
  background = "bg",
}: {
  heading: string;
  body: string[];
  bullets?: string[];
  background?: "bg" | "alt";
}) {
  // shortcut: sentence 1 = who buys, the rest = lead-in to the deciding factors; recheck if the copy is rewritten.
  const [whoBuys, ...leadIn] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);
  const factors = bullets.map((b) => {
    const cut = b.indexOf(": ");
    return cut === -1 ? { label: b, question: "" } : { label: b.slice(0, cut), question: b.slice(cut + 2) };
  });

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">The buyers</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        {/* Who buys */}
        <div className="mb-6 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-9">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-solid)]">Who buys</p>
          <h3 className="mb-6 text-xl font-bold">Four groups, each with a different lens</h3>
          <StaggerReveal className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {BUYERS.map(({ label, Icon }, i) => (
              <StaggerItem key={label} index={i}>
                <div className="group flex h-full items-center gap-3 rounded-xl border border-black/5 bg-[var(--color-alt)] p-4 transition-colors hover:border-[var(--color-accent-solid)]/30">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-sm transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-semibold leading-tight text-[var(--color-heading)]">{label}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
          {whoBuys && <p className="text-sm leading-relaxed text-[var(--color-body)]">{withLinks(whoBuys)}</p>}
        </div>

        {/* What decides the order */}
        {factors.length > 0 && (
          <div className="relative overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
            <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />
            <div className="relative mx-auto mb-8 max-w-2xl text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">When downtime is expensive</p>
              <p className="text-xl font-bold leading-snug text-white sm:text-2xl">Three things often decide the order</p>
              {leadIn.length > 0 && <p className="mt-3 text-sm leading-relaxed text-white/55">{withLinks(leadIn.join(" "))}</p>}
            </div>
            <StaggerReveal className="relative grid gap-4 md:grid-cols-3">
              {factors.map(({ label, question }, i) => {
                const Icon = FACTOR_ICONS[label] ?? Check;
                return (
                  <StaggerItem key={label} index={i}>
                    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition-colors hover:border-white/25 hover:bg-white/[0.08]">
                      <div className="mb-5 flex items-center justify-between">
                        <span className="gradient-rule flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg">
                          <Icon className="h-6 w-6" />
                        </span>
                        <span className="tabular-nums text-sm font-semibold text-white/25">{String(i + 1).padStart(2, "0")}</span>
                      </div>
                      <h3 className="mb-2 text-lg font-bold !text-white">{label}</h3>
                      {question && <p className="text-white/70">“{question.charAt(0).toUpperCase() + question.slice(1)}”</p>}
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerReveal>
          </div>
        )}
      </div>
    </section>
  );
}
