import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, Noto_Sans_Ethiopic } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { ETHIOPIC_LOCALES } from "@/lib/constants";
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

  return {
    title: {
      default: t("siteTitle"),
      template: `%s · ${t("siteTitle")}`,
    },
    description: t("siteDescription"),
    applicationName: t("siteTitle"),
    openGraph: {
      title: t("siteTitle"),
      description: t("siteDescription"),
      siteName: t("siteTitle"),
      type: "website",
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
