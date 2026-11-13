import { Fragment } from "react";
import { ArrowDown, Construction, Earth, Factory, Gauge } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { whyIndia } from "@/content/homepage";

// Decorative, one per whyIndia.signals item in order.
const icons = [Earth, Factory, Construction, Gauge];

// Splits the body into plain and highlighted runs, keeping the exact wording.
const highlightPattern = new RegExp(`(${whyIndia.highlights.join("|")})`);
const [statement, ...closingParts] = whyIndia.body.split(/(?<=\.)\s+/);
const closing = closingParts.join(" ");

export function WhyIndiaSection() {
  return (
    <section className="section-alt relative overflow-hidden px-6 pt-24 pb-14 md:pt-32">
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[48rem] max-w-full -translate-x-1/2 rounded-full opacity-[0.12] blur-3xl"
        style={{ backgroundImage: "var(--gradient-accent)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Editorial statement: small heading, oversized pull-quote. */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow mb-4">{whyIndia.eyebrow}</p>
          <MaskedHeading
            text={whyIndia.heading}
            as="h2"
            className="mb-10 text-3xl font-bold sm:text-4xl"
            gradientWords={["India"]}
          />
          <p className="font-[family-name:var(--font-heading)] text-2xl font-semibold leading-[1.25] text-[var(--color-heading)] sm:text-3xl">
            {statement.split(highlightPattern).map((part, i) =>
              whyIndia.highlights.includes(part) ? (
                <span key={i} className="gradient-text">
                  {part}
                </span>
              ) : (
                <Fragment key={i}>{part}</Fragment>
              ),
            )}
          </p>
          {closing && (
            <p className="mt-6 inline-flex items-center gap-3 text-lg font-semibold text-[var(--color-accent-solid)]">
              <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent-solid)]" />
              {closing}
              <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent-solid)]" />
            </p>
          )}
        </div>

        {/* Signals as a ruled row, no cards. */}
        <StaggerReveal className="mt-16 grid grid-cols-1 border-t border-black/10 sm:grid-cols-2 lg:grid-cols-4 lg:border-b">
          {whyIndia.signals.map((signal, i) => {
            const Icon = icons[i] ?? Earth;
            return (
              <StaggerItem
                key={signal.title}
                index={i}
                className="border-b border-black/10 py-7 sm:px-6 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-start gap-4 lg:block">
                  <Icon className="mt-1 h-6 w-6 shrink-0 text-[var(--color-accent-solid)] lg:mb-4 lg:mt-0" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <h3 className="mb-1.5 text-lg font-semibold text-[var(--color-heading)]">{signal.title}</h3>
                    <p className="text-sm leading-relaxed text-[var(--color-body)]">{signal.description}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerReveal>

        {/* Bridge into the dark "real problem" band that follows. */}
        <a href="#real-problem" className="group mt-14 flex flex-col items-center gap-4 text-center">
          <span className="text-base font-semibold text-[var(--color-heading)] sm:text-lg">{whyIndia.bridge}</span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-accent-solid)]/40 text-[var(--color-accent-solid)] motion-safe:transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
            <ArrowDown className="h-5 w-5 motion-safe:animate-bounce" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
