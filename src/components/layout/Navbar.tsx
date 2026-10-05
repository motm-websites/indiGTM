"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { secondaryNavLinks, siteConfig } from "@/content/site";
import { ServicesDropdown } from "./ServicesDropdown";
import { IndustriesDropdown } from "./IndustriesDropdown";
import { RegionsDropdown } from "./RegionsDropdown";
import { MobileMenu } from "./MobileMenu";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { openLeadForm } = useLeadForm();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div
        className={`flex w-full max-w-6xl items-center justify-between gap-3 rounded-full border border-black/5 bg-white/70 px-4 py-2.5 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? "shadow-lg shadow-black/10" : "shadow-sm shadow-black/5"
        }`}
      >
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image src="/logo-mark.png" alt="" width={362} height={300} className="h-7 w-auto" priority />
            <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-[var(--color-heading)]">
              {siteConfig.name}
            </span>
            <span className="mb-2 h-1.5 w-1.5 rounded-full bg-[var(--color-accent-solid)]" />
          </Link>

          <div className="hidden items-center gap-2 xl:flex">
            <span className="h-5 w-px bg-black/10" aria-hidden="true" />
            <span className="whitespace-nowrap text-xs leading-tight text-[var(--color-body)]/70">
              A brand under{" "}
              <a
                href="https://www.motm.tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--color-heading)] transition-colors hover:text-[var(--color-accent-solid)]"
              >
                MOTM Technologies
              </a>
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-6">
          <ServicesDropdown />
          <IndustriesDropdown />
          <RegionsDropdown />
          {secondaryNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13px] text-[var(--color-heading)]/80 transition-colors hover:text-[var(--color-accent-solid)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <MagneticButton onClick={openLeadForm} className="!py-2.5 !px-4 !text-sm">
            {siteConfig.ctaLabel}
          </MagneticButton>
        </div>

        <MobileMenu />
      </div>
    </header>
  );
}
