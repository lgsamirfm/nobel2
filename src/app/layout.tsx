import type { Metadata } from "next";
import { Vazirmatn, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/site/theme-provider";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const SITE_URL = "https://novin-beauty.ir";
const CLINIC_CITY = "لار"; // Local SEO target city

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "کلینیک زیبایی نوبل لار | لیزر، جوانسازی و پوست تخصصی",
    template: "%s | کلینیک زیبایی نوبل لار",
  },
  description:
    "کلینیک زیبایی نوبل لار، مرکز تخصصی خدمات پوست و زیبایی در لار شامل لیزر موهای زائد، پاکسازی پوست، فیشیال تخصصی، مزوتراپی، بوتاکس، فیلر و جوانسازی پوست با بیش از ۱۲ سال تجربه و نتایج طبیعی.",
  keywords: [
    "کلینیک زیبایی لار",
    "لیزر موهای زائد لار",
    "جوانسازی پوست لار",
    "بوتاکس لار",
    "فیلر لار",
    "مزوتراپی لار",
    "فیشیال تخصصی لار",
    "پاکسازی پوست لار",
    "کلینیک نوبل لار",
    "زیبایی پوست لار",
    "بهترین کلینیک زیبایی لار",
  ],
  authors: [{ name: "کلینیک زیبایی نوبل" }],
  creator: "کلینیک زیبایی نوبل",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_URL,
    siteName: "کلینیک زیبایی نوبل",
    title: "کلینیک زیبایی نوبل | لیزر، جوانسازی و پوست تخصصی",
    description:
      "مرکز تخصصی خدمات پوست و زیبایی با بیش از ۱۲ سال تجربه و نتایج طبیعی. لیزر، فیشیال، مزوتراپی، بوتاکس، فیلر و جوانسازی پوست.",
    images: [
      {
        url: "/images/hero-main.png",
        width: 768,
        height: 1344,
        alt: "کلینیک زیبایی نوبل",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "کلینیک زیبایی نوبل | لیزر، جوانسازی و پوست تخصصی",
    description:
      "مرکز تخصصی خدمات پوست و زیبایی با بیش از ۱۲ سال تجربه و نتایج طبیعی.",
    images: ["/images/hero-main.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "کلینیک زیبایی نوبل",
  alternateName: "Nobel Beauty Clinic",
  description:
    "مرکز تخصصی خدمات پوست و زیبایی شامل لیزر موهای زائد، پاکسازی پوست، فیشیال تخصصی، مزوتراپی، بوتاکس، فیلر و جوانسازی پوست.",
  url: SITE_URL,
  telephone: "07152255434",
  image: `${SITE_URL}/images/hero-main.png`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "شهر جدید، دوازده متری هلال احمر، بلوک اول، ساختمان دنا، طبقه اول، واحد ۴",
    addressLocality: "لار",
    addressRegion: "استان فارس",
    addressCountry: "IR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday"],
      opens: "09:00",
      closes: "20:00",
    },
  ],
  medicalSpecialty: ["Dermatology", "PlasticSurgery"],
  makesOffer: [
    "لیزر موهای زائد",
    "پاکسازی پوست",
    "فیشیال تخصصی",
    "مزوتراپی",
    "میکرونیدلینگ",
    "هایفوتراپی",
    "بوتاکس",
    "فیلر",
    "جوانسازی پوست",
    "مزوژل",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning className={`${vazir.variable} ${serif.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
