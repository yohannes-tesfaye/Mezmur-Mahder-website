import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/site-config";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://drivingschool.example.com";

export function buildMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/hero.jpg",
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const url = `${siteUrl}/${locale}${path}`;
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, `${siteUrl}/${l}${path}`])
  );
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": `${siteUrl}/en${path}` },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
