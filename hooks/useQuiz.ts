"use client";

import { useReducer, useCallback } from "react";

export type QuizAnswer = number; // selected index

export type QuizQuestionInput = {
  id: string;
  answerIndex: number;
};

export type UseQuizState = {
  questions: QuizQuestionInput[];
  currentIndex: number;
  answers: (number | null)[];
  checked: boolean;
  selected: number | null;
  done: boolean;
};

export type UseQuizAction =
  | { type: "START"; questions: QuizQuestionInput[]; shuffled?: boolean }
  | { type: "SELECT"; index: number }
  | { type: "CHECK" }
  | { type: "NEXT" }
  | { type: "RESET" };

export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function calculateScore(
  answers: (number | null)[],
  questions: QuizQuestionInput[]
): number {
  return questions.reduce((acc, q, i) => {
    const a = answers[i];
    return acc + (a === q.answerIndex ? 1 : 0);
  }, 0);
}

export function getGrade(score: number, total: number): string {
  if (total <= 0) return "—";
  const pct = (score / total) * 100;
  if (pct >= 90) return "A";
  if (pct >= 75) return "B";
  if (pct >= 60) return "C";
  return "D";
}

const initialState: UseQuizState = {
  questions: [],
  currentIndex: 0,
  answers: [],
  checked: false,
  selected: null,
  done: false,
};

export function quizReducer(state: UseQuizState, action: UseQuizAction): UseQuizState {
  switch (action.type) {
    case "START": {
      const qs = action.shuffled ? shuffleArray(action.questions) : [...action.questions];
      return {
        questions: qs,
        currentIndex: 0,
        answers: Array(qs.length).fill(null),
        checked: false,
        selected: null,
        done: false,
      };
    }
    case "SELECT":
      if (state.checked || state.done) return state;
      return { ...state, selected: action.index };
    case "CHECK":
      if (state.selected == null || state.checked || state.done) return state;
      return { ...state, checked: true };
    case "NEXT": {
      if (!state.checked || state.selected == null) return state;
      const newAnswers = [...state.answers];
      newAnswers[state.currentIndex] = state.selected;
      const isLast = state.currentIndex + 1 >= state.questions.length;
      if (isLast) {
        return { ...state, answers: newAnswers, done: true };
      }
      return {
        ...state,
        answers: newAnswers,
        currentIndex: state.currentIndex + 1,
        selected: null,
        checked: false,
      };
    }
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export function useQuiz() {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  const start = useCallback((questions: QuizQuestionInput[], shuffled = false) => {
    dispatch({ type: "START", questions, shuffled });
  }, []);

  const select = useCallback((index: number) => {
    dispatch({ type: "SELECT", index });
  }, []);

  const check = useCallback(() => {
    dispatch({ type: "CHECK" });
  }, []);

  const next = useCallback(() => {
    dispatch({ type: "NEXT" });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  const score = calculateScore(state.answers, state.questions);

  return {
    state,
    start,
    select,
    check,
    next,
    reset,
    score,
    grade: getGrade(score, state.questions.length),
  };
}
