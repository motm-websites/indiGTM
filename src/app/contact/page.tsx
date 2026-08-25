import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";
import { DriftingOrbs } from "@/components/effects/DriftingOrbs";
import { LeadForm } from "@/components/lead-form/LeadForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { LinkedInIcon, XIcon, FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { contactInfo, socialLinks } from "@/content/site";
import { contactMeta, contactHero } from "@/content/contact";

export const metadata: Metadata = {
  title: { absolute: contactMeta.title },
  description: contactMeta.description,
  alternates: { canonical: "/contact" },
};

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  LinkedIn: LinkedInIcon,
  X: XIcon,
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: contactMeta.title,
  description: contactMeta.description,
  url: "https://www.indigtm.com/contact",
  mainEntity: {
    "@type": "Organization",
    name: "IndiGTM",
    email: contactInfo.email,
    telephone: contactInfo.phones[0],
    address: {
      "@type": "PostalAddress",
      streetAddress: contactInfo.address,
      addressCountry: "IN",
    },
    sameAs: socialLinks.map((s) => s.href),
  },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />

      <section className="relative overflow-hidden px-6 py-28">
        <DriftingOrbs />
        <div className="relative z-10 mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="eyebrow mb-4">{contactHero.eyebrow}</p>
            <MaskedHeading
              text={contactHero.h1}
              as="h1"
              className="mb-6 text-4xl font-bold sm:text-5xl"
              gradientWords={contactHero.gradientWords}
            />
            <p className="mb-8 max-w-md text-lg text-[var(--color-body)]">{contactHero.reassurance}</p>

            <div className="mb-8 flex flex-col gap-3 text-sm text-[var(--color-body)]">
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-2 hover:text-[var(--color-accent-solid)]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)]" />
                {contactInfo.email}
              </a>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {contactInfo.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 hover:text-[var(--color-accent-solid)]"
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

            <div className="mb-10 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.label];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[var(--color-body)] transition-colors hover:border-[var(--color-accent-solid)] hover:text-[var(--color-accent-solid)]"
                  >
                    {Icon ? <Icon className="h-4 w-4" /> : null}
                  </a>
                );
              })}
            </div>

            <MapEmbed address={contactInfo.address} />
          </div>

          <div className="premium-card p-6 sm:p-8">
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
