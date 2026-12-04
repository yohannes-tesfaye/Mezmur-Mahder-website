import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default async function LocaleNotFound() {
  const t = await getTranslations("states");
  const tn = await getTranslations("nav");

  return (
    <main className="section-pad">
      <div className="container-site flex min-h-[50svh] max-w-xl flex-col items-start justify-center">
        <p className="text-sm font-medium tracking-[0.18em] text-brand uppercase">404</p>
        <h1 className="mt-2 font-display text-fluid-h1 font-semibold">{t("notFoundTitle")}</h1>
        <p className="mt-3 text-muted-foreground">{t("notFoundBody")}</p>
        <Button
          className="mt-6 h-11 bg-brand text-brand-foreground hover:bg-brand/90"
          nativeButton={false}
          render={<Link href="/" />}
        >
          {tn("home")}
        </Button>
      </div>
    </main>
  );
}
