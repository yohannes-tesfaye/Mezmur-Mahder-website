"use client";

import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/section-heading";
import { BentoTile } from "@/components/ui/bento-tile";
import { RevealGroup } from "@/components/ui/reveal";
import { Car, GraduationCap, BadgeCheck, LifeBuoy, Video } from "lucide-react";

const ITEMS = [
  {
    key: "anytime",
    icon: GraduationCap,
    image: "/images/gallery/gallery-8.jpg",
    className: "md:col-span-2 md:row-span-2",
    large: true,
  },
  {
    key: "instructors",
    icon: Car,
    image: "/images/gallery/gallery-1.jpg",
    className: "md:col-span-2",
    large: false,
  },
  {
    key: "license",
    icon: BadgeCheck,
    className: "md:col-span-1",
    large: false,
  },
  {
    key: "support",
    icon: LifeBuoy,
    className: "md:col-span-1",
    large: false,
  },
  {
    key: "video",
    icon: Video,
    image: "/images/gallery/gallery-5.jpg",
    className: "md:col-span-4",
    large: false,
  },
] as const;

export function WhyUs() {
  const t = useTranslations("offer");

  return (
    <section className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          className="mb-8 max-w-2xl"
        />
        <RevealGroup className="section-gap grid md:grid-cols-4">
          {ITEMS.map((item) => (
            <BentoTile
              key={item.key}
              title={t(`items.${item.key}.title`)}
              description={t(`items.${item.key}.description`)}
              icon={item.icon}
              image={"image" in item ? item.image : undefined}
              large={item.large}
              className={item.className}
            />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
