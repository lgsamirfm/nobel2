"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Sparkles, Star, Gem } from "lucide-react";
import { Reveal } from "./reveal";

const STATS = [
  { value: "+۱۲", label: "سال تجربه" },
  { value: "+۵۰۰۰", label: "مراجع راضی" },
  { value: "۱۰", label: "خدمت تخصصی" },
];

// ✏️ Trust marquee items — add as many as you like, the loop stays seamless.
const MARQUEE_ITEMS = [
  "لیزر تخصصی موهای زائد",
  "جوانسازی پیشرفته پوست",
  "پاکسازی عمقی پوست",
  "بوتاکس و فیلر طبیعی",
  "مزوتراپی و مزوژل",
  "هایفوتراپی لیفتینگ",
];

export function Hero() {
  const reduce = useReducedMotion();

  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      {/* Decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob left-[-6rem] top-10 h-80 w-80 bg-champagne" />
        <div className="blob right-[-4rem] top-40 h-72 w-72 bg-blush" />
        <div className="blob left-1/3 bottom-0 h-64 w-64 bg-sand/70" />
        <svg className="absolute right-10 top-24 h-40 w-40 animate-spin-slow text-gold/20" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" />
        </svg>
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* Text column (RTL: right) */}
        <div className="flex flex-col items-start text-right">
          {/* <Reveal direction="none">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-golddark backdrop-blur">
              <Gem className="h-3.5 w-3.5 text-gold" />
              تنها مرکز کربن تراپی در لار
            </span>
          </Reveal> */}

          <Reveal delay={0.1}>
            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.18] text-foreground sm:text-5xl lg:text-6xl">
              کلینیک زیبایی نوبل <span className="text-gold-gradient">لار</span>
              <br />
              با ظرافتی ماندگار و طبیعی
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-base leading-loose text-muted-foreground sm:text-lg">
              در کلینیک زیبایی نوبل لار، با ترکیبِ دانش تخصصی و هنر، زیباییِ منحصربه‌فردِ شما را بنا بر
              اصولی علمی و طبیعی خلق می‌کنیم. تجربه‌ای آرام، حرفه‌ای و نتایجی که خودش را نشان می‌دهد.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => handleNav("#contact")}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-cream shadow-soft transition-transform duration-300 hover:scale-[1.03] active:scale-95 dark:bg-gradient-to-l dark:from-gold dark:to-golddark dark:text-ink"
              >
                <span className="relative z-10">رزرو مشاوره</span>
                <ArrowLeft className="relative z-10 h-4 w-4 transition-transform group-hover:-translate-x-1" />
                <span className="absolute inset-0 -translate-x-full bg-cream/15 transition-transform duration-700 group-hover:translate-x-full dark:bg-ink/15" />
              </button>
              {/* <Link
                href="/services/carbon-therapy"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-gold to-golddark px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-transform duration-300 hover:scale-[1.03]"
              >
                <Gem className="h-4 w-4" />
                کربن تراپی
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </Link> */}
              <button
                onClick={() => handleNav("#treatments")}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-gold/50 hover:text-gold"
              >
                مشاهده خدمات
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <dl className="mt-12 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-border/70 pt-8">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <dt className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">{s.value}</dt>
                  <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Image collage (RTL: left) */}
        <Reveal direction="left" duration={1} className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md sm:max-w-lg right-5">
            {/* Decorative dashed ring */}
            <svg
              aria-hidden
              className="absolute -right-6 -top-6 h-24 w-24 animate-spin-slow text-gold/30"
              viewBox="0 0 100 100"
            >
              <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
            </svg>

            {/* Main portrait */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 top-0 h-[88%] w-[78%] overflow-hidden rounded-[2rem] border-4 border-[var(--frame)] shadow-soft-lg"
            >
              <img
                src="/images/hero-main.png"
                alt="پرتره زیبایی مدل کلینیک نوبل با پوست درخشان"
                className="h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </motion.div>

            {/* Small overlap top-left */}
            <motion.div
              animate={reduce ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute left-0 top-6 h-32 w-28 overflow-hidden rounded-2xl border-4 border-[var(--frame)] shadow-soft sm:h-40 sm:w-36"
            >
              <img
                src="/images/hero-1.png"
                alt="نمایش نزدیک پوست درخشان و آبرسانی شده"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </motion.div>

            {/* Small overlap bottom-left */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-6 left-4 h-36 w-32 overflow-hidden rounded-2xl border-4 border-[var(--frame)] shadow-soft sm:h-44 sm:w-40"
            >
              <img
                src="/images/hero-2.png"
                alt="ماساژ و فیشیال آرامش‌بخش در کلینیک نوبل"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </motion.div>

            {/* Small overlap middle-right */}
            <motion.div
              animate={reduce ? undefined : { y: [0, 15, 0] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              className="absolute -right-7 top-1/2 h-28 w-24 -translate-y-1/2 overflow-hidden rounded-2xl border-4 border-[var(--frame)] shadow-soft sm:h-36 sm:w-32"
            >
              <img
                src="/images/ba-facial-after.png"
                alt="کربن تراپی منحصربه‌فرد کلینیک نوبل لار"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </motion.div>
            

            {/* Floating rating card */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="glass absolute bottom-0 right-2 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-soft sm:right-6"
            >
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <span className="mt-0.5 text-xs font-medium text-foreground">۴.۹ از ۵ امتیاز</span>
              </div>
              <span className="h-9 w-px bg-border" />
              <div className="text-center">
                <span className="block font-serif text-xl font-semibold text-foreground">+۵۰۰۰</span>
                <span className="text-[10px] text-muted-foreground">مراجع راضی</span>
              </div>
            </motion.div>

            {/* Floating experience badge */}
            <motion.div
              animate={reduce ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute -left-2 top-1/2 hidden -translate-y-1/2 items-center gap-2 rounded-2xl bg-gradient-to-br from-gold to-golddark px-4 py-3 text-ink shadow-glow sm:flex"
            >
              <span className="font-serif text-2xl font-semibold">+۱۲</span>
              <span className="text-xs leading-tight">سال<br />تجربه</span>
            </motion.div>
          </div>
        </Reveal>
      </div>

      {/* Trust marquee — seamless infinite loop.
          ✏️ To add more entries, just append to MARQUEE_ITEMS below.
             The loop stays seamless and never shows an empty gap. */}
      <div
        dir="ltr"
        className="relative mt-16 overflow-hidden border-y border-border/60 bg-card/40 py-4 lg:mt-20"
      >
        {/* dir="ltr" is intentional: the marquee must lay out left-to-right so
            the translateX(-50%) loop scrolls seamlessly. Persian text inside
            each item still renders correctly. */}
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, dup) => (
            <div key={dup} className="marquee-group" aria-hidden={dup > 0}>
              {MARQUEE_ITEMS.map((t) => (
                <span
                  key={t + dup}
                  className="flex items-center gap-3 whitespace-nowrap text-sm font-medium text-muted-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
