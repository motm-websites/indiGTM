import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { termsMeta, termsSections, legalLastUpdated } from "@/content/legal";

export const metadata: Metadata = {
  title: { absolute: termsMeta.title },
  description: termsMeta.description,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      h1="Terms of Use"
      lastUpdated={legalLastUpdated}
      sections={termsSections}
    />
  );
}
