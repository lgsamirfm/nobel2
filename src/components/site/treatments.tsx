"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { SERVICES } from "@/lib/services";

export function Treatments() {
  return (
    <section id="treatments" className="relative overflow-hidden bg-secondary/60 py-20 sm:py-28 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob left-[-6rem] top-1/4 h-72 w-72 bg-champagne/50" />
        <div className="blob right-[-6rem] bottom-10 h-80 w-80 bg-blush/60" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="خدمات تخصصی"
          title="خدمات نوبل برای زیباییِ شما"
          subtitle="مجموعه‌ای کامل از خدمات تخصصی پوست و زیبایی، با رویکردی علمی و هنری برای نتایجی طبیعی و ماندگار."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.08} amount={0.1}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft"
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-70" />
                  <span className="absolute right-3 top-3 rounded-full bg-card/85 px-3 py-1 text-[11px] font-semibold text-golddark backdrop-blur">
                    {s.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl font-semibold text-foreground">{s.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{s.short}</p>
                  <Link
                    href={`/services/${s.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold transition-colors hover:text-golddark"
                  >
                    توضیحات بیشتر
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}