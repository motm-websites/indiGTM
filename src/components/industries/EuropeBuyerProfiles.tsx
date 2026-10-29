import { Bot, Cog, Landmark, Layers, Award, Briefcase, Factory, FileText, Gauge, Headphones, HeartHandshake, Lightbulb, ShieldCheck, SlidersHorizontal, Zap } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { withLinks } from "@/lib/inlineLinks";

// Labels restate what the copy already names.
type Profile = { label?: string; buyer: string; Icon: typeof Award; weigh: { label: string; Icon: typeof Award }[] };
const PROFILES: Profile[] = [
  {
    buyer: "Industrial & manufacturing buyers",
    Icon: Factory,
    weigh: [
      { label: "Technical documentation", Icon: FileText },
      { label: "Certification", Icon: Award },
      { label: "Product performance", Icon: Gauge },
      { label: "Reliability", Icon: ShieldCheck },
      { label: "After-sales support", Icon: Headphones },
    ],
  },
  {
    buyer: "Professional-services buyers",
    Icon: Briefcase,
    weigh: [
      { label: "Relationships", Icon: HeartHandshake },
      { label: "Expertise", Icon: Lightbulb },
      { label: "Responsiveness", Icon: Zap },
      { label: "Commercial flexibility", Icon: SlidersHorizontal },
    ],
  },
];

type Props = { heading: string; body: string[]; background?: "bg" | "alt"; profiles?: Profile[] };

export function EuropeBuyerProfiles({ heading, body, background = "bg", profiles = PROFILES }: Props) {
  // shortcut: sentence 1 = industrial buyers, sentence 2 = services buyers; recheck if the copy is rewritten.
  const sentences = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);

  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="eyebrow mb-4">The buying process</p>
          <MaskedHeading text={heading} as="h2" className="text-2xl font-bold sm:text-3xl" />
        </div>

        <StaggerReveal className="grid gap-6 lg:grid-cols-2">
          {profiles.map(({ label, buyer, Icon, weigh }, i) => (
            <StaggerItem key={buyer} index={i}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-7 sm:p-9 ${
                  i === 1 ? "bg-[var(--color-dark)] text-white" : "border border-black/5 bg-[var(--color-card)] shadow-sm"
                }`}
              >
                {i === 1 && <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-30 blur-3xl" style={{ backgroundImage: "var(--gradient-accent)" }} aria-hidden />}
                <div className="relative mb-6 flex items-center gap-4">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${i === 1 ? "bg-white/10 text-[var(--color-accent-to)]" : "gradient-rule text-white shadow-lg"}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${i === 1 ? "text-[var(--color-accent-to)]" : "text-[var(--color-accent-solid)]"}`}>{label ?? "What they weigh"}</p>
                    <h3 className={`text-xl font-bold ${i === 1 ? "!text-white" : ""}`}>{buyer}</h3>
                  </div>
                </div>
                <ul className="relative mb-6 grid grid-cols-2 gap-2">
                  {weigh.map(({ label: chip, Icon: ItemIcon }, k) => (
                    <li
                      key={chip}
                      className={`flex items-center gap-2.5 rounded-xl p-3 text-sm font-medium ${
                        i === 1 ? "border border-white/10 bg-white/[0.05] text-white/90" : "border border-black/5 bg-[var(--color-alt)] text-[var(--color-heading)]"
                      } ${k === weigh.length - 1 && weigh.length % 2 ? "col-span-2" : ""}`}
                    >
                      <ItemIcon className={`h-4 w-4 shrink-0 ${i === 1 ? "text-[var(--color-accent-to)]" : "text-[var(--color-accent-solid)]"}`} />
                      {chip}
                    </li>
                  ))}
                </ul>
                {sentences[i] && <p className={`relative mt-auto text-sm leading-relaxed ${i === 1 ? "text-white/65" : "text-[var(--color-body)]"}`}>{withLinks(sentences[i])}</p>}
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>

        {sentences.slice(profiles.length).map((p) => (
          <p key={p} className="mx-auto mt-8 max-w-3xl leading-relaxed text-[var(--color-body)]">
            {withLinks(p)}
          </p>
        ))}
      </div>
    </section>
  );
}

/* Region page: asia-pacific "What Indian Buyers Expect" — sentence 1 = relationships, sentence 2 = technical support */
export function AsiaPacificBuyerExpectations(props: Props) {
  return (
    <EuropeBuyerProfiles
      {...props}
      profiles={[
        {
          label: "Especially for Japanese & Korean suppliers",
          buyer: "Relationships, backed by responsiveness",
          Icon: HeartHandshake,
          weigh: [
            { label: "Relationship-building", Icon: HeartHandshake },
            { label: "Commercial responsiveness", Icon: Zap },
          ],
        },
        {
          label: "For technically complex purchases",
          buyer: "Strong technical & after-sales support",
          Icon: Headphones,
          weigh: [
            { label: "Machinery", Icon: Cog },
            { label: "Automation", Icon: Bot },
            { label: "Infrastructure equipment", Icon: Landmark },
            { label: "Other complex products", Icon: Layers },
          ],
        },
      ]}
    />
  );
}
