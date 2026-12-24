import type { ReactNode } from "react";
import { ArrowRight, Check, Handshake, UserPlus } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";

const CONSTRAINTS = ["Capital available", "Category complexity", "Margin sensitivity", "Control over your brand"];
const MODELS = ["Distributor", "Direct", "Hybrid", "Marketplace-first"];
const AUDIENCE = ["Your board", "An investor", "A new country manager"];
const PATH = [
  { model: "Marketplace-first", purpose: "Validate demand" },
  { model: "Distributor-led", purpose: "Cover the regions" },
  { model: "Hybrid", purpose: "Go direct on key accounts" },
];
const COMMITMENTS = [
  {
    title: "Direct sales",
    text: "Local hiring and management overhead that most foreign teams underestimate.",
    Icon: UserPlus,
  },
  {
    title: "Distributor",
    text: "A sourcing and performance-management process that most foreign teams haven't built yet.",
    Icon: Handshake,
  },
];

const pill = "rounded-full border border-black/10 bg-[var(--color-card)] px-4 py-2 text-sm font-medium text-[var(--color-heading)]";

const STEPS: { title: string; text: string; visual: ReactNode }[] = [
  {
    title: "Set out your constraints",
    text: "A working session on your actual numbers: what you will invest before revenue, how sensitive your category is to service and pricing, and how much of the customer relationship you need to own.",
    visual: (
      <ul className="flex flex-wrap gap-2.5">
        {CONSTRAINTS.map((c) => (
          <li key={c} className={pill}>{c}</li>
        ))}
      </ul>
    ),
  },
  {
    title: "Score all four models",
    text: "Each model is scored against those constraints. We don't default to distributor-led because it is the most common starting point.",
    visual: (
      <ul className="grid grid-cols-2 gap-2.5">
        {MODELS.map((m) => (
          <li key={m} className="rounded-xl border border-black/10 bg-[var(--color-card)] px-4 py-3 text-sm font-semibold text-[var(--color-heading)]">
            {m}
          </li>
        ))}
      </ul>
    ),
  },
  {
    title: "Recommend one, with the reasoning",
    text: "You get the recommended model, plus which of the other three we ruled out and why. A choice nobody can explain gets reopened at the worst time, usually just as the market starts to respond.",
    visual: (
      <div>
        <p className="mb-3 text-sm text-[var(--color-body)]">Reasoning built to hold up in front of</p>
        <ul className="flex flex-col gap-2.5">
          {AUDIENCE.map((a) => (
            <li key={a} className="flex items-center gap-2.5 font-medium text-[var(--color-heading)]">
              <Check className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" strokeWidth={3} />
              {a}
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Map the path to the next model",
    text: "Many brands pick a starting model and a deliberate route to the next one. Naming that route up front saves you from reopening the whole decision at each stage.",
    visual: (
      <div>
        <p className="mb-3 text-sm text-[var(--color-body)]">A common path</p>
        <ol className="flex flex-col gap-2.5">
          {PATH.map(({ model, purpose }, i) => (
            <li
              key={model}
              className={`flex flex-wrap items-center gap-x-2.5 rounded-xl border border-black/10 bg-[var(--color-card)] px-4 py-3 text-sm ${["mr-10", "ml-5 mr-5", "ml-10"][i]}`}
            >
              <span className="font-semibold text-[var(--color-heading)]">{model}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--color-accent-solid)]" aria-hidden />
              <span className="text-[var(--color-body)]">{purpose}</span>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
];

export function ModelDecision({ background = "alt" }: { background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <MaskedHeading
            text="How We Help You Decide"
            as="h2"
            className="mb-4 text-2xl font-bold sm:text-3xl"
            gradientWords={["Decide"]}
          />
          <p className="text-lg leading-relaxed text-[var(--color-body)]">
            Four steps, from your numbers to a recommendation you can explain to anyone who asks how it was made.
          </p>
        </div>

        <ol>
          {STEPS.map(({ title, text, visual }, i) => (
            <li key={title} className="group relative grid gap-6 pb-12 pl-16 last:pb-0 lg:grid-cols-2 lg:gap-16 lg:pl-20">
              <span
                className="absolute bottom-0 left-[1.3125rem] top-11 w-0.5 bg-[var(--color-accent-solid)]/20 group-last:hidden"
                aria-hidden
              />
              <span
                className="gradient-rule tabular-nums absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full font-[family-name:var(--font-heading)] font-bold text-white"
                aria-hidden
              >
                {i + 1}
              </span>
              <div className="pt-2">
                <h3 className="mb-2 text-xl font-semibold leading-snug">{title}</h3>
                <p className="leading-relaxed text-[var(--color-body)]">{text}</p>
              </div>
              <div className="lg:pt-2">{visual}</div>
            </li>
          ))}
        </ol>

        <div className="dark-moment-block mt-16 grid gap-10 rounded-3xl bg-[var(--color-dark)] p-8 sm:p-10 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <div>
            <h3 className="mb-3 text-xl font-semibold leading-snug">What a model quietly commits you to</h3>
            <p className="text-sm leading-relaxed">
              These don&apos;t show up on a model comparison, so we raise them before you commit.
            </p>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2">
            {COMMITMENTS.map(({ title, text, Icon }) => (
              <li key={title} className="sm:border-l sm:border-white/15 sm:pl-8">
                <Icon className="mb-4 h-6 w-6 text-[#e26c49]" />
                <h4 className="mb-1.5 font-semibold">{title}</h4>
                <p className="text-sm leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
