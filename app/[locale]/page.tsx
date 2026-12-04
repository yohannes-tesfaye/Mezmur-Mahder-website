import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { StatsStrip } from "@/components/sections/stats-strip";
import { WhyUs } from "@/components/sections/why-us";
import { VehicleCarousel } from "@/components/sections/vehicle-carousel";
import { LicensePreview } from "@/components/sections/license-preview";
import { MidCta } from "@/components/sections/mid-cta";
import { PricingPreview } from "@/components/sections/pricing-preview";
import { GalleryTeaser } from "@/components/sections/gallery-teaser";
import { Faq } from "@/components/sections/faq";
import { YouTubeBlock } from "@/components/sections/youtube";
import { CertifiedBy } from "@/components/sections/certified-by";
import { CTABand } from "@/components/sections/cta-band";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Marquee />
      <StatsStrip />
      <WhyUs />
      <VehicleCarousel />
      <LicensePreview />
      <MidCta />
      <PricingPreview />
      <GalleryTeaser />
      <Faq />
      <YouTubeBlock />
      <CertifiedBy />
      <CTABand />
    </main>
  );
}
