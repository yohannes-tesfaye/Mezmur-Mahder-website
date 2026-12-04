"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { createBookingSchema, getValidationMessages, type BookingInput } from "@/lib/validations";
import { vehicles } from "@/data/vehicles";
import { courses } from "@/data/licenses";
import { siteConfig } from "@/lib/site-config";
import { useDataLocale } from "@/lib/use-data-locale";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useDragScroll } from "@/hooks/useDragScroll";
import { Check } from "lucide-react";

const STEPS = ["license", "vehicle", "branch", "contact", "confirm"] as const;
const BRANCHES = siteConfig.branches;

export function BookingWizard() {
  const t = useTranslations("booking");
  const tc = useTranslations("common");
  const tv = useTranslations("vehiclesPage");
  const tb = useTranslations("branches");
  const locale = useLocale();
  const { t: tr } = useDataLocale();
  const search = useSearchParams();
  const reduced = useReducedMotion();
  const { ref: stepsRef, onPointerDown: stepsPointerDown } = useDragScroll<HTMLDivElement>();
  const [step, setStep] = useState(0);
  const [vehicleId, setVehicleId] = useState<string>("");
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(false);

  const schema = useMemo(() => createBookingSchema(getValidationMessages(locale)), [locale]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    trigger,
  } = useForm<BookingInput>({
    resolver: zodResolver(schema),
    defaultValues: { phone: "", courseId: "", branchId: "" },
  });

  const courseId = watch("courseId");
  const branchId = watch("branchId");
  const phone = watch("phone");

  useEffect(() => {
    const courseSlug = search.get("course");
    const vehicle = search.get("vehicle");
    if (vehicle) {
      setVehicleId(vehicle);
      const v = vehicles.find((x) => x.id === vehicle);
      if (v?.courseSlug) {
        const c = courses.find((x) => x.id === v.courseSlug);
        if (c) setValue("courseId", c.id, { shouldValidate: true });
      }
    }
    if (courseSlug) {
      const c = courses.find((x) => x.id === courseSlug);
      if (c) setValue("courseId", c.id, { shouldValidate: true });
    }
  }, [search, setValue]);

  const selectedCourse = useMemo(() => courses.find((c) => c.id === courseId), [courseId]);
  const selectedBranch = useMemo(() => BRANCHES.find((b) => b.id === branchId), [branchId]);
  const selectedVehicle = useMemo(
    () => vehicles.find((v) => v.id === vehicleId),
    [vehicleId]
  );

  const next = async () => {
    if (step === 0) {
      const ok = await trigger("courseId");
      if (!ok) return;
    }
    if (step === 3) {
      const ok = await trigger("phone");
      if (!ok) return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (data: BookingInput) => {
    setSubmitting(true);
    setServerError(false);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-locale": locale },
        body: JSON.stringify(data),
      });
      if (res.ok) setSuccess(true);
      else setServerError(true);
    } catch {
      setServerError(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-3xl border border-border/70 bg-card p-8 text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-brand/20 text-brand">
          <Check />
        </div>
        <p className="font-display text-2xl">{t("success")}</p>
      </div>
    );
  }

  return (
    <div>
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        className="mb-6 max-w-2xl"
      />
      <div
        ref={stepsRef}
        onPointerDown={stepsPointerDown}
        className="mb-6 flex cursor-grab gap-2 overflow-x-auto pb-1 select-none active:cursor-grabbing"
      >
        {STEPS.map((s, i) => (
          <div
            key={s}
            className={cn(
              "flex min-w-[6.5rem] flex-1 flex-col gap-1 rounded-xl border px-3 py-2 text-xs",
              i === step
                ? "border-brand bg-brand/10"
                : i < step
                  ? "border-brand/40"
                  : "border-border/70"
            )}
          >
            <span className="text-muted-foreground">0{i + 1}</span>
            <span className="font-medium">{t(`steps.${s}`)}</span>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="rounded-3xl border border-border/70 bg-card p-4 md:p-6"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={reduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 ? (
              <div className="space-y-3">
                <Label>{t("courseLabel")}</Label>
                <div className="grid gap-2 sm:grid-cols-2">
                  {courses.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setValue("courseId", c.id, { shouldValidate: true })}
                      className={cn(
                        "rounded-xl border px-4 py-3 text-left text-sm transition",
                        courseId === c.id
                          ? "border-brand bg-brand/10"
                          : "border-border/70 hover:border-brand/40"
                      )}
                    >
                      {tr(c.name)}
                    </button>
                  ))}
                </div>
                {errors.courseId ? (
                  <p className="text-sm text-destructive">{t("errors.courseRequired")}</p>
                ) : null}
              </div>
            ) : null}

            {step === 1 ? (
              <div className="space-y-3">
                <Label>{t("vehicleLabel")}</Label>
                <p className="text-sm text-muted-foreground">{t("vehicleHint")}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {vehicles.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setVehicleId(v.id);
                        const c = courses.find((x) => x.id === v.courseSlug);
                        if (c) setValue("courseId", c.id, { shouldValidate: true });
                      }}
                      className={cn(
                        "rounded-xl border px-4 py-3 text-left text-sm",
                        vehicleId === v.id
                          ? "border-brand bg-brand/10"
                          : "border-border/70"
                      )}
                    >
                      <span className="font-medium">{v.name}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {tv(`filters.${v.transmission}`)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-3">
                <Label>{t("branchLabel")}</Label>
                <p className="text-sm text-muted-foreground">{t("branchOptional")}</p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {BRANCHES.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setValue("branchId", b.id)}
                      className={cn(
                        "rounded-xl border px-4 py-3 text-left text-sm",
                        branchId === b.id
                          ? "border-brand bg-brand/10"
                          : "border-border/70"
                      )}
                    >
                      {tb(b.id)}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="space-y-3">
                <Label htmlFor="phone">{t("phoneLabel")}</Label>
                <Input
                  id="phone"
                  className="h-12"
                  placeholder={t("phonePlaceholder")}
                  {...register("phone")}
                />
                {errors.phone ? (
                  <p className="text-sm text-destructive">{errors.phone.message}</p>
                ) : null}
                <p className="text-sm text-muted-foreground">{t("scheduleNote")}</p>
              </div>
            ) : null}

            {step === 4 ? (
              <div className="space-y-3 text-sm">
                <p>
                  <span className="text-muted-foreground">{t("courseLabel")}: </span>
                  {selectedCourse ? tr(selectedCourse.name) : "—"}
                </p>
                <p>
                  <span className="text-muted-foreground">{t("vehicleLabel")}: </span>
                  {selectedVehicle?.name ?? "—"}
                </p>
                <p>
                  <span className="text-muted-foreground">{t("branchLabel")}: </span>
                  {selectedBranch ? tb(selectedBranch.id) : "—"}
                </p>
                <p>
                  <span className="text-muted-foreground">{t("phoneLabel")}: </span>
                  {phone || "—"}
                </p>
                <p className="rounded-xl bg-muted/60 p-3 text-muted-foreground">
                  {t("scheduleNote")}
                </p>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>

        {serverError ? (
          <p className="mt-4 text-sm text-destructive">{t("errors.server")}</p>
        ) : null}

        <div className="mt-6 flex flex-wrap gap-2">
          {step > 0 ? (
            <Button type="button" variant="outline" className="h-11" onClick={back}>
              {tc("back")}
            </Button>
          ) : null}
          {step < STEPS.length - 1 ? (
            <Button
              type="button"
              className="h-11 bg-brand text-brand-foreground hover:bg-brand/90"
              onClick={next}
            >
              {tc("continue")}
            </Button>
          ) : (
            <Button
              type="submit"
              className="h-11 bg-brand text-brand-foreground hover:bg-brand/90"
              disabled={submitting}
            >
              {submitting ? tc("sending") : t("submit")}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
