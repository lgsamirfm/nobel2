"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Quote, ArrowLeft } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const HIGHLIGHTS = [
  "تیم تخصصی و باتجربه در حوزه پوست و زیبایی",
  "استفاده از دستگاه‌های روز و مواد باکیفیت اورجینال",
  "طراحی برنامه درمانی شخصی‌سازی‌شده برای هر مراجع",
  "رعایت کامل اصول بهداشتی و ایمنی درمان",
];

export function About() {
  const reduce = useReducedMotion();
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob right-[-8rem] top-10 h-80 w-80 bg-champagne/60" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Portrait (RTL: right) */}
        <Reveal direction="right" className="order-1 lg:order-none">
          <div className="relative mx-auto w-full max-w-md sm:max-w-lg">
            {/* Decorative ring behind */}
            <div
              aria-hidden
              className="absolute -right-6 -top-6 h-40 w-40 rounded-full border border-gold/30"
            />
            <div
              aria-hidden
              className="absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-champagne/50 blur-md"
            />
            <svg aria-hidden className="absolute -left-10 top-1/3 h-24 w-24 animate-spin-slow text-gold/25" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" />
            </svg>

            <motion.div
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border-4 border-[var(--frame)] shadow-soft-lg"
            >
              <img
                src="/images/about-owner.png"
                alt="پرتره بنیان‌گذار و مدیر کلینیک زیبایی نوبل"
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/15 via-transparent to-transparent" />
            </motion.div>

            {/* Floating quote card — solid box for readability */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="absolute -bottom-6 right-6 max-w-[16rem] rounded-2xl border border-border bg-card p-5 shadow-soft-lg sm:right-10"
            >
              <span className="flex items-center gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold/12 text-gold">
                  <Quote className="h-4 w-4" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  جمله کلینیک
                </span>
              </span>
              <p className="mt-3 text-sm leading-loose text-foreground">
                زیبایی واقعی، از سلامتِ پوست و اعتمادِ نفس آغاز می‌شود.
              </p>
            </motion.div>

            {/* Floating stat */}
            <motion.div
              animate={reduce ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
              className="absolute -left-3 top-8 hidden rounded-2xl bg-card px-4 py-3 text-center shadow-soft sm:block"
            >
              <span className="block font-serif text-2xl font-semibold text-gold">۹۸٪</span>
              <span className="text-[11px] text-muted-foreground">رضایت مراجعین</span>
            </motion.div>
          </div>
        </Reveal>

        {/* Text (RTL: left) */}
        <div className="flex flex-col items-start text-right">
          <SectionHeading
            align="start"
            eyebrow="درباره کلینیک نوبل"
            title="جایی که علم و هنر، زیبایی را می‌آفرینند"
          />

          <Reveal delay={0.2}>
            <p className="mt-6 text-base leading-loose text-muted-foreground sm:text-lg">
              کلینیک زیبایی نوبل با هدف ارائه‌ی خدمات تخصصی و استاندارد در حوزه‌ی پوست و
              زیبایی تأسیس شد. ما باور داریم زیبایی، یک نسخه‌ی واحد برای همه نیست؛ بلکه
              تجربه‌ای است که باید متناسب با ویژگی‌های منحصربه‌فردِ هر فرد طراحی شود.
            </p>
          </Reveal>

          <Reveal delay={0.28}>
            <p className="mt-4 text-base leading-loose text-muted-foreground sm:text-lg">
              تیم متخصص ما با ترکیبِ دانش روزِ پزشکی زیبایی و هنرِ ظریفِ زیباسازی،
              نتایجی طبیعی، ماندگار و هماهنگ با چهره‌ی شما خلق می‌کند. آرامش، اعتماد و
              شفافیت در تمام مراحلِ مراجعه‌ی شما، اولویتِ ماست.
            </p>
          </Reveal>

          <Reveal delay={0.36}>
            <ul className="mt-8 grid w-full gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card/60 p-4">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground">{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.44}>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-cream shadow-soft transition-transform hover:scale-[1.03] active:scale-95 dark:bg-gradient-to-l dark:from-gold dark:to-golddark dark:text-ink"
              >
                آشنایی بیشتر با ما
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </Link>
              <button
                onClick={() => handleNav("#treatments")}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-gold/50 hover:text-gold"
              >
                مشاهده خدمات
              </button>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-serif text-3xl font-semibold text-foreground">+۱۲</p>
                  <p className="text-xs text-muted-foreground">سال تجربه تخصصی</p>
                </div>
                <span className="h-10 w-px bg-border" />
                <div className="text-right">
                  <p className="font-serif text-3xl font-semibold text-foreground">۱۰</p>
                  <p className="text-xs text-muted-foreground">خدمت تخصصی پوست</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
