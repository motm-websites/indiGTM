"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Cog, Route, Users } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { SecondaryButton } from "@/components/ui/SecondaryButton";
import { industries } from "@/content/site";
import { industriesSection } from "@/content/homepage";
import { industryPages } from "@/content/industries";

// Restates the market traits named in the intro's first sentence.
const TRAITS = [
  { label: "Technical products", Icon: Cog },
  { label: "Multiple stakeholders", Icon: Users },
  { label: "Longer sales cycles", Icon: Clock },
  { label: "Channel choice matters", Icon: Route },
];

export function IndustriesSection() {
  // Desktop only: the active panel widens; on smaller screens every panel shows in full.
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden px-6 py-28">
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end lg:gap-14">
          <div>
            <p className="eyebrow mb-4">{industriesSection.eyebrow}</p>
            <MaskedHeading text={industriesSection.heading} as="h2" className="text-3xl font-bold leading-tight sm:text-4xl" gradientWords={["Markets"]} />
          </div>
          <p className="leading-relaxed text-[var(--color-body)]">{industriesSection.intro}</p>
        </div>

        <ul className="mb-10 flex flex-wrap gap-2">
          {TRAITS.map(({ label, Icon }) => (
            <li key={label} className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-[var(--color-card)] px-4 py-2 text-sm font-medium text-[var(--color-heading)] shadow-sm">
              <Icon className="h-4 w-4 text-[var(--color-accent-solid)]" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4 lg:h-[30rem] lg:flex-row">
          {industries.map((industry, i) => {
            const image = industryPages[industry.slug]?.heroImage;
            const open = active === i;
            return (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group relative flex h-[22rem] flex-col justify-end overflow-hidden rounded-3xl bg-[var(--color-dark)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-solid)] focus-visible:ring-offset-2 motion-safe:transition-[flex-grow] motion-safe:duration-500 motion-safe:ease-out lg:h-auto lg:min-w-0 ${
                  open ? "lg:flex-[3.2]" : "lg:flex-1"
                }`}
              >
                {image && (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 640px, 100vw"
                    className={`object-cover motion-safe:transition-transform motion-safe:duration-700 ${open ? "lg:scale-105" : ""}`}
                  />
                )}
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-1 gradient-rule motion-safe:transition-opacity motion-safe:duration-500 ${open ? "opacity-100" : "opacity-100 lg:opacity-0"}`}
                />

                <span className="tabular-nums absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-[0.15em] text-white backdrop-blur-md">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Collapsed desktop label */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-lg font-bold text-white [writing-mode:vertical-rl] rotate-180 motion-safe:transition-opacity motion-safe:duration-300 lg:block ${
                    open ? "lg:opacity-0" : "lg:opacity-100"
                  }`}
                >
                  {industry.name}
                </span>

                {/* Full content: always on mobile, only for the open panel on desktop */}
                <div
                  className={`relative p-6 sm:p-7 motion-safe:transition-opacity motion-safe:duration-500 lg:w-[30rem] lg:max-w-full ${
                    open ? "lg:opacity-100 lg:delay-150" : "lg:pointer-events-none lg:opacity-0"
                  }`}
                >
                  <h3 className="mb-2 text-2xl font-bold" style={{ color: "#ffffff" }}>
                    {industry.name}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-white/85">{industry.note}</p>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[var(--color-dark)] motion-safe:transition-colors group-hover:bg-[var(--color-accent-solid)] group-hover:text-white">
                    Explore {industry.name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <SecondaryButton href="/industries">
            View all industries
            <ArrowRight className="h-4 w-4" />
          </SecondaryButton>
        </div>
      </div>
    </section>
  );
}
