import Link from "next/link";
import { Fragment } from "react";
import { MaskedHeading } from "@/components/ui/MaskedHeading";

const serviceLinks: { name: string; href: string }[] = [
  { name: "Market Entry Strategy", href: "/services/market-entry-strategy" },
  { name: "Sales Model Design", href: "/services/sales-models" },
  { name: "Sales Models", href: "/services/sales-models" },
  { name: "Distributor Development", href: "/services/distributor-development" },
];

function linkifyServices(text: string) {
  const pattern = new RegExp(`(${serviceLinks.map((s) => s.name).join("|")})`, "g");
  const parts = text.split(pattern);

  return parts.map((part, i) => {
    const match = serviceLinks.find((s) => s.name === part);
    if (match) {
      return (
        <Link key={i} href={match.href} className="font-semibold text-[var(--color-accent-solid)] hover:underline">
          {part}
        </Link>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function HowWeHelp({ heading, text }: { heading: string; text: string }) {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <MaskedHeading text={heading} as="h2" className="mb-6 text-2xl font-bold sm:text-3xl" />
        <p className="text-lg leading-relaxed text-[var(--color-body)]">{linkifyServices(text)}</p>
      </div>
    </section>
  );
}
