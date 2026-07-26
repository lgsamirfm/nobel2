"use client";

import { Phone, MessageCircle, Instagram, MapPin, Clock, Navigation, ExternalLink } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

/**
 * Clinic location config.
 * ✏️ Edit these to point the map at the real clinic.
 *    - `query` is what Google Maps searches for (address or name).
 *    - `coords` powers the embed (lat,lng) — find via Google Maps → right-click.
 *    - `address` is shown in the address bar.
 */
const CLINIC_LOCATION = {
  query: "لار،دوازده متری هلال احمر",
  coords: "27.6518715,54.30858", // Lar, Fars (placeholder — replace with real coords)
  address: "لار، شهر جدید، دوازده متری هلال احمر، بلوک اول، ساختمان دنا، طبقه اول، واحد ۴",
  // Public embed (no API key required)
  embedSrc: "https://maps.google.com/maps?q=27.6518715,54.30858&z=15&output=embed",
  // Opens the location in Google Maps
  mapsUrl: "https://www.google.com/maps?q=27.6518715,54.30858",
  // Opens turn-by-turn directions to the clinic
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=27.6518715,54.30858",
};

const CARDS = [
  {
    icon: Phone,
    label: "تماس تلفنی",
    value: "۰۷۱۵۲۲۵۵۴۳۴",
    sub: "شنبه تا چهارشنبه، ۹ تا ۲۰",
    href: "tel:07152255434",
  },
  {
    icon: MessageCircle,
    label: "واتساپ",
    value: "۰۹۱۷۵۴۹۴۷۴۹",
    sub: "پاسخگویی سریع و آنلاین",
    href: "https://wa.me/09175494749",
  },
  {
    icon: Instagram,
    label: "اینستاگرام",
    value: "@noble_clinic_lar",
    sub: "نمونه کارها و اخبار کلینیک",
    href: "https://instagram.com/noble_clinic_lar",
  },
  {
    icon: MapPin,
    label: "نشانی کلینیک",
    value: "لار،دوازده متری هلال احمر",
    sub: "بلوک اول، ساختمان دنا، طبقه اول، واحد ۴",
    href: "#map",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob left-[-6rem] top-1/4 h-72 w-72 bg-champagne/50" />
        <div className="blob right-[-6rem] bottom-0 h-80 w-80 bg-blush/50" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="تماس با ما"
          title="آماده‌ایم تا شما را همراهی کنیم"
          subtitle="برای رزرو مشاوره، پرسش سوال یا دریافت راهنمایی، از هر یک از راه‌های زیر با ما در ارتباط باشید."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          {/* Info cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {CARDS.map((c, i) => (
              <Reveal key={c.label} delay={(i % 2) * 0.08} amount={0.15}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col gap-3 rounded-3xl border border-border/70 bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft-lg"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/12 text-gold transition-colors group-hover:bg-gold group-hover:text-cream">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">{c.label}</p>
                    <p className="mt-1 font-serif text-lg font-semibold text-foreground" dir="ltr">
                      {c.value}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.sub}</p>
                  </div>
                </a>
              </Reveal>
            ))}

            {/* Working hours card */}
            <Reveal delay={0.16} amount={0.15}>
              <div className="flex h-full flex-col gap-3 rounded-3xl border border-border/70 bg-gradient-to-br from-secondary to-champagne/30 p-6 shadow-soft">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-card text-gold shadow-soft">
                  <Clock className="h-5 w-5" />
                </span>
                <p className="text-xs font-medium text-muted-foreground">ساعات کاری</p>
                <ul className="mt-1 space-y-1.5 text-sm text-foreground">
                  <li className="flex items-center justify-between">
                    <span>شنبه تا چهارشنبه</span>
                    <span className="font-medium" dir="ltr">۹:۰۰ — ۲۰:۰۰</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>پنجشنبه</span>
                    <span className="font-medium" dir="ltr">۹:۰۰ — ۱۸:۰۰</span>
                  </li>
                  <li className="flex items-center justify-between text-muted-foreground">
                    <span>جمعه</span>
                    <span className="font-medium">تعطیل</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Real interactive map */}
          <Reveal direction="left" amount={0.15}>
            <div
              id="map"
              className="group relative h-full min-h-[22rem] overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft"
            >
              {/* Google Maps embed — no API key needed */}
              <iframe
                title="موقعیت کلینیک زیبایی نوبل روی نقشه"
                src={CLINIC_LOCATION.embedSrc}
                className="absolute inset-0 h-full w-full"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              {/* Clickable pin overlay — opens Google Maps */}
              <a
                href={CLINIC_LOCATION.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="مشاهده موقعیت کلینیک در نقشه"
                className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              >
                <div className="relative flex flex-col items-center">
                  {/* Pulse ring — centered on the pin, behind it */}
                  <span className="absolute left-1/2 top-7 z-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-gold/30" />
                  {/* Pin circle */}
                  <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-gold to-golddark text-cream shadow-glow transition-transform duration-300 hover:scale-110">
                    <MapPin className="h-6 w-6" />
                  </span>
                  <span className="absolute top-16 whitespace-nowrap rounded-full bg-card px-4 py-1.5 text-xs font-semibold text-foreground shadow-soft">
                    کلینیک زیبایی نوبل
                  </span>
                </div>
              </a>

              {/* Bottom address bar with working مسیریابی link */}
              <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card/90 px-4 py-3 backdrop-blur">
                <a
                  href={CLINIC_LOCATION.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-gold"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-gold" />
                  <span className="truncate">{CLINIC_LOCATION.address}</span>
                </a>
                <a
                  href={CLINIC_LOCATION.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold/12 px-3 py-1 text-[11px] font-semibold text-golddark transition-colors hover:bg-gold hover:text-cream"
                >
                  <Navigation className="h-3 w-3" />
                  مسیریابی
                  <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
