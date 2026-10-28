import { ArrowRight, Factory, Lightbulb, ShoppingCart, Store, Wrench } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";

// Tags and labels restate what the copy already names.
const CHANNELS = [
  { title: "General trade", Icon: Store, tags: ["Wholesalers", "Stockists", "Dealers", "Small retailers"] },
  { title: "Modern trade", Icon: ShoppingCart, tags: ["Organised chains", "Large-format buyers", "E-commerce"] },
];
const SCENARIOS = [
  { label: "Consumables & spare parts", fit: "Dense dealer coverage", Icon: Wrench },
  { label: "High-value systems", fit: "Technical key-account partner", Icon: Factory },
];

export function ChannelMix({ heading, body, background = "alt" }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: relies on the copy's sentence order (P1: GT, MT, B2B note; P2: lead-in, 2 examples, closer); recheck if rewritten.
  const split = (p = "") => p.split(/(?<=\.)\s+(?=[A-Z“"])/);
  const [gt, mt, ...b2b] = split(body[0]);
  const [leadIn, ex1, ex2, ...closer] = split(body[1]);
  const channelText = [gt, mt];
  const scenarioText = [ex1, ex2];

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">Channel structure</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        {/* Part 1: the two channel types */}
        <div className="relative mb-6">
          <span className="absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/5 bg-[var(--color-card)] text-[0.65rem] font-bold uppercase tracking-wider text-[var(--color-body)] shadow-lg md:flex">
            vs
          </span>
          <StaggerReveal className="grid gap-6 md:grid-cols-2 md:gap-10">
            {CHANNELS.map(({ title, Icon, tags }, i) => (
              <StaggerItem key={title} index={i}>
                <div className="group h-full rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(205,62,45,0.4)] sm:p-8">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="gradient-rule flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="text-xl font-bold">{title}</h3>
                  </div>
                  <ul className="mb-5 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-black/5 bg-[var(--color-bg)] px-3 py-1 text-xs font-medium text-[var(--color-heading)]">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {channelText[i] && <p className="text-sm leading-relaxed text-[var(--color-body)]">{channelText[i]}</p>}
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>

        {b2b.length > 0 && (
          <div className="mb-16 flex items-start gap-4 rounded-2xl border border-[var(--color-accent-solid)]/15 bg-[var(--color-card)] p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-solid)]/10 text-[var(--color-accent-solid)]">
              <Lightbulb className="h-5 w-5" />
            </span>
            <p className="leading-relaxed text-[var(--color-heading)]">
              <span className="font-semibold">The B2B question: </span>
              {b2b.join(" ")}
            </p>
          </div>
        )}

        {/* Part 2: which mix fits */}
        <div className="overflow-hidden rounded-3xl bg-[var(--color-dark)] p-7 text-white sm:p-10">
          <div className="mb-8 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">Which mix fits you?</p>
            {leadIn && <p className="text-xl font-semibold leading-snug text-white">{leadIn}</p>}
          </div>

          <div className="mb-8 grid gap-4 md:grid-cols-2">
            {SCENARIOS.map(({ label, fit, Icon }, i) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-6">
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[var(--color-accent-to)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-semibold text-white">{label}</span>
                  <ArrowRight className="h-4 w-4 text-white/40" />
                  <span className="gradient-rule rounded-full px-3 py-1 text-xs font-semibold text-white">{fit}</span>
                </div>
                {scenarioText[i] && <p className="text-sm leading-relaxed text-white/60">{scenarioText[i]}</p>}
              </div>
            ))}
          </div>

          {closer.length > 0 && (
            <p className="border-t border-white/10 pt-6 font-medium text-white/85">{closer.join(" ")}</p>
          )}
        </div>
      </div>
    </section>
  );
}
