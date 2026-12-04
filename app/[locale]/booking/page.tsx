import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { BookingWizard } from "@/components/features/booking-wizard";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function BookingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
  setRequestLocale(locale);

  return (
    <main className="section-pad">
      <div className="container-site max-w-3xl">
        <Suspense fallback={<div className="h-[32rem] rounded-3xl bg-muted" aria-hidden />}>
          <BookingWizard />
        </Suspense>
      </div>
    </main>
  );
}
