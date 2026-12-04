"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { quizTopics, type QuizTopic } from "@/data/quizzes";
import { useDataLocale } from "@/lib/use-data-locale";
import { QUIZ_STORAGE_KEY } from "@/lib/constants";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type SavedResult = {
  topicId: string;
  score: number;
  total: number;
  at: string;
};

export function QuizEngine() {
  const t = useTranslations("quizPage");
  const tc = useTranslations("common");
  const { t: tr, tl } = useDataLocale();
  const reduced = useReducedMotion();
  const [last, setLast] = useLocalStorage<SavedResult | null>(QUIZ_STORAGE_KEY, null);

  const [topic, setTopic] = useState<QuizTopic | null>(null);
  const [qi, setQi] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);

  const question = topic?.questions[qi];
  const progress = topic ? ((qi + (done ? 1 : 0)) / topic.questions.length) * 100 : 0;

  const score = useMemo(() => {
    if (!topic) return 0;
    return answers.reduce((acc, a, i) => acc + (a === topic.questions[i].answerIndex ? 1 : 0), 0);
  }, [answers, topic]);

  const grade = useMemo(() => {
    if (!topic) return "—";
    const pct = (score / topic.questions.length) * 100;
    if (pct >= 90) return "A";
    if (pct >= 75) return "B";
    if (pct >= 60) return "C";
    return "D";
  }, [score, topic]);

  const start = (tp: QuizTopic) => {
    setTopic(tp);
    setQi(0);
    setSelected(null);
    setChecked(false);
    setAnswers([]);
    setDone(false);
  };

  const check = () => {
    if (selected == null) return;
    setChecked(true);
  };

  const next = () => {
    if (!topic || selected == null) return;
    const nextAnswers = [...answers, selected];
    setAnswers(nextAnswers);
    if (qi + 1 >= topic.questions.length) {
      setDone(true);
      setLast({
        topicId: topic.id,
        score: nextAnswers.reduce((acc, a, i) => acc + (a === topic.questions[i].answerIndex ? 1 : 0), 0),
        total: topic.questions.length,
        at: new Date().toISOString(),
      });
    } else {
      setQi((v) => v + 1);
      setSelected(null);
      setChecked(false);
    }
  };

  const retry = () => {
    if (topic) start(topic);
  };

  return (
    <main className="section-pad">
      <div className="container-site max-w-3xl">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} className="mb-8" />
        {last ? (
          <p className="mb-6 text-sm text-muted-foreground">
            {t("lastSaved")}: {last.score}/{last.total} (
            {tr(quizTopics.find((tp) => tp.id === last.topicId)?.title ?? quizTopics[0].title)})
          </p>
        ) : null}

        {!topic ? (
          <div>
            <h2 className="mb-4 font-display text-xl">{t("pickTopic")}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {quizTopics.map((tp) => (
                <button
                  key={tp.id}
                  type="button"
                  onClick={() => start(tp)}
                  className="rounded-2xl border border-border/70 bg-card p-5 text-left transition hover:border-brand"
                >
                  <h3 className="font-display text-lg">{tr(tp.title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{tr(tp.description)}</p>
                  <span className="mt-4 inline-block text-sm font-medium text-brand">{t("start")}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-border/70 bg-card p-5 md:p-8">
            <div className="mb-6 h-2 overflow-hidden rounded-pill bg-muted">
              <motion.div className="h-full bg-brand" animate={{ width: `${progress}%` }} />
            </div>

            <AnimatePresence mode="wait">
              {done ? (
                <motion.div
                  key="results"
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-sm text-muted-foreground">{t("score")}</p>
                  <p className="font-display text-5xl">
                    {score}/{topic.questions.length}
                  </p>
                  <p className="mt-2 text-lg">
                    {t("grade")}: <span className="font-semibold text-brand">{grade}</span>
                  </p>
                  <h3 className="mt-6 font-display text-xl">{t("breakdown")}</h3>
                  <ul className="mt-3 space-y-2">
                    {topic.questions.map((q, i) => {
                      const ok = answers[i] === q.answerIndex;
                      return (
                        <li key={q.id} className="rounded-xl bg-muted/60 p-3 text-sm">
                          <span className={ok ? "text-brand" : "text-destructive"}>
                            {ok ? t("correct") : t("incorrect")}
                          </span>
                          {" — "}
                          {tr(q.prompt)}
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <Button className="h-11 bg-brand text-brand-foreground hover:bg-brand/90" onClick={retry}>
                      {tc("retry")}
                    </Button>
                    <Button variant="outline" className="h-11" onClick={() => setTopic(null)}>
                      {t("pickTopic")}
                    </Button>
                  </div>
                </motion.div>
              ) : question ? (
                <motion.div
                  key={question.id}
                  initial={reduced ? false : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduced ? undefined : { opacity: 0, x: -20 }}
                >
                  <p className="text-sm text-muted-foreground">
                    {t("questionOf", { current: qi + 1, total: topic.questions.length })}
                  </p>
                  <h2 className="mt-2 font-display text-2xl text-balance">{tr(question.prompt)}</h2>
                  <div className="mt-5 space-y-2" role="radiogroup">
                    {tl(question.choices).map((c, i) => {
                      const isSel = selected === i;
                      const show = checked;
                      const correct = i === question.answerIndex;
                      return (
                        <button
                          key={c}
                          type="button"
                          role="radio"
                          aria-checked={isSel}
                          disabled={checked}
                          onClick={() => setSelected(i)}
                          className={cn(
                            "touch-target w-full rounded-xl border px-4 py-3 text-left text-sm transition",
                            isSel ? "border-brand bg-brand/10" : "border-border/70 hover:border-brand/50",
                            show && correct && "border-brand bg-brand/15",
                            show && isSel && !correct && "border-destructive bg-destructive/10"
                          )}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-6">
                    {!checked ? (
                      <Button className="h-11 bg-brand text-brand-foreground hover:bg-brand/90" disabled={selected == null} onClick={check}>
                        {t("submitAnswer")}
                      </Button>
                    ) : (
                      <Button className="h-11 bg-brand text-brand-foreground hover:bg-brand/90" onClick={next}>
                        {qi + 1 >= topic.questions.length ? t("seeResults") : t("nextQuestion")}
                      </Button>
                    )}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  );
}
