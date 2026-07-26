"use client";

import Link from "next/link";
import { Phone, Instagram, MapPin, ArrowUp, MessageCircle } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { SERVICES } from "@/lib/services";

// Footer quick-nav: mix of home sections and the about page
const NAV = [
  { label: "خانه", href: "/#home" },
  { label: "درباره ما", href: "/about" },
  { label: "خدمات", href: "/#treatments" },
  { label: "نمونه نتایج", href: "/#results" },
  { label: "سوالات متداول", href: "/#faq" },
  { label: "تماس با ما", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border/70 bg-secondary/70">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob left-[-6rem] -top-10 h-64 w-64 bg-champagne/40" />
        <div className="blob right-[-6rem] bottom-0 h-72 w-72 bg-blush/40" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          {/* Brand */}
          <div className="flex flex-col">
            <BrandLogo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              کلینیک تخصصی پوست و زیبایی نوبل جایی که علم و هنر در خدمت زیباییِ طبیعی و
              ماندگارِ شماست.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com/noble_clinic_lar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام کلینیک نوبل"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:bg-gold hover:text-cream"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/09175494749"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساپ کلینیک نوبل"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:bg-gold hover:text-cream"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="tel:07152255434"
                aria-label="تماس با کلینیک نوبل"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-gold hover:bg-gold hover:text-cream"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick nav */}
          <nav className="flex flex-col" aria-label="ناوبری فوتر">
            <h3 className="font-serif text-base font-semibold text-foreground">دسترسی سریع</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services — links to each service page */}
          <nav className="flex flex-col" aria-label="خدمات">
            <h3 className="font-serif text-base font-semibold text-foreground">خدمات ما</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-right text-sm text-muted-foreground transition-colors hover:text-gold"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="flex flex-col">
            <h3 className="font-serif text-base font-semibold text-foreground">اطلاعات تماس</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>لار، شهر جدید، دوازده متری هلال احمر، بلوک اول، ساختمان دنا، طبقه اول، واحد ۴</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <a href="tel:07152255434" className="transition-colors hover:text-gold" dir="ltr">
                  ۰۷۱۵۲۲۵۵۴۳۴
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold" />
                <a href="https://wa.me/9175494749" className="transition-colors hover:text-gold" dir="ltr">
                  ۰۹۱۷۵۴۹۴۷۴۹
                </a>
              </li>
            </ul>
            <div className="mt-5 rounded-2xl border border-border/70 bg-card/60 px-4 py-3 text-xs text-muted-foreground">
              شنبه تا چهارشنبه: ۹ تا ۲۰ — پنجشنبه: ۹ تا ۱۸
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} کلینیک زیبایی نوبل — تمامی حقوق محفوظ است.
          </p>
          <p className="text-xs text-muted-foreground">
            طراحی با عشق برای زیباییِ شما
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="بازگشت به بالا"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-gold transition-colors hover:bg-gold hover:text-cream"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
