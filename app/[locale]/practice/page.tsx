import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";

const PracticeEngine = dynamic(
  () => import("@/components/features/practice-engine").then((m) => m.PracticeEngine),
  {
    loading: () => (
      <div className="section-pad">
        <div className="container-site max-w-3xl">
          <div className="h-64 animate-pulse rounded-3xl bg-muted" aria-hidden="true" />
        </div>
      </div>
    ),
    ssr: false,
  }
);

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function PracticePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
  setRequestLocale(locale);
  return <PracticeEngine />;
}
