import { getTranslations } from "next-intl/server";

export default async function LocaleLoading() {
  const t = await getTranslations("states");

  return (
    <main className="section-pad">
      <div className="container-site">
        <p className="sr-only" role="status">
          {t("loading")}
        </p>
        <div className="h-8 w-48 animate-pulse rounded-lg bg-muted" aria-hidden />
        <div className="mt-4 h-4 w-full max-w-xl animate-pulse rounded bg-muted" aria-hidden />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-56 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      </div>
    </main>
  );
}
