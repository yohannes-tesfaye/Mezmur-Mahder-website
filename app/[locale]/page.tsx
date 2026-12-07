import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buildMetadata } from "@/lib/metadata";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { StatsStrip } from "@/components/sections/stats-strip";
import { WhyUs } from "@/components/sections/why-us";
import { EverythingWeOffer } from "@/components/sections/everything-we-offer";
import { VehicleCarousel } from "@/components/sections/vehicle-carousel";
import { LicensePreview } from "@/components/sections/license-preview";
import { MidCta } from "@/components/sections/mid-cta";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { QuizTeaser } from "@/components/sections/quiz-teaser";
import { GalleryTeaser } from "@/components/sections/gallery-teaser";
import { Faq } from "@/components/sections/faq";
import { YouTubeBlock } from "@/components/sections/youtube";
import { CertifiedBy } from "@/components/sections/certified-by";
import { CTABand } from "@/components/sections/cta-band";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "metadata" });
  const meta = buildMetadata({ locale, path: "", title: t("home.title"), description: t("home.description") });
  return { ...meta, title: { absolute: t("home.title") } };
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <EverythingWeOffer />
      <StatsStrip />
      <WhyUs />
      <VehicleCarousel />
      <LicensePreview />
      <MidCta />
      <PricingPreview />
      <QuizTeaser />
      <GalleryTeaser />
      <Faq />
      <YouTubeBlock />
      <CertifiedBy />
      <CTABand />
    </main>
  );
}
