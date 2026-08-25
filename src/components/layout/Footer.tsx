"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig, contactInfo, socialLinks, footerColumns } from "@/content/site";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { LinkedInIcon, XIcon, FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  LinkedIn: LinkedInIcon,
  X: XIcon,
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
};

export function Footer() {
  const { openLeadForm } = useLeadForm();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[var(--color-dark)] text-white">
      <div className="absolute inset-0 blueprint-grid opacity-60" />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <Image src="/logo-mark.png" alt="" width={362} height={300} className="h-8 w-auto" />
              <span className="font-[family-name:var(--font-heading)] text-xl font-bold">{siteConfig.name}</span>
              <span className="mb-2 h-1.5 w-1.5 rounded-full bg-[var(--color-accent-solid)]" />
            </div>
            <p className="mb-2 max-w-sm text-sm text-white/60">{siteConfig.tagline}</p>
            <p className="mb-6 max-w-sm text-sm text-white/50">
              We help foreign brands enter India through the right sales model and a vetted, managed distributor
              network.
            </p>
            <button onClick={openLeadForm} className="btn-primary">
              {siteConfig.ctaLabel}
            </button>
          </div>

          <FooterColumn title="Services" links={footerColumns.services} />
          <FooterColumn title="Explore" links={footerColumns.explore} />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 md:grid-cols-2">
          <div className="flex flex-col gap-3 text-sm text-white/60">
            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
              {contactInfo.email}
            </a>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {contactInfo.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                  {phone}
                </a>
              ))}
            </div>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
              <span>{contactInfo.address}</span>
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <FooterColumn title="Get Started" links={footerColumns.getStarted} align="right" />
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-[var(--color-accent-solid)] hover:text-white"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © {year} IndiGTM. Helping foreign distributors enter and scale in India.
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  align = "left",
}: {
  title: string;
  links: { label: string; href: string }[];
  align?: "left" | "right";
}) {
  return (
    <div className={align === "right" ? "text-left md:text-right" : ""}>
      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/40">{title}</h4>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
