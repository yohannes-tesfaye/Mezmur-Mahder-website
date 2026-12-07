import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, Noto_Sans_Ethiopic } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ETHIOPIC_LOCALES } from "@/lib/constants";
import { siteConfig } from "@/lib/site-config";
import { siteUrl } from "@/lib/metadata";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { Cursor } from "@/components/layout/cursor";
import { PageTransition } from "@/components/layout/page-transition";
import { StickyBookBar } from "@/components/layout/sticky-book-bar";
import { Toaster } from "@/components/ui/sonner";
import "../globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

// Loaded only when an Ethiopic locale is active; never blocks the LCP.
const ethiopic = Noto_Sans_Ethiopic({
  variable: "--font-ethiopic",
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const languages = Object.fromEntries(routing.locales.map((l) => [l, `/${l}`]));
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t("home.title"),
      template: `%s | ${siteConfig.name}`,
    },
    description: t("home.description"),
    applicationName: siteConfig.name,
    alternates: {
      canonical: `/${locale}`,
      languages: { ...languages, "x-default": "/en" },
    },
    openGraph: {
      title: t("home.title"),
      description: t("home.description"),
      siteName: siteConfig.name,
      type: "website",
      images: [{ url: "/images/hero.jpg", width: 1200, height: 630, alt: t("home.title") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("home.title"),
      description: t("home.description"),
      images: ["/images/hero.jpg"],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();
  const isEthiopic = ETHIOPIC_LOCALES.has(locale);

  return (
    <html
      lang={locale}
      dir="ltr"
      className={`${display.variable} ${body.variable} ${ethiopic.variable} h-full antialiased`}
    >
      <body
        className="flex min-h-full flex-col bg-background text-foreground"
        data-ethiopic={isEthiopic ? "true" : "false"}
        style={
          {
            "--font-sans": "var(--font-body)",
          } as React.CSSProperties
        }
      >
        <NextIntlClientProvider messages={messages}>
          <SmoothScroll>
            <Cursor />
            <Header />
            <div className="flex-1 pb-20 md:pb-0">
              <PageTransition>{children}</PageTransition>
            </div>
            <Footer />
            <StickyBookBar />
          </SmoothScroll>
        </NextIntlClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
