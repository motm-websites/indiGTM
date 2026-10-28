import { BadgeIndianRupee, ClipboardList, Handshake, Target, Wallet, Wrench } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

// Labels restate the roles and factors already named in the copy.
const PERSONAS = [
  { role: "Economic buyer", Icon: Wallet },
  { role: "Technical evaluator", Icon: Wrench },
  { role: "Procurement team", Icon: ClipboardList },
  { role: "Local agent / influencer", Icon: Handshake },
];
const PANELS = [
  {
    title: "Positioning",
    Icon: Target,
    tags: ["Price vs domestic products", "After-sales support", "Local compliance", "Long-term India commitment"],
  },
  {
    title: "Pricing",
    Icon: BadgeIndianRupee,
    tags: ["Total cost of ownership", "Financing terms", "Competitive alternatives", "Distributor margins"],
  },
];

export function BuyerPositioning({ heading, body, background = "alt" }: { heading: string; body: string; background?: "bg" | "alt" }) {
  // shortcut: sentences 1–2 describe personas, 3 positioning, 4 pricing; recheck if the copy is rewritten.
  const sentences = body.split(/(?<=\.)\s+(?=[A-Z])/);
  const personaText = sentences.slice(0, 2).join(" ");
  const panelText = [sentences[2], sentences.slice(3).join(" ")];

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Who buys &amp; why</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Buying committee */}
          <div className="relative flex flex-col justify-center overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-9">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ backgroundImage: "var(--gradient-accent)" }}
              aria-hidden
            />
            <p className="relative mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">
              Buyer personas
            </p>
            <h3 className="relative mb-6 text-xl font-bold !text-white">The Indian buying committee</h3>

            <StaggerReveal className="relative mb-7 grid grid-cols-2 gap-3">
              {PERSONAS.map(({ role, Icon }, i) => (
                <StaggerItem key={role} index={i}>
                  <div className="flex h-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3.5 transition-colors hover:bg-white/[0.09]">
                    <span className="gradient-rule flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium leading-tight text-white">{role}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerReveal>

            <p className="relative text-sm leading-relaxed text-white/65">{personaText}</p>
          </div>

          {/* Positioning + pricing */}
          <div className="flex flex-col gap-6">
            {PANELS.map(({ title, Icon, tags }, i) => (
              <div
                key={title}
                className="group flex-1 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)] sm:p-8"
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-bg)] text-[var(--color-accent-solid)] transition-colors duration-300 group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-bold">{title}</h3>
                </div>
                <ul className="mb-4 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-black/5 bg-[var(--color-bg)] px-3 py-1 text-xs font-medium text-[var(--color-heading)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                {panelText[i] && <p className="text-sm leading-relaxed text-[var(--color-body)]">{panelText[i]}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
