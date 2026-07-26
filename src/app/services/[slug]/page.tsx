import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock, Calendar, Sparkles, Layers } from "lucide-react";
import { PageHeader } from "@/components/site/page-header";
import { Footer } from "@/components/site/footer";
import { CtaBand } from "@/components/site/cta-band";
import { Reveal } from "@/components/site/reveal";
import { SERVICES, getService } from "@/lib/services";

const SITE_URL = "https://novin-beauty.ir";

/** Pre-render a page for every service at build time (SEO + speed). */
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

/** Unique title + meta description per service. */
export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const service = getService(slug);
    if (!service) {
      return { title: "خدمت یافت نشد" };
    }
    const title = `${service.name} در لار`;
    const fullTitle = `${service.name} در کلینیک نوبل لار`;
    return {
      title,
      description: service.metaDescription,
      alternates: { canonical: `${SITE_URL}/services/${service.slug}` },
      openGraph: {
        title: fullTitle,
        description: service.metaDescription,
        url: `${SITE_URL}/services/${service.slug}`,
        type: "website",
        images: [{ url: service.image, width: 1024, height: 1024, alt: service.name }],
      },
      twitter: {
        card: "summary_large_image",
        title: fullTitle,
        description: service.metaDescription,
        images: [service.image],
      },
    };
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.name,
    description: service.metaDescription,
    url: `${SITE_URL}/services/${service.slug}`,
    image: `${SITE_URL}${service.image}`,
    procedureType: "Cosmetic",
    howPerformed: service.howItWorks.join(" "),
    bodyLocation: "Face / Skin",
    preparation: service.aftercare.join(" "),
    provider: {
      "@type": "MedicalClinic",
      name: "کلینیک زیبایی نوبل",
      url: SITE_URL,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "خانه", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "خدمات", item: `${SITE_URL}/#treatments` },
        { "@type": "ListItem", position: 3, name: service.name, item: `${SITE_URL}/services/${service.slug}` },
      ],
    },
  };

  const STATS = [
    { icon: Calendar, label: "تعداد جلسات", value: service.sessions },
    { icon: Clock, label: "مدت هر جلسه", value: service.duration },
    { icon: Sparkles, label: "ماندگاری", value: service.longevity },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="flex-1 pt-[72px]">
        {/* Breadcrumb */}
        <nav aria-label="مسیر" className="mx-auto max-w-7xl px-5 pt-6 sm:px-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <li>
              <Link href="/" className="transition-colors hover:text-gold">
                خانه
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/#treatments" className="transition-colors hover:text-gold">
                خدمات
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="font-medium text-foreground">{service.name}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="blob left-[-6rem] top-10 h-80 w-80 bg-champagne/60" />
            <div className="blob right-[-6rem] bottom-0 h-72 w-72 bg-blush/50" />
          </div>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start text-right">
              <Reveal direction="none">
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-golddark backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {service.tag}
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="mt-5 font-serif text-3xl font-semibold leading-[1.2] text-foreground sm:text-4xl lg:text-[2.7rem]">
                  {service.name} آقایان و خانم‌ها در کلینیک نوبل لار
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-5 max-w-xl text-base leading-loose text-muted-foreground sm:text-lg">
                  {service.intro}
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/#contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-cream shadow-soft transition-transform hover:scale-[1.03] active:scale-95 dark:bg-gradient-to-l dark:from-gold dark:to-golddark dark:text-ink"
                  >
                    رزرو مشاوره
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                  </Link>
                  <Link
                    href="/#results"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-gold/50 hover:text-gold"
                  >
                    مشاهده نمونه نتایج
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal direction="left" duration={1}>
              <div className="relative mx-auto aspect-square w-full max-w-md">
                <div aria-hidden className="absolute -right-5 -top-5 h-32 w-32 rounded-full border border-gold/30" />
                <div className="relative h-full w-full overflow-hidden rounded-[2rem] border-4 border-[var(--frame)] shadow-soft-lg">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="h-full w-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Stats */}
        <section className="pb-8">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Reveal>
              <dl className="grid grid-cols-1 gap-4 rounded-3xl border border-border/70 bg-card p-6 shadow-soft sm:grid-cols-3 sm:p-8">
                {STATS.map((s) => (
                  <div key={s.label} className="flex items-center gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold/12 text-gold">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <dt className="text-xs text-muted-foreground">{s.label}</dt>
                      <dd className="font-serif text-lg font-semibold text-foreground">{s.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* How it works + benefits */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
            <Reveal amount={0.1}>
              <div className="rounded-3xl border border-border/70 bg-card p-7 shadow-soft sm:p-8">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  <Layers className="h-4 w-4" />
                  روند درمان
                </span>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-foreground">چگونه انجام می‌شود؟</h2>
                <ol className="mt-6 space-y-4">
                  {service.howItWorks.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/12 font-serif text-sm font-semibold text-gold">
                        {i + 1}
                      </span>
                      <p className="pt-1 text-sm leading-relaxed text-muted-foreground">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={0.1} amount={0.1}>
              <div className="rounded-3xl border border-border/70 bg-card p-7 shadow-soft sm:p-8">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  <Sparkles className="h-4 w-4" />
                  مزایا
                </span>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-foreground">چرا {service.name}؟</h2>
                <ul className="mt-6 space-y-3">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm leading-relaxed text-foreground">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Aftercare */}
        <section className="bg-secondary/60 py-12 sm:py-16">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Reveal>
              <div className="rounded-3xl border border-border/70 bg-card p-7 shadow-soft sm:p-9">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  <Check className="h-4 w-4" />
                  مراقبت‌های پس از درمان
                </span>
                <h2 className="mt-3 font-serif text-2xl font-semibold text-foreground">چه انتظاری داشته باشید؟</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.aftercare.map((a) => (
                    <li key={a} className="flex items-start gap-3 rounded-2xl border border-border/60 bg-background/40 p-4">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-sm leading-relaxed text-foreground">{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Other services — internal linking */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="text-center">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold">
                  <span className="h-px w-7 bg-gold/50" />
                  سایر خدمات
                  <span className="h-px w-7 bg-gold/50" />
                </span>
                <h2 className="mt-4 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                  خدمات مرتبط
                </h2>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((s, i) => (
                <Reveal key={s.slug} delay={(i % 4) * 0.06} amount={0.1}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex h-full flex-col gap-3 rounded-3xl border border-border/70 bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-gold/40"
                  >
                    <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
                      <img
                        src={s.image}
                        alt={s.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{s.name}</h3>
                    <p className="flex-1 text-xs leading-relaxed text-muted-foreground line-clamp-2">{s.short}</p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold">
                      توضیحات بیشتر
                      <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <div className="mt-10 text-center">
                <Link
                  href="/#treatments"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-gold/50 hover:text-gold"
                >
                  <ArrowRight className="h-4 w-4" />
                  مشاهده همه خدمات
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        <CtaBand
          title={`آماده‌اید ${service.name} را تجربه کنید؟`}
          text="برای مشاوره تخصصی و طراحی برنامه شخصیِ درمانی با کارشناسان کلینیک نوبل در تماس باشید."
        />
      </main>

      <Footer />
    </div>
  );
}
