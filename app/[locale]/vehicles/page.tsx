import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { VehiclesPageClient } from "@/components/features/vehicles-page-client";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function VehiclesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
  setRequestLocale(locale);

  return (
    <Suspense fallback={<div className="container-site section-pad"><div className="h-64 animate-pulse rounded-3xl bg-muted" aria-hidden="true" /></div>}>
      <VehiclesPageClient />
    </Suspense>
  );
}
