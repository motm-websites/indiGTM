"use client";

import { ArrowRight, MessageCircleQuestion } from "lucide-react";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";

export function ContactCategoryCard() {
  const { openLeadForm } = useLeadForm();

  return (
    <button
      onClick={openLeadForm}
      className="premium-card group flex h-full flex-col items-start justify-center gap-3 border-dashed p-7 text-left"
      style={{ borderStyle: "dashed" }}
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-bg)]">
        <MessageCircleQuestion className="h-5 w-5 text-[var(--color-accent-solid)]" strokeWidth={1.75} />
      </span>
      <span className="text-lg font-semibold text-[var(--color-heading)]">Don&apos;t see your category listed?</span>
      <p className="text-sm text-[var(--color-body)]">
        We work across other B2B and industrial categories and can tell you quickly whether your product fits our
        experience.
      </p>
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent-solid)]">
        Book a consultation
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </button>
  );
}
