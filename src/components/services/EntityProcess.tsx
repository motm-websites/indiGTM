import Link from "next/link";
import { FileCheck2, Flag, Landmark, Network, Route, Scale } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";

const STEPS = [
  {
    title: "Start from your entry strategy",
    text: "Most engagements follow Market Entry Strategy, where an initial entity route has already been recommended.",
    Icon: Route,
  },
  {
    title: "Confirm the FDI route",
    text: "We check the route and any sectoral restrictions specific to your category.",
    Icon: Landmark,
  },
  {
    title: "Finalize the structure",
    text: "The initial recommendation becomes a firm decision on the entity you will set up.",
    Icon: Network,
  },
  {
    title: "Coordinate the filings",
    text: "We coordinate the incorporation filings through to an entity that is ready to use.",
    Icon: FileCheck2,
  },
];

// Bar positions are illustrative: they show the tracks finishing together, not real durations.
const TRACKS = [
  { label: "Regulatory certification", bar: "ml-0", accent: false },
  { label: "Incorporation", bar: "ml-[10%] sm:ml-[22%]", accent: true },
  { label: "Commercial launch plan", bar: "ml-[20%] sm:ml-[40%]", accent: false },
];

export function EntityProcess({ background = "alt" }: { background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <MaskedHeading
            text="Our Process"
            as="h2"
            className="mb-4 text-2xl font-bold sm:text-3xl"
            gradientWords={["Process"]}
          />
          <p className="text-lg leading-relaxed text-[var(--color-body)]">
            From an initial recommendation to a working entity, timed so it is ready when the rest of the business needs it.
          </p>
        </div>

        <ol className="grid lg:grid-cols-4">
          {STEPS.map(({ title, text, Icon }, i) => (
            <li key={title} className="group relative pb-10 pl-16 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-8">
              {/* Connector: vertical on small screens, horizontal from lg */}
              <span
                className="absolute bottom-0 left-[1.4375rem] top-12 w-0.5 bg-[var(--color-accent-solid)]/20 group-last:hidden lg:bottom-auto lg:left-12 lg:right-0 lg:top-[1.4375rem] lg:h-0.5 lg:w-auto"
                aria-hidden
              />
              <span className="gradient-rule absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full text-white lg:relative lg:mb-6">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mb-2 pt-2.5 text-lg font-semibold leading-snug lg:pt-0">
                {i + 1}. {title}
              </h3>
              <p className="text-[0.95rem] leading-relaxed text-[var(--color-body)]">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid items-center gap-10 rounded-3xl border border-black/5 bg-[var(--color-card)] p-7 shadow-sm sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-16">
          <div>
            <h3 className="mb-3 text-balance text-xl font-semibold leading-snug">Ready on launch day, not three weeks behind it</h3>
            <p className="leading-relaxed text-[var(--color-body)]">
              We sequence incorporation against your certification pathway and your launch plan, so a launch date doesn&apos;t
              slip while you wait for the entity.
            </p>
          </div>

          <div
            role="img"
            aria-label="Illustration: regulatory certification, incorporation and the commercial launch plan start at different times and finish together at launch."
          >
            <div className="mb-4 flex items-center justify-end gap-2 text-sm font-semibold text-[var(--color-accent-solid)]">
              <Flag className="h-4 w-4" />
              Launch
            </div>
            <div className="flex flex-col gap-4 border-r-2 border-dashed border-[var(--color-accent-solid)]/50 py-1">
              {TRACKS.map(({ label, bar, accent }) => (
                <div
                  key={label}
                  className={`${bar} rounded-l-full py-3 pl-5 pr-3 text-sm font-semibold ${
                    accent ? "gradient-rule text-white" : "bg-[var(--color-bg)] text-[var(--color-heading)]"
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-sm leading-relaxed text-[var(--color-body)] md:flex-row md:justify-between md:gap-12">
          <p className="flex max-w-xl gap-3">
            <Scale className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-solid)]" />
            We work alongside your legal and accounting counsel wherever a jurisdiction-specific legal opinion is required.
          </p>
          <p>
            No entry strategy yet?{" "}
            <Link
              href="/services/market-entry-strategy"
              className="font-semibold text-[var(--color-accent-solid)] underline-offset-4 hover:underline"
            >
              Start with Market Entry Strategy
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
