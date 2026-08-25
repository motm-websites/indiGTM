import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type RelatedLinkItem = {
  label: string;
  href: string;
};

export function RelatedLinks({ links }: { links: RelatedLinkItem[] }) {
  return (
    <section className="section-alt px-6 py-20">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-6">Continue exploring</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="premium-card group flex items-center justify-between p-6"
            >
              <span className="font-medium text-[var(--color-heading)]">{link.label}</span>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-accent-solid)] transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
