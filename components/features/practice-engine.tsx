"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { practiceQuizTopics, type QuizTopic } from "@/data/quizzes";
import { roadSigns, type RoadSignGroup } from "@/data/road-signs";
import { useDataLocale } from "@/lib/use-data-locale";
import { QUIZ_STORAGE_KEY } from "@/lib/constants";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { calculateScore, getGrade, shuffleArray } from "@/hooks/useQuiz";

type SavedResult = {
  topicId: string;
  score: number;
  total: number;
  at: string;
  mode?: "practice" | "mock";
};

export function PracticeEngine() {
  const t = useTranslations("practicePage");
  const tc = useTranslations("common");
  const { t: tr, tl } = useDataLocale();
  const reduced = useReducedMotion();
  const [history, setHistory] = useLocalStorage<SavedResult[]>(QUIZ_STORAGE_KEY + "-practice", []);

  const [topic, setTopic] = useState<QuizTopic | null>(null);
  const [mode, setMode] = useState<"practice" | "mock">("practice");
  const [questions, setQuestions] = useState<typeof practiceQuizTopics[number]["questions"]>([]);
  const [qi, setQi] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number | null>(null); // seconds
  const [announcement, setAnnouncement] = useState("");
  const [signFilter, setSignFilter] = useState<RoadSignGroup | "all">("all");
  const [lightboxSign, setLightboxSign] = useState<(typeof roadSigns)[number] | null>(null);

  const question = questions[qi];
  const progress = questions.length > 0 ? ((qi + (done ? 1 : 0)) / questions.length) * 100 : 0;

  const score = useMemo(() => calculateScore(answers, questions.map((q) => ({ id: q.id, answerIndex: q.answerIndex }))), [answers, questions]);
  const grade = useMemo(() => getGrade(score, questions.length), [score, questions.length]);
  const passMark = 70; // percent
  const passed = questions.length > 0 ? (score / questions.length) * 100 >= passMark : false;

  useEffect(() => {
    if (mode !== "mock" || done || timeLeft === null || timeLeft <= 0) return;
    const id = setInterval(() => {
      setTimeLeft((s) => {
        if (s === null || s <= 1) return 0;
        if (s === 301) setAnnouncement("5 minutes remaining");
        if (s === 61) setAnnouncement("1 minute remaining");
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [mode, done, timeLeft]);

  useEffect(() => {
    if (mode === "mock" && timeLeft === 0 && !done && questions.length > 0) {
      const t = setTimeout(() => {
        setDone(true);
        setAnnouncement(`Time is up. Score ${calculateScore(answers, questions.map((q) => ({ id: q.id, answerIndex: q.answerIndex })))} out of ${questions.length}.`);
      }, 0);
      return () => clearTimeout(t);
    }
  }, [timeLeft, mode, done, questions.length, answers, questions]);



  const startPractice = (tp: QuizTopic) => {
    setTopic(tp);
    setMode("practice");
    setQuestions(tp.questions);
    setQi(0);
    setSelected(null);
    setChecked(false);
    setAnswers(Array(tp.questions.length).fill(null));
    setDone(false);
    setTimeLeft(null);
  };

  const startMock = (tp: QuizTopic) => {
    setTopic(tp);
    setMode("mock");
    const shuffled = shuffleArray(tp.questions);
    setQuestions(shuffled);
    setQi(0);
    setSelected(null);
    setChecked(false);
    setAnswers(Array(shuffled.length).fill(null));
    setDone(false);
    setTimeLeft(600); // 10 minutes
  };

  const checkAnswer = () => {
    if (selected == null) return;
    setChecked(true);
  };

  const next = () => {
    if (selected == null) return;
    const newAnswers = [...answers];
    newAnswers[qi] = selected;
    setAnswers(newAnswers);
    if (qi + 1 >= questions.length) {
      setDone(true);
      const finalScore = calculateScore(newAnswers, questions.map((q) => ({ id: q.id, answerIndex: q.answerIndex })));
      setHistory((prev) => [
        ...prev.slice(-19),
        { topicId: topic!.id, score: finalScore, total: questions.length, at: new Date().toISOString(), mode },
      ]);
    } else {
      setQi((v) => v + 1);
      setSelected(null);
      setChecked(false);
    }
  };

  const retry = () => {
    if (topic) {
      if (mode === "mock") startMock(topic);
      else startPractice(topic);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!topic || done) {
        if (e.key === "Escape" && topic) { setTopic(null); setQuestions([]); }
        return;
      }
      if (e.key === "Escape" && mode === "mock") {
        if (window.confirm("Leave mock exam? Progress will be lost.")) { setTopic(null); setQuestions([]); setTimeLeft(null); }
        return;
      }
      if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (question && idx >= 0 && idx < tl(question.choices).length) setSelected(idx);
      }
      if (e.key === "Enter") {
        if (mode === "practice" && !checked && selected != null) checkAnswer();
        else if (selected != null) next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [topic, done, mode, checked, selected, question, tl, checkAnswer, next]);

  useEffect(() => {
    if (done && questions.length > 0 && !(mode === "mock" && timeLeft === 0)) {
      const t = setTimeout(() => setAnnouncement(`Score ${score} out of ${questions.length}`), 0);
      return () => clearTimeout(t);
    }
  }, [done, score, questions.length, mode, timeLeft]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <main className="section-pad">
      <div className="container-site max-w-3xl">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} className="mb-8" />
        <div aria-live="polite" aria-atomic="true" className="sr-only">{announcement}</div>
        {!topic ? (
          <div>
            <h2 className="mb-4 font-display text-xl">{t("pickTopic")}</h2>
            {history.length > 0 ? (
              <div className="mb-6 rounded-2xl border border-border/70 bg-card p-4 text-sm">
                <p className="mb-2 font-medium">Your grades (per topic)</p>
                <ul className="space-y-2 text-muted-foreground">
                  {practiceQuizTopics.map((tp) => {
                    const attempts = history.filter((h) => h.topicId === tp.id);
                    if (attempts.length === 0) return null;
                    const best = attempts.reduce((b, a) => (a.score / a.total > b.score / b.total ? a : b), attempts[0]);
                    const last = attempts[attempts.length - 1];
                    return (
                      <li key={tp.id}>
                        <span className="font-medium text-foreground">{tr(tp.title)}</span>: attempts {attempts.length}, best {best.score}/{best.total}, last {last.score}/{last.total}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
            <div className="grid gap-3 sm:grid-cols-2">
              {practiceQuizTopics.map((tp) => (
                <div key={tp.id} className="rounded-2xl border border-border/70 bg-card p-5">
                  <h3 className="font-display text-lg">{tr(tp.title)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{tr(tp.description)}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button size="sm" className="bg-brand text-brand-foreground hover:bg-brand/90" onClick={() => startPractice(tp)}>
                      {t("startPractice")}
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => startMock(tp)}>
                      {t("startMock")}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">{t("mockInfo")}</p>

            <section className="mt-10 border-t border-border/70 pt-8">
              <h2 className="font-display text-xl">{t("learnSigns")}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{t("learnSignsDesc")}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(["all", "warning", "regulatory", "information"] as const).map((g) => (
                  <Button
                    key={g}
                    size="sm"
                    variant={signFilter === g ? "default" : "outline"}
                    className={signFilter === g ? "bg-brand text-brand-foreground hover:bg-brand/90" : ""}
                    onClick={() => setSignFilter(g)}
                  >
                    {g === "all" ? t("filterAll") : t(`group${g.charAt(0).toUpperCase() + g.slice(1)}` as never)}
                  </Button>
                ))}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {roadSigns
                  .filter((s) => signFilter === "all" || s.group === signFilter)
                  .map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setLightboxSign(s)}
                      className="flex flex-col items-center rounded-2xl border border-border/70 bg-card p-4 text-left transition hover:border-brand"
                    >
                      <div className="relative h-24 w-24 shrink-0">
                        <Image src={s.imagePath} alt={tr(s.name)} fill className="object-contain" sizes="96px" />
                      </div>
                      <p className="mt-3 font-medium">{tr(s.name)}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{tr(s.meaning)}</p>
                    </button>
                  ))}
              </div>
            </section>

            {lightboxSign ? (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
                role="dialog"
                aria-modal="true"
                onClick={() => setLightboxSign(null)}
              >
                <div
                  className="max-w-md rounded-2xl bg-card p-6 shadow-lg"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative mx-auto h-40 w-40">
                    <Image src={lightboxSign.imagePath} alt={tr(lightboxSign.name)} fill className="object-contain" sizes="160px" />
                  </div>
                  <h3 className="mt-4 font-display text-xl">{tr(lightboxSign.name)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{tr(lightboxSign.meaning)}</p>
                  <Button className="mt-4" onClick={() => setLightboxSign(null)}>{tc("close")}</Button>
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div className="rounded-3xl border border-border/70 bg-card p-5 md:p-8">
            <div className="mb-4 flex items-center justify-between gap-2 text-sm">
              <span className="text-muted-foreground">{tr(topic.title)} {mode === "mock" ? `(${t("mockExam")})` : ""}</span>
              {mode === "mock" && timeLeft !== null ? (
                <span className={cn("font-medium", timeLeft < 60 && "text-destructive")}>{t("timeLeft")}: {formatTime(timeLeft)}</span>
              ) : null}
            </div>
            <div className="mb-6 h-2 overflow-hidden rounded-pill bg-muted" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
              <motion.div className="h-full bg-brand" animate={{ width: `${progress}%` }} />
            </div>

            <AnimatePresence mode="wait">
              {done ? (
                <motion.div key="results" initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="text-sm text-muted-foreground">{t("score")}</p>
                  <p className="font-display text-5xl">{score}/{questions.length}</p>
                  <p className="mt-2 text-lg">{t("grade")}: <span className="font-semibold text-brand">{grade}</span></p>
                  {mode === "mock" ? (
                    <p className={cn("mt-2 font-medium", passed ? "text-brand" : "text-destructive")}>
                      {t("passMark")}: {passMark}% — {passed ? t("passed") : t("failed")}
                    </p>
                  ) : null}
                  <h3 className="mt-6 font-display text-xl">{t("reviewWrong")}</h3>
                  <ul className="mt-3 space-y-3">
                    {questions.map((q, i) => {
                      const userA = answers[i];
                      const ok = userA === q.answerIndex;
                      return (
                        <li key={q.id} className={cn("rounded-xl p-3 text-sm", ok ? "bg-brand/10" : "bg-destructive/10")}>
                          <p className="font-medium">{tr(q.prompt)}</p>
                          <p className="mt-1 text-muted-foreground">{t("yourAnswer")}: {userA != null ? tl(q.choices)[userA] : "—"}</p>
                          {!ok ? <p className="text-muted-foreground">{t("correctAnswer")}: {tl(q.choices)[q.answerIndex]}</p> : null}
                          {q.explanation ? <p className="mt-1 text-xs">{t("explanation")}: {tr(q.explanation)}</p> : <p className="mt-1 text-xs text-muted-foreground">{t("noExplanation")}</p>}
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <Button className="h-11 bg-brand text-brand-foreground hover:bg-brand/90" onClick={retry}>{tc("retry")}</Button>
                    <Button variant="outline" className="h-11" onClick={() => { setTopic(null); setQuestions([]); }}>{t("backToTopics")}</Button>
                  </div>
                </motion.div>
              ) : question ? (
                <motion.div key={question.id} initial={reduced ? false : { opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={reduced ? undefined : { opacity: 0, x: -20 }}>
                  <p className="text-sm text-muted-foreground">{t("questionOf", { current: qi + 1, total: questions.length })}</p>
                  <h2 className="mt-2 font-display text-2xl text-balance">{tr(question.prompt)}</h2>
                  <div className="mt-5 space-y-2" role="radiogroup" aria-live="polite">
                    {tl(question.choices).map((c, i) => {
                      const isSel = selected === i;
                      const show = checked && mode === "practice"; // show feedback in practice; in mock show after done
                      const correct = i === question.answerIndex;
                      return (
                        <button
                          key={c}
                          type="button"
                          role="radio"
                          aria-checked={isSel}
                          disabled={checked && mode === "practice"}
                          onClick={() => setSelected(i)}
                          className={cn(
                            "touch-target w-full rounded-xl border px-4 py-3 text-left text-sm transition",
                            isSel ? "border-brand bg-brand/10" : "border-border/70 hover:border-brand/50",
                            mode === "practice" && show && correct && "border-brand bg-brand/15",
                            mode === "practice" && show && isSel && !correct && "border-destructive bg-destructive/10"
                          )}
                        >
                          {c}
                        </button>
                      );
                    })}
                  </div>
                  {mode === "practice" && checked ? (
                    <p className="mt-3 text-sm" aria-live="polite">
                      {selected === question.answerIndex ? (
                        <span className="text-brand">{t("correct")}</span>
                      ) : (
                        <span className="text-destructive">{t("incorrect")}</span>
                      )}
                      {question.explanation ? <span className="block mt-1 text-muted-foreground">{tr(question.explanation)}</span> : null}
                    </p>
                  ) : null}
                  <div className="mt-6">
                    {mode === "practice" && !checked ? (
                      <Button className="h-11 bg-brand text-brand-foreground hover:bg-brand/90" disabled={selected == null} onClick={checkAnswer}>
                        {t("submitAnswer")}
                      </Button>
                    ) : (
                      <Button className="h-11 bg-brand text-brand-foreground hover:bg-brand/90" disabled={mode === "practice" ? false : selected == null} onClick={next}>
                        {qi + 1 >= questions.length ? t("seeResults") : t("nextQuestion")}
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
