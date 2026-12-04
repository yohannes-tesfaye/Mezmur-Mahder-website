"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { createPhoneSchema, getValidationMessages } from "@/lib/validations";

export function ContactForm() {
  const t = useTranslations("contactPage");
  const tc = useTranslations("common");
  const locale = useLocale();
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(false);

  const schema = useMemo(() => {
    const m = getValidationMessages(locale);
    return z.object({
      name: z.string().trim().min(2, m.nameRequired),
      phone: createPhoneSchema(m),
      body: z.string().trim().min(5, m.messageRequired),
    });
  }, [locale]);

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setServerError(false);
    try {
      const res = await fetch("/api/message", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-locale": locale },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          body: data.body,
          subject: t("subject"),
        }),
      });
      if (res.ok) {
        setSuccess(true);
        reset();
      } else {
        setServerError(true);
      }
    } catch {
      setServerError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-2xl border border-border/70 bg-card p-4 md:p-6">
      <h2 className="font-display text-xl md:text-2xl">{t("formTitle")}</h2>
      <AnimatePresence mode="wait">
        {success ? (
          <motion.p
            key="ok"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 rounded-xl bg-brand/15 p-4 text-sm font-medium text-foreground"
          >
            {t("success")}
          </motion.p>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit(onSubmit)}
            className="mt-4 space-y-3.5"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div>
              <Label htmlFor="name">{t("name")}</Label>
              <Input id="name" className="mt-1.5 h-11" {...register("name")} />
              {errors.name ? (
                <p className="mt-1 text-sm text-destructive">{t("errors.name")}</p>
              ) : null}
            </div>
            <div>
              <Label htmlFor="phone">{t("phone")}</Label>
              <Input id="phone" className="mt-1.5 h-11" {...register("phone")} />
              {errors.phone ? (
                <p className="mt-1 text-sm text-destructive">{t("errors.phone")}</p>
              ) : null}
            </div>
            <div>
              <Label htmlFor="body">{t("message")}</Label>
              <Textarea id="body" className="mt-1.5 min-h-24" {...register("body")} />
              {errors.body ? (
                <p className="mt-1 text-sm text-destructive">{t("errors.message")}</p>
              ) : null}
            </div>
            {serverError ? (
              <p className="text-sm text-destructive">{t("errors.server")}</p>
            ) : null}
            <Button
              type="submit"
              className="h-12 w-full bg-brand text-brand-foreground hover:bg-brand/90"
              disabled={submitting}
            >
              {submitting ? tc("sending") : t("send")}
            </Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
