import { redirect } from "next/navigation";

export default async function CoursesRedirect({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/licenses`);
}
