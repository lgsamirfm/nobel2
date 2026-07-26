"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

interface QA {
  q: string;
  a: string;
}

const FAQS: QA[] = [
  {
    q: "آیا درمان‌های زیبایی درد دارند؟",
    a: "بیشتر درمان‌های ما با کمترین میزان درد همراه هستند. برای حساسیت‌زاترین روش‌ها مانند لیزر یا تزریق، از کرم‌های بی‌حسی موضعی استفاده می‌کنیم تا تجربه‌ای راحت و بدون استرس داشته باشید. سطح ناراحتی به نوع درمان و آستانه درد شما بستگی دارد که پیش از شروع، کامل توضیح داده می‌شود.",
  },
  {
    q: "برای هر درمان چند جلسه نیاز است؟",
    a: "تعداد جلسات به نوع درمان، وضعیت پوست و هدف نهایی شما بستگی دارد. برای مثال لیزر موهای زائد معمولاً ۶ الی ۸ جلسه نیاز دارد، در حالی که بوتاکس و فیلر تک‌جلسه‌ای هستند. در جلسه مشاوره، تعداد جلسات پیشنهادی و زمان‌بندی دقیق را برایتان مشخص می‌کنیم.",
  },
  {
    q: "ماندگاری نتایج چقدر است؟",
    a: "ماندگاری نتایج متفاوت است؛ بوتاکس به‌طور میانگین ۴ تا ۶ ماه، فیلر ۶ تا ۱۸ ماه و نتایج جوانسازی و لیزر می‌تواند با رعایت مراقبت‌های پس از درمان، طولانی‌مدت باشد. ما توصیه‌های تخصصی برای حفظ نتایج را در اختیار شما قرار می‌دهیم.",
  },
  {
    q: "آیا پس از درمان نیاز به مراقبت خاصی است؟",
    a: "بله، برخی درمان‌ها مراقبت‌های ساده‌ای مانند پرهیز از آفتاب مستقیم، استفاده از ضدآفتاب و خودداری از فعالیت‌های سنگین در ۲۴ الی ۴۸ ساعت نخست را نیاز دارند. تمام دستورالعمل‌های مراقبتی به‌صورت شفاف و کتبی به شما ارائه می‌شود.",
  },
  {
    q: "چه افرادی مناسب این خدمات هستند؟",
    a: "افراد بالای ۱۸ سال با پوست سالم که به دنبال بهبود کیفیت پوست، رفع مشکلات زیبایی یا جوانسازی طبیعی هستند، کاندیدای مناسبی محسوب می‌شوند. در جلسه مشاوره، وضعیت پوست شما ارزیابی و مناسب‌ترین برنامه درمانی پیشنهاد می‌گردد.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-secondary/60 py-20 sm:py-28 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob right-[-6rem] top-10 h-72 w-72 bg-champagne/50" />
      </div>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="سوالات متداول"
          title="پاسخ به پرسش‌های پرتکرار شما"
          subtitle="هر آنچه باید پیش از مراجعه بدانید. در صورت نیاز به راهنمایی بیشتر، کارشناسان ما در کنار شما هستند."
        />

        <div className="mt-12 flex flex-col gap-4">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.06} amount={0.1}>
                <div
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-card transition-colors duration-300",
                    isOpen ? "border-gold/40 shadow-soft" : "border-border/70 hover:border-gold/30"
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-right sm:px-6"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          "font-serif text-sm font-semibold transition-colors",
                          isOpen ? "text-gold" : "text-gold/60"
                        )}
                      >
                        ۰{i + 1}
                      </span>
                      <span className="text-base font-semibold text-foreground sm:text-lg">{item.q}</span>
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen
                          ? "rotate-45 border-gold bg-gold text-cream"
                          : "border-border text-gold"
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-5 pb-6 pr-14 text-sm leading-loose text-muted-foreground sm:px-6 sm:pr-16 sm:text-base">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
