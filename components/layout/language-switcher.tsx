"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { LANGUAGE_LABELS, LANG_STORAGE_KEY } from "@/lib/constants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Languages, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({
  variant = "compact",
  className,
}: {
  variant?: "compact" | "list";
  className?: string;
}) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("common");

  const switchTo = (l: string) => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
    router.replace(pathname, { locale: l });
  };

  if (variant === "list") {
    return (
      <div className={cn("flex flex-col gap-1", className)} role="listbox" aria-label={t("language")}>
        {routing.locales.map((l) => (
          <button
            key={l}
            type="button"
            role="option"
            aria-selected={l === locale}
            onClick={() => switchTo(l)}
            className={cn(
              "touch-target flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              l === locale
                ? "bg-brand/20 text-inherit font-medium"
                : "text-inherit opacity-80 hover:opacity-100 hover:bg-white/10"
            )}
          >
            <span>{LANGUAGE_LABELS[l]}</span>
            {l === locale ? <Check className="size-4 text-brand" /> : null}
          </button>
        ))}
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "touch-target inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-sm transition hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          className
        )}
        aria-label={t("language")}
      >
        <Languages className="size-4" />
        <span className="hidden sm:inline">{LANGUAGE_LABELS[locale]}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44">
        {routing.locales.map((l) => (
          <DropdownMenuItem key={l} onClick={() => switchTo(l)} className="justify-between">
            {LANGUAGE_LABELS[l]}
            {l === locale ? <Check className="size-4 text-brand" /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
