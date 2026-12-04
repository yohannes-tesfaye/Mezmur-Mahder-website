import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { LicensesPageClient } from "@/components/features/licenses-page-client";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LicensesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
  setRequestLocale(locale);
  return <LicensesPageClient />;
}
