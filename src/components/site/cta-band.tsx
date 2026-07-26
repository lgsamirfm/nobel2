"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "./reveal";

interface CtaBandProps {
  title?: string;
  text?: string;
}

export function CtaBand({
  title = "آماده‌اید زیباییِ خود را کشف کنید؟",
  text = "برای مشاوره تخصصی و طراحی برنامه شخصیِ درمانی با کارشناسان کلینیک نوبل در تماس باشید.",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal amount={0.2}>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-ink to-golddark p-8 text-cream shadow-soft-lg dark:from-gold dark:to-golddark dark:text-ink sm:p-12">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-0">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cream/10" />
              <div className="absolute -bottom-12 -left-8 h-48 w-48 rounded-full bg-cream/5" />
            </div>
            <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-right">
              <div className="max-w-xl">
                <h2 className="font-serif text-2xl font-semibold leading-snug sm:text-3xl">{title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-cream/80 dark:text-ink/75 sm:text-base">{text}</p>
              </div>
              <Link
                href="/#contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95 dark:bg-ink dark:text-cream"
              >
                رزرو مشاوره تخصصی
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
