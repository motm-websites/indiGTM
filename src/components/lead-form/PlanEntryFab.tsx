"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarDays, FileText, MessageCircle, X } from "lucide-react";
import { useLeadForm } from "./LeadFormContext";
import { contactInfo } from "@/content/site";

const MEETING_URL =
  "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1Fq49IiWrB2ZS85tokKUW_Oi3rFPPiUUDj_5A52HiZXbANmo6XOVlvIPh_cxtjQOrwFFqvKHX3";
const WHATSAPP_URL = `https://wa.me/${contactInfo.phones[0].replace(/\D/g, "")}`;

const itemClass =
  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[var(--color-heading)] transition-colors hover:bg-[var(--color-bg)] hover:text-[var(--color-accent-solid)]";

export function PlanEntryFab() {
  const { isOpen: formOpen, openLeadForm } = useLeadForm();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (formOpen) return null;

  return (
    <div ref={ref} className="fixed bottom-4 right-4 z-[150] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div
          id="plan-entry-menu"
          className="w-[min(18rem,calc(100vw-2rem))] rounded-2xl bg-[var(--color-card)] p-2 shadow-2xl ring-1 ring-black/5"
        >
          <button
            type="button"
            className={itemClass}
            onClick={() => {
              setOpen(false);
              openLeadForm();
            }}
          >
            <FileText className="h-4 w-4 text-[var(--color-accent-solid)]" /> Fill Contact Form
          </button>
          <a href={MEETING_URL} target="_blank" rel="noopener noreferrer" className={itemClass} onClick={() => setOpen(false)}>
            <CalendarDays className="h-4 w-4 text-[var(--color-accent-solid)]" /> Book a Meeting
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={itemClass} onClick={() => setOpen(false)}>
            <MessageCircle className="h-4 w-4 text-[var(--color-accent-solid)]" /> Chat on WhatsApp
          </a>
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="plan-entry-menu"
        onClick={() => setOpen((o) => !o)}
        className="btn-primary !px-5 !py-3 text-sm sm:!px-6 sm:!py-3.5"
      >
        {open && <X className="h-4 w-4" />}
        Plan Your India Entry
        <span className="btn-shine" aria-hidden="true" />
      </button>
    </div>
  );
}
