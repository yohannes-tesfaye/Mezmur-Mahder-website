"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, Maximize2, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";

export function PdfReader({
  src,
  title,
  onClose,
}: {
  src: string;
  title: string;
  onClose?: () => void;
}) {
  const t = useTranslations("libraryPage");
  const tCommon = useTranslations("common");
  const [page, setPage] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [scale, setScale] = useState(1.1);
  const [Doc, setDoc] = useState<{
    Document: typeof import("react-pdf").Document;
    Page: typeof import("react-pdf").Page;
  } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const pdfjs = await import("react-pdf");
        pdfjs.pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url
        ).toString();
        if (mounted) setDoc({ Document: pdfjs.Document, Page: pdfjs.Page });
      } catch {
        if (mounted) setFailed(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const enterFullscreen = () => {
    const el = document.getElementById("pdf-reader-root");
    el?.requestFullscreen?.();
  };

  if (failed || !Doc) {
    return (
      <div className="rounded-2xl border border-border/70 bg-card p-6">
        <h3 className="font-display text-xl">{title}</h3>
        {!Doc && !failed ? <p className="mt-3 text-sm text-muted-foreground">{t("loadingReader")}</p> : null}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="outline" nativeButton={false} render={<a href={src} target="_blank" rel="noreferrer" />}>
            <ExternalLink className="size-4" />
            {t("fallback")}
          </Button>
          {onClose ? (
            <Button variant="ghost" onClick={onClose}>
              {tCommon("close")}
            </Button>
          ) : null}
        </div>
        {/* Native embed fallback */}
        <iframe title={title} src={src} className="mt-4 h-[70vh] w-full rounded-xl border border-border/60" />
      </div>
    );
  }

  const { Document, Page } = Doc;

  return (
    <div id="pdf-reader-root" className="rounded-2xl border border-border/70 bg-card p-4 md:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl">{title}</h3>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="icon" onClick={() => setScale((s) => Math.max(0.7, s - 0.1))} aria-label={t("zoomOut")}>
            <ZoomOut />
          </Button>
          <Button variant="outline" size="icon" onClick={() => setScale((s) => Math.min(1.8, s + 0.1))} aria-label={t("zoomIn")}>
            <ZoomIn />
          </Button>
          <Button variant="outline" size="icon" onClick={enterFullscreen} aria-label={t("fullscreen")}>
            <Maximize2 />
          </Button>
          <Button variant="outline" nativeButton={false} render={<a href={src} target="_blank" rel="noreferrer" />}>
            <ExternalLink className="size-4" />
            {t("fallback")}
          </Button>
        </div>
      </div>
      <div className="flex min-h-[60vh] items-center justify-center gap-2 overflow-auto rounded-xl bg-muted/50 p-3">
        <Document
          file={src}
          onLoadSuccess={({ numPages: n }: { numPages: number }) => setNumPages(n)}
          onLoadError={() => setFailed(true)}
          loading={<p className="text-sm text-muted-foreground">{t("loadingPdf")}</p>}
        >
          <Page pageNumber={page} scale={scale} />
        </Document>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <Button variant="outline" size="icon" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} aria-label={t("previousPage")}>
          <ChevronLeft />
        </Button>
        <p className="text-sm text-muted-foreground">{t("page", { current: page, total: numPages || "—" })}</p>
        <Button variant="outline" size="icon" disabled={numPages > 0 && page >= numPages} onClick={() => setPage((p) => p + 1)} aria-label={t("nextPage")}>
          <ChevronRight />
        </Button>
      </div>
    </div>
  );
}
