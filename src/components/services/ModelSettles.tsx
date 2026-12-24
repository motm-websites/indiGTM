import Link from "next/link";
import { ArrowDown, ArrowUpRight, FileText, GitBranch, IndianRupee, MapPinned, Percent, RefreshCw, Scale, Wrench } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";

const FACTORS = [
  { label: "How price-sensitive your buyers are", Icon: IndianRupee },
  { label: "How technical your sales process needs to be", Icon: Wrench },
  { label: "How much margin you can give up to move faster", Icon: Percent },
];

const DOCUMENT = [
  { title: "The model", text: "The structure you are entering India through, named clearly.", Icon: GitBranch },
  { title: "The reasoning", text: "Why it fits your category, and what you trade for it.", Icon: Scale },
  { title: "Who covers what", text: "The regions or account types each part handles, if you run a hybrid.", Icon: MapPinned },
  { title: "When to revisit", text: "The specific conditions that would reopen the decision later.", Icon: RefreshCw },
];

export function ModelSettles({ background = "alt" }: { background?: "bg" | "alt" }) {
  return (
    <section className={`px-6 py-24 ${background === "alt" ? "section-alt" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow mb-4">From intent to structure</p>
            <MaskedHeading
              text="What This Service Settles"
              as="h2"
              className="mb-5 text-2xl font-bold sm:text-3xl"
              gradientWords={["Settles"]}
            />
            <p className="mb-8 text-lg leading-relaxed text-[var(--color-body)]">
              No sales model is inherently correct. Each one trades speed, control and capital differently, so we work
              through your specifics rather than starting from a preferred answer.
            </p>

            <div className="rounded-2xl border border-dashed border-black/15 px-6 py-5">
              <p className="mb-1 text-xs font-semibold text-[var(--color-body)]">You arrive with</p>
              <p className="text-lg font-medium text-[var(--color-body)]">“We&apos;re entering India.”</p>
            </div>
            <span className="gradient-rule relative z-10 -my-2.5 ml-6 flex h-9 w-9 items-center justify-center rounded-full text-white" aria-hidden>
              <ArrowDown className="h-4 w-4" />
            </span>
            <div className="rounded-2xl border border-[var(--color-accent-solid)]/30 bg-[var(--color-card)] px-6 py-5 shadow-sm">
              <p className="mb-1 text-xs font-semibold text-[var(--color-accent-solid)]">You leave with</p>
              <p className="text-lg font-semibold leading-snug text-[var(--color-heading)]">
                “We&apos;re entering India through this specific structure, for these specific reasons.”
              </p>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[var(--color-body)]">
              Not yet sure India is worth entering? Start with{" "}
              <Link
                href="/services/market-entry-strategy"
                className="inline-flex items-center gap-0.5 font-semibold text-[var(--color-accent-solid)] underline-offset-4 hover:underline"
              >
                Market Entry Strategy
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </p>
          </div>

          <div className="relative">
            {/* Second sheet behind, so the card reads as a document */}
            <div className="absolute inset-0 translate-x-2 translate-y-3 rotate-1 rounded-3xl border border-black/5 bg-[var(--color-bg)]" aria-hidden />
            <div className="relative rounded-3xl border border-black/5 bg-[var(--color-card)] p-6 shadow-[0_30px_60px_-35px_rgba(0,0,0,0.35)] sm:p-8">
              <div className="flex items-center gap-4 border-b border-black/10 pb-6">
                <span className="gradient-rule flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug">Your sales model document</h3>
                  <p className="text-sm text-[var(--color-body)]">A working document, not a slide with four boxes</p>
                </div>
              </div>
              <ul className="divide-y divide-black/5">
                {DOCUMENT.map(({ title, text, Icon }) => (
                  <li key={title} className="flex gap-4 py-5 last:pb-0">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-solid)]" />
                    <div>
                      <h4 className="mb-1 font-semibold leading-snug">{title}</h4>
                      <p className="text-sm leading-relaxed text-[var(--color-body)]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-black/10 pt-8">
          <h3 className="mb-6 text-base font-semibold">The right answer depends on</h3>
          <ul className="grid gap-5 md:grid-cols-3 md:gap-8">
            {FACTORS.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-solid)]/10 text-[var(--color-accent-solid)]">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="font-medium leading-snug text-[var(--color-heading)]">{label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
