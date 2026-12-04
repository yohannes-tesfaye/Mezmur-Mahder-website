"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("states");
  const tc = useTranslations("common");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="section-pad">
      <div className="container-site flex min-h-[50svh] max-w-xl flex-col items-start justify-center">
        <h1 className="font-display text-fluid-h1 font-semibold">{t("errorTitle")}</h1>
        <p className="mt-3 text-muted-foreground">{t("errorBody")}</p>
        <Button
          className="mt-6 h-11 bg-brand text-brand-foreground hover:bg-brand/90"
          onClick={reset}
        >
          {tc("retry")}
        </Button>
      </div>
    </main>
  );
}
