"use client";

import { FormEvent, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { industryOptions, lookingToDoOptions } from "@/content/site";
import { EASE_PREMIUM } from "@/lib/motion";

type FormState = {
  name: string;
  company: string;
  country: string;
  email: string;
  phone: string;
  industry: string;
  intent: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  country: "",
  email: "",
  phone: "",
  industry: "",
  intent: "",
};

type Status = "idle" | "loading" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?(?:[\s().-]*\d){7,15}[\s().-]*$/;

export function LeadForm({ onSuccess }: { onSuccess?: () => void }) {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const update = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.company.trim()) nextErrors.company = "Please enter your company.";
    if (!form.country.trim()) nextErrors.country = "Please enter your country.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!EMAIL_REGEX.test(form.email)) {
      nextErrors.email = "Please enter a valid email.";
    }
    if (!form.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    } else if (!PHONE_REGEX.test(form.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!form.industry) nextErrors.industry = "Please select an industry.";
    if (!form.intent) nextErrors.intent = "Please select an option.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, _gotcha: honeypotRef.current?.value ?? "" }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
      onSuccess?.();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_PREMIUM }}
        className="flex flex-col items-center gap-4 py-10 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-bg)]">
          <CheckCircle2 className="h-7 w-7 text-[var(--color-accent-solid)]" />
        </span>
        <h3 className="text-xl font-semibold text-[var(--color-heading)]">Thanks — message received.</h3>
        <p className="max-w-sm text-sm text-[var(--color-body)]">
          We typically respond within two business days. This is a no-obligation consultation, not a sales pitch.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Honeypot: hidden from people and assistive tech; bots that fill it are dropped server-side. */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" }}>
        <label>
          Leave this field empty
          <input ref={honeypotRef} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <Field label="Name" error={errors.name}>
        <input
          type="text"
          value={form.name}
          onChange={update("name")}
          className="form-input"
          placeholder="Your full name"
        />
      </Field>

      <Field label="Company" error={errors.company}>
        <input
          type="text"
          value={form.company}
          onChange={update("company")}
          className="form-input"
          placeholder="Company name"
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Country" error={errors.country}>
          <input
            type="text"
            value={form.country}
            onChange={update("country")}
            className="form-input"
            placeholder="Where you're based"
          />
        </Field>

        <Field label="Email" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={update("email")}
            className="form-input"
            placeholder="you@company.com"
          />
        </Field>
      </div>

      <Field label="Phone Number" error={errors.phone}>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          aria-required="true"
          value={form.phone}
          onChange={update("phone")}
          className="form-input"
          placeholder="+1 555 123 4567"
        />
      </Field>

      <Field label="Industry" error={errors.industry}>
        <select value={form.industry} onChange={update("industry")} className="form-input">
          <option value="">Select your industry</option>
          {industryOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </Field>

      <Field label="What are you looking to do?" error={errors.intent}>
        <select value={form.intent} onChange={update("intent")} className="form-input">
          <option value="">Select an option</option>
          {lookingToDoOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </Field>

      {submitError && <p className="text-sm text-[var(--color-accent-solid)]">{submitError}</p>}

      <button type="submit" disabled={status === "loading"} className="btn-primary mt-2 justify-center">
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          "Talk to Our Team"
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-body)]/80">{label}</span>
      {children}
      {error && <span className="text-xs text-[var(--color-accent-solid)]">{error}</span>}
    </label>
  );
}
