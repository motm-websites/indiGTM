"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Download } from "lucide-react";
import { EASE_PREMIUM } from "@/lib/motion";

type FormState = {
  email: string;
  name: string;
  company: string;
};

const initialState: FormState = { email: "", name: "", company: "" };

type Status = "idle" | "loading" | "success";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ResourceDownloadForm({ valueStatement }: { valueStatement: string }) {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState<string | undefined>();
  const [status, setStatus] = useState<Status>("idle");

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setError(undefined);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.email.trim()) {
      setError("Please enter your email.");
      return;
    }
    if (!EMAIL_REGEX.test(form.email)) {
      setError("Please enter a valid email.");
      return;
    }
    setStatus("loading");
    window.setTimeout(() => {
      setStatus("success");
    }, 1000);
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE_PREMIUM }}
        className="flex flex-col items-center gap-4 py-8 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-bg)]">
          <CheckCircle2 className="h-7 w-7 text-[var(--color-accent-solid)]" />
        </span>
        <h3 className="text-xl font-semibold text-[var(--color-heading)]">Thanks — we&apos;ll email this to you shortly.</h3>
        <p className="max-w-sm text-sm text-[var(--color-body)]">
          Check your inbox in the next few minutes. No sales call attached — just the resource.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <p className="rounded-xl bg-[var(--color-bg)] px-4 py-3 text-sm text-[var(--color-body)]">{valueStatement}</p>

      <label className="flex flex-col gap-1.5">
        <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-body)]/80">Email</span>
        <input
          type="email"
          value={form.email}
          onChange={update("email")}
          className="form-input"
          placeholder="you@company.com"
        />
        {error && <span className="text-xs text-[var(--color-accent-solid)]">{error}</span>}
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-body)]/80">Name (optional)</span>
          <input
            type="text"
            value={form.name}
            onChange={update("name")}
            className="form-input"
            placeholder="Your full name"
          />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-xs font-medium uppercase tracking-wide text-[var(--color-body)]/80">Company (optional)</span>
          <input
            type="text"
            value={form.company}
            onChange={update("company")}
            className="form-input"
            placeholder="Company name"
          />
        </label>
      </div>

      <button type="submit" disabled={status === "loading"} className="btn-primary mt-2 justify-center">
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Download className="h-4 w-4" />
            Send Me the Download
          </>
        )}
      </button>
    </form>
  );
}
