"use client";

import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { BeforeAfterSlider } from "./before-after-slider";

interface Comparison {
  title: string;
  desc: string;
  before: string;
  after: string;
  sessions: string;
}

const COMPARISONS: Comparison[] = [
  {
    title: "لیزر موهای زائد",
    desc: "رفع کامل موهای زائد پس از تکمیل دوره درمانی با لیزر پیشرفته.",
    before: "/images/ba-laser-before.png",
    after: "/images/ba-laser-after.png",
    sessions: "۶ الی ۸ جلسه",
  },
  {
    title: "فیشیال تخصصی",
    desc: "بازگشت درخشش و یکدستی پوست پس از فیشیال آبرسان و تغذیه‌ای.",
    before: "/images/ba-facial-before.png",
    after: "/images/ba-facial-after.png",
    sessions: "۴ الی ۶ جلسه",
  },
  {
    title: "بوتاکس",
    desc: "رفع چین و چروک‌های پیشانی و دور چشم با نتیجه‌ای کاملاً طبیعی.",
    before: "/images/ba-botox-before.png",
    after: "/images/ba-botox-after.png",
    sessions: "تک جلسه‌ای",
  },
  {
    title: "فیلر",
    desc: "حجم‌دهی و اصلاح فرم لب و رفع خطوط عمیق با ظاهری هماهنگ.",
    before: "/images/ba-filler-before.png",
    after: "/images/ba-filler-after.png",
    sessions: "تک جلسه‌ای",
  },
  {
    title: "جوانسازی پوست",
    desc: "رفع لک، تیرگی و عدم تقارن با برنامه جامع جوانسازی نوبل.",
    before: "/images/ba-rejuv-before.png",
    after: "/images/ba-rejuv-after.png",
    sessions: "۵ الی ۷ جلسه",
  },
];

export function Results() {
  return (
    <section id="results" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob left-[-6rem] top-1/3 h-72 w-72 bg-champagne/50" />
        <div className="blob right-[-6rem] bottom-0 h-80 w-80 bg-blush/50" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="نمونه نتایج"
          title="نتایج واقعی، شفاف و قابل مقایسه"
          subtitle="دستگیره را بکشید و تفاوت قبل و بعد از درمان را با چشمان خود ببینید. هر نتیجه، نمایانگر تعهد ما به زیبایی طبیعی است."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {COMPARISONS.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.1} amount={0.15}>
              <article className="group h-full rounded-[2rem] border border-border/70 bg-card p-4 shadow-soft transition-shadow duration-500 hover:shadow-soft-lg sm:p-5">
                <BeforeAfterSlider
                  before={c.before}
                  after={c.after}
                  beforeAlt={`قبل از درمان ${c.title}`}
                  afterAlt={`بعد از درمان ${c.title}`}
                />
                <div className="flex items-start justify-between gap-4 px-2 pt-5">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">{c.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-gold/12 px-3 py-1.5 text-[11px] font-semibold text-golddark">
                    {c.sessions}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}

          {/* CTA card to fill the grid (5 items -> 6th cell) */}
          <Reveal delay={0.1} amount={0.15}>
            <div className="flex h-full flex-col justify-center gap-4 rounded-[2rem] bg-gradient-to-br from-ink to-golddark p-8 text-cream shadow-soft-lg dark:from-gold dark:to-golddark dark:text-ink sm:p-10">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-cream/10 px-4 py-1.5 text-xs font-semibold text-gold dark:bg-ink/10">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                تجربه‌ای متفاوت
              </span>
              <h3 className="font-serif text-2xl font-semibold leading-snug sm:text-3xl">
                نتیجه‌ی زیباییِ خودتان را
                <br />
                با ما تجربه کنید
              </h3>
              <p className="text-sm leading-relaxed text-cream/75 dark:text-ink/75 sm:text-base">
                هر برنامه درمانی، متناسب با پوست و اهداف زیبایی شما طراحی می‌شود.
                برای مشاوره تخصصی و طراحی برنامه شخصی با ما در تماس باشید.
              </p>
              <button
                onClick={() => {
                  const el = document.querySelector("#contact");
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 76;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
                className="mt-2 w-fit rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95 dark:bg-ink dark:text-cream"
              >
                رزرو مشاوره تخصصی
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
