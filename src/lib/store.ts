import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { PracticeFilter } from "@/data/bank";
import { visibleQuestions } from "@/data/bank";
import type { Difficulty, Question } from "@/data/types";
import { blankPage, type NotePage, type Stroke } from "@/lib/draw";
import { matches } from "@/lib/math/grade";
import type { Row } from "@/lib/math/types";
import { uid } from "@/lib/math/types";

export type DigitStyle = "fa" | "en";
export type ThemeMode = "light" | "dark" | "system";

export type Scoring = Record<Difficulty, number>;

export type Attempt = {
  correct: boolean;
  points: number;
  at: number;
  revealed: boolean;
  answer: string;
  submitted: boolean;
  locked: boolean;
};

export type Activity = {
  id: string;
  at: number;
  title: string;
  questionId?: string;
  correct?: boolean;
  points?: number;
};

type ResultKind = "correct" | "wrong" | "already" | "seen";

const defaultScoring: Scoring = {
  easy: 10,
  medium: 20,
  hard: 35,
  veryHard: 50,
};

type Data = {
  name: string;
  theme: ThemeMode;
  digits: DigitStyle;
  points: number;
  streak: number;
  bestStreak: number;
  scoring: Scoring;
  attempts: Record<string, Attempt>;
  bookmarks: string[];
  activities: Activity[];
  filter: PracticeFilter;
  drafts: Record<string, Row>;
  scratches: Record<string, Stroke[]>;
  pages: NotePage[];
  pageId: string;
};

type Actions = {
  setName: (name: string) => void;
  setTheme: (theme: ThemeMode) => void;
  setDigits: (digits: DigitStyle) => void;
  setScoring: (scoring: Scoring) => void;
  setFilter: (filter: PracticeFilter) => void;
  toggleBookmark: (id: string) => void;
  saveDraft: (id: string, row: Row) => void;
  saveScratch: (id: string, strokes: Stroke[]) => void;
  reveal: (id: string) => void;
  submit: (question: Question, raw: string) => { kind: ResultKind; awarded: number };
  resetProgress: () => void;
  setPages: (pages: NotePage[], pageId?: string) => void;
};

const firstPage = blankPage("page-1");

const initial: Data = {
  name: "کاربر",
  theme: "system",
  digits: "fa",
  points: 0,
  streak: 0,
  bestStreak: 0,
  scoring: defaultScoring,
  attempts: {},
  bookmarks: [],
  activities: [],
  filter: { topic: "all", difficulty: "all" },
  drafts: {},
  scratches: {},
  pages: [firstPage],
  pageId: firstPage.id,
};

export const useApp = create<Data & Actions>()(
  persist(
    (set, get) => ({
      ...initial,
      setName: (name) => set({ name: name.trim().slice(0, 24) || "کاربر" }),
      setTheme: (theme) => set({ theme }),
      setDigits: (digits) => set({ digits }),
      setScoring: (scoring) => set({ scoring }),
      setFilter: (filter) => set({ filter }),
      toggleBookmark: (id) => {
        const has = get().bookmarks.includes(id);
        set({ bookmarks: has ? get().bookmarks.filter((item) => item !== id) : [id, ...get().bookmarks] });
      },
      saveDraft: (id, row) => set({ drafts: { ...get().drafts, [id]: row } }),
      saveScratch: (id, strokes) => set({ scratches: { ...get().scratches, [id]: strokes } }),
      reveal: (id) => {
        const prev = get().attempts[id];
        if (prev?.correct) {
          set({ attempts: { ...get().attempts, [id]: { ...prev, revealed: true } } });
          return;
        }
        set({
          attempts: {
            ...get().attempts,
            [id]: {
              correct: false,
              points: prev?.points ?? 0,
              at: prev?.at ?? Date.now(),
              revealed: true,
              answer: prev?.answer ?? "",
              submitted: prev?.submitted ?? false,
              locked: true,
            },
          },
        });
      },
      submit: (question, raw) => {
        const ok = matches(raw, question.accepted, question.numeric);
        const prev = get().attempts[question.id];
        const now = Date.now();
        if (prev?.correct) {
          set({
            attempts: {
              ...get().attempts,
              [question.id]: { ...prev, answer: raw, at: now, submitted: true },
            },
          });
          return { kind: "already", awarded: 0 };
        }
        const locked = Boolean(prev?.locked);
        let awarded = 0;
        let streak = get().streak;
        if (ok && !locked) {
          awarded = get().scoring[question.difficulty] ?? question.points;
          streak += 1;
        } else if (!ok) {
          streak = 0;
        }
        const attempt: Attempt = {
          correct: ok,
          points: (prev?.points ?? 0) + awarded,
          at: now,
          revealed: prev?.revealed ?? false,
          answer: raw,
          submitted: true,
          locked: locked || ok,
        };
        const activity: Activity = {
          id: uid(),
          at: now,
          title: question.title,
          questionId: question.id,
          correct: ok,
          points: awarded,
        };
        set({
          attempts: { ...get().attempts, [question.id]: attempt },
          points: get().points + awarded,
          streak,
          bestStreak: Math.max(get().bestStreak, streak),
          activities: [activity, ...get().activities].slice(0, 40),
        });
        if (ok && awarded > 0) return { kind: "correct", awarded };
        if (ok) return { kind: "seen", awarded: 0 };
        return { kind: "wrong", awarded: 0 };
      },
      resetProgress: () =>
        set({
          points: 0,
          streak: 0,
          bestStreak: 0,
          attempts: {},
          bookmarks: [],
          activities: [],
          drafts: {},
          scratches: {},
        }),
      setPages: (pages, pageId) =>
        set({
          pages: pages.length > 0 ? pages : [blankPage("page-1")],
          pageId: pageId ?? pages[0]?.id ?? "page-1",
        }),
    }),
    {
      name: "riazi-challenge",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({
        name: state.name,
        theme: state.theme,
        digits: state.digits,
        points: state.points,
        streak: state.streak,
        bestStreak: state.bestStreak,
        scoring: state.scoring,
        attempts: state.attempts,
        bookmarks: state.bookmarks,
        activities: state.activities,
        filter: state.filter,
        drafts: state.drafts,
        scratches: state.scratches,
        pages: state.pages,
        pageId: state.pageId,
      }),
    },
  ),
);

export function pointsFor(question: Question, scoring: Scoring) {
  return scoring[question.difficulty] ?? question.points;
}

export function statsOf(attempts: Record<string, Attempt>) {
  const list = Object.values(attempts).filter((item) => item.submitted);
  const correct = list.filter((item) => item.correct).length;
  const known = visibleQuestions().length;
  return {
    answered: list.length,
    correct,
    accuracy: list.length ? Math.round((correct / list.length) * 100) : 0,
    known,
  };
}
