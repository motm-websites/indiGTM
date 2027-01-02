"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { navLinks, secondaryNavLinks, featuredIndustries, featuredRegions, siteConfig } from "@/content/site";
import { useLeadForm } from "@/components/lead-form/LeadFormContext";
import { EASE_PREMIUM } from "@/lib/motion";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const [regionsOpen, setRegionsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { openLeadForm } = useLeadForm();
  const menuId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Portal target (document.body) only exists client-side; flips once after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const trigger = triggerRef.current;
    const getItems = () => dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [];
    getItems()[0]?.focus({ preventScroll: true });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab") return;

      const items = getItems();
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !dialogRef.current?.contains(active);

      if (e.shiftKey && (outside || active === first)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (outside || active === last)) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  const close = () => setOpen(false);

  const overlay = (
    <AnimatePresence>
      {open && (
          <motion.div
            ref={dialogRef}
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            className="fixed inset-0 z-[100] flex flex-col bg-[var(--color-bg)]"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="flex items-center gap-2">
                <Image src="/logo-mark.png" alt="" width={362} height={300} className="h-7 w-auto" />
                <span className="font-[family-name:var(--font-heading)] text-lg font-bold text-[var(--color-heading)]">
                  {siteConfig.name}
                  <span className="text-[var(--color-accent-solid)]">.</span>
                </span>
              </span>
              <button
                onClick={close}
                aria-label="Close menu"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white/70"
              >
                <X className="h-5 w-5 text-[var(--color-heading)]" />
              </button>
            </div>

            {/* data-lenis-prevent: smooth scroll would otherwise swallow wheel events here. */}
            <nav
              data-lenis-prevent
              className="flex flex-1 flex-col justify-center-safe gap-1 overflow-y-auto overscroll-contain px-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0, ease: EASE_PREMIUM }}
              >
                <button
                  onClick={() => setServicesOpen((v) => !v)}
                  aria-expanded={servicesOpen}
                  aria-controls={`${menuId}-services`}
                  className="flex w-full items-center justify-between py-3 text-2xl font-medium text-[var(--color-heading)]"
                >
                  Services
                  <ChevronDown className={`h-5 w-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      id={`${menuId}-services`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                      className="overflow-hidden pl-4"
                    >
                      {navLinks.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={close}
                          className="block py-2 text-base text-[var(--color-body)]"
                        >
                          {service.label}
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        onClick={close}
                        className="block py-2 text-base font-medium text-[var(--color-accent-solid)]"
                      >
                        View all services →
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: EASE_PREMIUM }}
              >
                <button
                  onClick={() => setIndustriesOpen((v) => !v)}
                  aria-expanded={industriesOpen}
                  aria-controls={`${menuId}-industries`}
                  className="flex w-full items-center justify-between py-3 text-2xl font-medium text-[var(--color-heading)]"
                >
                  Industries
                  <ChevronDown className={`h-5 w-5 transition-transform ${industriesOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {industriesOpen && (
                    <motion.div
                      id={`${menuId}-industries`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                      className="overflow-hidden pl-4"
                    >
                      {featuredIndustries.map((industry) => (
                        <Link
                          key={industry.slug}
                          href={`/industries/${industry.slug}`}
                          onClick={close}
                          className="block py-2 text-base text-[var(--color-body)]"
                        >
                          {industry.name}
                        </Link>
                      ))}
                      <Link
                        href="/industries"
                        onClick={close}
                        className="block py-2 text-base font-medium text-[var(--color-accent-solid)]"
                      >
                        View all industries →
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EASE_PREMIUM }}
              >
                <button
                  onClick={() => setRegionsOpen((v) => !v)}
                  aria-expanded={regionsOpen}
                  aria-controls={`${menuId}-regions`}
                  className="flex w-full items-center justify-between py-3 text-2xl font-medium text-[var(--color-heading)]"
                >
                  Regions
                  <ChevronDown className={`h-5 w-5 transition-transform ${regionsOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {regionsOpen && (
                    <motion.div
                      id={`${menuId}-regions`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_PREMIUM }}
                      className="overflow-hidden pl-4"
                    >
                      {featuredRegions.map((region) => (
                        <Link
                          key={region.slug}
                          href={`/regions/${region.slug}`}
                          onClick={close}
                          className="block py-2 text-base text-[var(--color-body)]"
                        >
                          {region.name}
                        </Link>
                      ))}
                      <Link
                        href="/regions"
                        onClick={close}
                        className="block py-2 text-base font-medium text-[var(--color-accent-solid)]"
                      >
                        View all regions →
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {secondaryNavLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 * (3 + i), ease: EASE_PREMIUM }}
                >
                  <Link
                    href={link.href}
                    onClick={close}
                    className="block py-3 text-2xl font-medium text-[var(--color-heading)]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="px-6 pb-10">
              <button
                onClick={() => {
                  close();
                  openLeadForm();
                }}
                className="btn-primary w-full justify-center"
              >
                {siteConfig.ctaLabel}
              </button>
            </div>
          </motion.div>
        )}
    </AnimatePresence>
  );

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={menuId}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white/70"
      >
        <Menu className="h-5 w-5 text-[var(--color-heading)]" />
      </button>

      {mounted ? createPortal(overlay, document.body) : null}
    </div>
  );
}
