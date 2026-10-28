import { Crosshair, Route, Wallet, Wrench } from "lucide-react";
import { B2bHowWeHelp } from "@/components/industries/B2bSections";
import { withLinks } from "@/lib/inlineLinks";

// The copy names four services (titles must match B2bHowWeHelp's links) and what the route must fit.
const SERVICES = [{ title: "Market Research" }, { title: "India GTM Strategy" }, { title: "Distributor & Partner Search" }, { title: "Customer Acquisition" }];
const FIT = [
  { label: "Right manufacturers", Icon: Crosshair },
  { label: "Route to accounts", Icon: Route },
  { label: "Your economics", Icon: Wallet },
  { label: "Local support level", Icon: Wrench },
];

export function ManufacturingHowWeHelp({ heading, body, background }: { heading: string; body: string[]; background?: "bg" | "alt" }) {
  // shortcut: sentence 1 = intro (keeps its links), the rest = objective; recheck if the copy is rewritten.
  const [intro, ...objective] = body.join(" ").split(/(?<=\.)\s+(?=[A-Z])/);

  return (
    <B2bHowWeHelp
      heading={heading}
      intro={intro}
      items={SERVICES}
      background={background}
      footer={
        <div className="relative mt-8 overflow-hidden rounded-2xl bg-[var(--color-dark)] px-7 py-6 text-white">
          <div className="gradient-rule absolute inset-y-0 left-0 w-1" aria-hidden />
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="lg:max-w-xl">
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-to)]">The objective</p>
              <p className="text-sm leading-relaxed text-white/75">{withLinks(objective.join(" "))}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {FIT.map(({ label, Icon }) => (
                <li key={label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-white">
                  <Icon className="h-4 w-4 text-[var(--color-accent-to)]" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      }
    />
  );
}
