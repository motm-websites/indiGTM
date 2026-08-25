import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { privacyMeta, privacySections, legalLastUpdated } from "@/content/legal";

export const metadata: Metadata = {
  title: { absolute: privacyMeta.title },
  description: privacyMeta.description,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      h1="Privacy Policy"
      lastUpdated={legalLastUpdated}
      sections={privacySections}
    />
  );
}
