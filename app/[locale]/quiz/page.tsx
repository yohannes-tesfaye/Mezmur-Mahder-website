import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/features/quiz-engine";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function QuizPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
  setRequestLocale(locale);
  return <QuizEngine />;
}
