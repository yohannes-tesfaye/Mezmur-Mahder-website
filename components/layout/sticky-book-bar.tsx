"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function StickyBookBar() {
  const t = useTranslations("common");
  const isMobile = useIsMobile();

  if (!isMobile) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="lg"
          className="touch-target h-12 flex-1"
          nativeButton={false}
          render={<a href={`tel:${siteConfig.phone}`} />}
        >
          <Phone className="size-4" />
          {t("call")}
        </Button>
        <Button
          size="lg"
          className="touch-target h-12 flex-[1.4] bg-brand text-brand-foreground hover:bg-brand/90"
          nativeButton={false}
          render={<Link href="/booking" />}
        >
          {t("bookNow")}
        </Button>
      </div>
    </div>
  );
}
