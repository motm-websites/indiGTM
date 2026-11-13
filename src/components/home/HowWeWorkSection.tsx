"use client";

import Link from "next/link";
import { ArrowRight, Info, Lightbulb, PhoneCall, Rocket } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { StaggerReveal, StaggerItem } from "@/components/ui/StaggerReveal";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { howWeWork } from "@/content/homepage";

// Decorative, one per howWeWork.steps item in order.
const icons = [PhoneCall, Lightbulb, Rocket];

export function HowWeWorkSection() {
  const { openLeadForm } = useLeadForm();
  const last = howWeWork.steps.length - 1;

  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow mb-4">{howWeWork.eyebrow}</p>
          <MaskedHeading text={howWeWork.heading} as="h2" className="mb-5 text-3xl font-bold sm:text-4xl" gradientWords={["You"]} />
          <p className="text-lg leading-relaxed text-[var(--color-body)]">{howWeWork.intro}</p>
        </div>

        {/* Path: horizontal with a dashed connector on desktop, vertical on smaller screens. */}
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-8 hidden border-t-2 border-dashed border-[var(--color-accent-solid)]/30 lg:block"
          />

          <StaggerReveal className="relative grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8">
            {howWeWork.steps.map((step, i) => {
              const Icon = icons[i] ?? PhoneCall;
              const isLast = i === last;
              return (
                <StaggerItem key={step.title} index={i} className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center">
                  {/* Vertical connector to the next step (below lg only). */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-10 left-8 top-16 border-l-2 border-dashed border-[var(--color-accent-solid)]/30 lg:hidden"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className={`relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-[var(--color-bg)] ${
                      isLast
                        ? "bg-gradient-to-br from-[var(--color-accent-from)] to-[var(--color-accent-to)] text-white shadow-[0_12px_30px_-8px_rgba(205,62,45,0.6)]"
                        : "bg-[var(--color-card)] text-[var(--color-accent-solid)] shadow-md"
                    }`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <div className="pt-2 lg:pt-6">
                    <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-solid)]">
                      Step {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mb-3 text-xl font-bold text-[var(--color-heading)]">{step.title}</h3>
                    <p className="max-w-md leading-relaxed text-[var(--color-body)] lg:mx-auto lg:max-w-sm">{step.text}</p>
                    {step.links && (
                      <ul className="mt-5 flex flex-wrap gap-2 lg:justify-center">
                        {step.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-solid)]/30 px-3.5 py-1.5 text-sm font-medium text-[var(--color-accent-solid)] motion-safe:transition-colors hover:bg-[var(--color-accent-solid)] hover:text-white"
                            >
                              {link.label}
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>

        {/* Pricing note and the call to action. */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl border border-black/[0.07] bg-[var(--color-alt)] p-6 sm:p-8 md:flex-row">
          <p className="flex items-start gap-3 text-[var(--color-body)] md:max-w-xl">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-solid)]" aria-hidden="true" />
            {howWeWork.pricing}
          </p>
          <MagneticButton onClick={openLeadForm} className="shrink-0 sm:whitespace-nowrap">
            {howWeWork.cta}
            <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
