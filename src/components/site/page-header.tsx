"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Home, Users, Sparkles, Images, HelpCircle, Phone, ChevronLeft } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { ThemeToggle } from "./theme-toggle";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV: NavItem[] = [
  { label: "خانه", href: "/", icon: Home },
  { label: "درباره ما", href: "/about", icon: Users },
  { label: "خدمات", href: "/#treatments", icon: Sparkles },
  { label: "نمونه نتایج", href: "/#results", icon: Images },
  { label: "سوالات متداول", href: "/#faq", icon: HelpCircle },
  { label: "تماس با ما", href: "/#contact", icon: Phone },
];

/**
 * Compact sticky header for inner pages.
 * Always has a solid background (so it looks good over non-hero content)
 * and a back-to-home logo + nav + theme toggle + mobile drawer.
 */
export function PageHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-background/85 shadow-soft backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" aria-label="نوبل - خانه" className="transition-opacity hover:opacity-80">
            <BrandLogo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="ناوبری اصلی">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative rounded-full px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-gold"
              >
                {item.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-px origin-center scale-x-0 bg-gold/70 transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="group relative hidden overflow-hidden rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-cream shadow-soft transition-transform duration-300 hover:scale-[1.03] active:scale-95 dark:bg-gradient-to-l dark:from-gold dark:to-golddark dark:text-ink sm:inline-flex"
            >
              <span className="relative z-10">رزرو مشاوره</span>
              <span className="absolute inset-0 -translate-x-full bg-cream/15 transition-transform duration-700 group-hover:translate-x-full dark:bg-ink/15" />
            </Link>

            <button
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:bg-card lg:hidden"
              aria-label="باز کردن منو"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 z-[70] flex w-[86%] max-w-sm flex-col bg-background shadow-soft-lg lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="منوی موبایل"
            >
              <div className="flex items-center justify-between border-b border-border/70 px-6 py-5">
                <BrandLogo />
                <button
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/70 text-foreground transition-colors hover:bg-card"
                  aria-label="بستن منو"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1 px-4 py-6" aria-label="ناوبری موبایل">
                {NAV.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-right text-lg font-medium text-foreground transition-colors hover:bg-card hover:text-gold"
                    >
                      <span className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/12 text-gold transition-colors duration-700 ease-out group-hover:bg-gold group-hover:text-cream">
                          <item.icon className="h-[18px] w-[18px]" />
                        </span>
                        {item.label}
                      </span>
                      <ChevronLeft className="h-5 w-5 text-muted-foreground/60 transition-all duration-700 ease-out group-hover:-translate-x-1 group-hover:text-gold" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto border-t border-border/70 px-6 py-6">
                <a
                  href="tel:+982112345678"
                  className="flex items-center justify-center gap-2 rounded-full border border-border bg-card/70 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  ۰۲۱-۱۲۳۴۵۶۷۸
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
