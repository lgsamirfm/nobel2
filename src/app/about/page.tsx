import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, Sparkles, Shield, HeartHandshake, Award } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Footer } from "@/components/site/footer";
import { CtaBand } from "@/components/site/cta-band";
import { Reveal } from "@/components/site/reveal";
import { SERVICES } from "@/lib/services";

const SITE_URL = "https://novin-beauty.ir";

export const metadata: Metadata = {
  title: "درباره ما — داستان و تیم متخصص",
  description:
    "با کلینیک زیبایی نوبل لار آشنا شوید؛ بیش از ۱۲ سال تجربه تخصصی در خدمات پوست و زیبایی در لار، تیمی متخصص و رویکردی علمی و هنری برای نتایجی طبیعی و ماندگار.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "درباره کلینیک زیبایی نوبل لار — داستان، ماموریت و تیم متخصص",
    description:
      "بیش از ۱۲ سال تجربه تخصصی در خدمات پوست و زیبایی در لار با رویکردی علمی و هنری برای نتایجی طبیعی و ماندگار.",
    url: `${SITE_URL}/about`,
    type: "website",
    images: [{ url: "/images/about-owner.png", width: 768, height: 1344, alt: "کلینیک زیبایی نوبل" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "درباره کلینیک زیبایی نوبل",
    description: "بیش از ۱۲ سال تجربه تخصصی در خدمات پوست و زیبایی.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "درباره کلینیک زیبایی نوبل",
  url: `${SITE_URL}/about`,
  isPartOf: {
    "@type": "MedicalClinic",
    name: "کلینیک زیبایی نوبل",
    url: SITE_URL,
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "خانه", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "درباره ما", item: `${SITE_URL}/about` },
    ],
  },
};

const VALUES = [
  {
    icon: Award,
    title: "تخصص و تجربه",
    text: "تیمی از پزشکان و متخصصان پوست با سال‌ها تجربه و آموزش‌های مداوم، در کنار شما هستند.",
  },
  {
    icon: Shield,
    title: "ایمنی و استاندارد",
    text: "رعایت کامل اصول بهداشتی، استفاده از دستگاه‌های روز و مواد اورجینال، اولویت ماست.",
  },
  {
    icon: HeartHandshake,
    title: "رویکرد انسانی",
    text: "به هر مراجع به‌عنوان یک انحصار نگاه می‌کنیم؛ برنامه درمانی، شخصی‌سازی‌شده برای شماست.",
  },
  {
    icon: Sparkles,
    title: "نتایج طبیعی",
    text: "هدف ما زیباییِ اغراق‌آمیز نیست؛ بلکه بازتاب طبیعیِ سلامت و جوانیِ شماست.",
  },
];

const TIMELINE = [
  { year: "۱۳۹۱", title: "آغاز مسیر", text: "کلینیک نوبل با چشم‌اندازی نوبل از زیباییِ علمی تأسیس شد." },
  { year: "۱۳۹۵", title: "گسترش خدمات", text: "افزودن دستگاه‌های لیزر پیشرفته و خدمات جوانسازی تخصصی." },
  { year: "۱۳۹۸", title: "تیم متخصص", text: "پیوستن پزشکان متخصص پوست و زیبایی به تیم نوبل." },
  { year: "۱۴۰۲", title: "اعتماد هزاران مراجع", text: "بیش از ۵۰۰۰ مراجع راضی و نتایجی که خودش را نشان داد." },
];

const STATS = [
  { value: "+۱۲", label: "سال تجربه تخصصی" },
  { value: "+۵۰۰۰", label: "مراجع راضی" },
  { value: "۱۰", label: "خدمت تخصصی" },
  { value: "۹۸٪", label: "رضایت مراجعین" },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="flex-1 pt-[72px]">
        {/* Hero */}
        <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="blob right-[-6rem] top-10 h-80 w-80 bg-champagne/60" />
            <div className="blob left-[-6rem] bottom-0 h-72 w-72 bg-blush/50" />
          </div>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start text-right">
              <Reveal direction="none">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-golddark backdrop-blur">
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                  درباره کلینیک نوبل
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.18] text-foreground sm:text-5xl">
                  کلینیک زیبایی نوبل <span className="text-gold-gradient">لار</span>
                  <br />
                  جایی که علم و هنر، زیبایی را می‌آفرینند
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-xl text-base leading-loose text-muted-foreground sm:text-lg">
                  کلینیک زیبایی نوبل با هدف ارائه‌ی خدمات تخصصی و استاندارد در حوزه‌ی پوست و
                  زیبایی تأسیس شد. ما باور داریم زیبایی، یک نسخه‌ی واحد برای همه نیست؛ بلکه
                  تجربه‌ای است که باید متناسب با ویژگی‌های منحصربه‌فردِ هر فرد طراحی شود.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/#treatments"
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-cream shadow-soft transition-transform hover:scale-[1.03] active:scale-95 dark:bg-gradient-to-l dark:from-gold dark:to-golddark dark:text-ink"
                  >
                    مشاهده خدمات ما
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    تماس با ما
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal direction="left" duration={1} className="relative">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-md sm:max-w-lg">
                <div aria-hidden className="absolute -right-6 -top-6 h-40 w-40 rounded-full border border-gold/30" />
                <svg aria-hidden className="absolute -left-10 top-1/3 h-24 w-24 animate-spin-slow text-gold/25" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 6" />
                </svg>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border-4 border-[var(--frame)] shadow-soft-lg">
                  <img
                    src="/images/about-owner.png"
                    alt="بنیان‌گذار و مدیر کلینیک زیبایی نوبل"
                    className="h-full w-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Story */}
        <section className="relative py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                <span className="h-px w-7 bg-gold/50" />
                داستان ما
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-snug text-foreground sm:text-4xl">
                از یک ایده تا اعتمادِ هزاران مراجع
              </h2>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-6 space-y-5 text-base leading-loose text-muted-foreground sm:text-lg">
                <p>
                  کلینیک نوبل در سال ۱۳۹۱ با یک باور ساده آغاز شد: زیبایی واقعی، نتیجه‌ی سلامت،
                  علم و هنر است — نه روندهای زودگذر یا اغراق‌آمیز. ما خواستیم فضایی بسازیم که در
                  آن، هر مراجع با آرامش و اطمینان، نسخه‌ی زیبای خودش را کشف کند.
                </p>
                <p>
                  در طول این سال‌ها، با سرمایه‌گذاری مستمر در دانش، دستگاه‌های روز و آموزشِ تیم،
                  نوبل را به یکی از مورداعتمادترین کلینیک‌های زیبایی تبدیل کردیم. امروز با افتخار
                  بیش از ۵۰۰۰ مراجع راضی را در مسیر زیبایی همراهی کرده‌ایم.
                </p>
                <p>
                  اما برای ما، هر مراجع، یک دنیای جدید است. ما به دنبال این هستیم که نه تنها
                  بهترین نتیجه را به شما ارائه دهیم، بلکه تجربه‌ای آرام، شفاف و انسانی را برایتان
                  خلق کنیم.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8 sm:py-12">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <dl className="grid grid-cols-2 gap-6 rounded-3xl border border-border/70 bg-card p-8 shadow-soft sm:grid-cols-4 sm:p-10">
                {STATS.map((s) => (
                  <div key={s.label} className="text-center">
                    <dt className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">{s.value}</dt>
                    <dd className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Mission & values */}
        <section className="relative py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="text-center">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                  <span className="h-px w-7 bg-gold/50" />
                  ماموریت و ارزش‌ها
                  <span className="h-px w-7 bg-gold/50" />
                </span>
                <h2 className="mt-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                  ارزش‌هایی که نوبل را نوبل می‌کند
                </h2>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={(i % 4) * 0.08} amount={0.1}>
                  <article className="flex h-full flex-col gap-4 rounded-3xl border border-border/70 bg-card p-6 shadow-soft">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/12 text-gold">
                      <v.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{v.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{v.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="relative bg-secondary/60 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Reveal>
              <div className="text-center">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                  <span className="h-px w-7 bg-gold/50" />
                  مسیر نوبل
                  <span className="h-px w-7 bg-gold/50" />
                </span>
                <h2 className="mt-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                  نقطه‌عطف‌های مسیر ما
                </h2>
              </div>
            </Reveal>
            <ol className="mt-12 space-y-8">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.06} amount={0.1}>
                  <li className="relative flex gap-6 rounded-3xl border border-border/70 bg-card p-6 shadow-soft">
                    <div className="flex flex-col items-center">
                      <span className="font-serif text-lg font-semibold text-gold">{t.year}</span>
                      <span className="mt-2 h-full w-px bg-border last:hidden" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-foreground">{t.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Services overview — internal links */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="text-center">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                  <span className="h-px w-7 bg-gold/50" />
                  خدمات تخصصی
                  <span className="h-px w-7 bg-gold/50" />
                </span>
                <h2 className="mt-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                  آشنایی با خدمات نوبل
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  برای مشاهده‌ی جزئیات کامل هر خدمت، روی آن کلیک کنید.
                </p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {SERVICES.map((s, i) => (
                <Reveal key={s.slug} delay={(i % 5) * 0.05} amount={0.05}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex h-full flex-col gap-2 rounded-2xl border border-border/70 bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold/12 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-cream">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <h3 className="mt-1 font-serif text-base font-semibold text-foreground">{s.name}</h3>
                    <p className="flex-1 text-xs leading-relaxed text-muted-foreground line-clamp-2">{s.short}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-gold">
                      توضیحات بیشتر
                      <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CtaBand />
      </main>

      <Footer />
    </div>
  );
}
