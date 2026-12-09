import { features } from "@/lib/features";
import { sampleQuestions } from "./sample-questions";
import type { Difficulty, Question, TopicId } from "./types";

/**
 * همهٔ سؤال‌ها این‌جا جمع می‌شوند.
 * بانک ۲۰۰تایی بعدی را به صورت یک آرایهٔ Question در فایل تازه بسازید
 * و کنار sampleQuestions پخش کنید. نیازی به تغییر صفحه‌ها نیست.
 *
 * برنامه به شبکه وابسته نیست و همین داده داخل بستهٔ وب (و بعداً APK با Capacitor) می‌ماند.
 */
export const allQuestions: Question[] = [...sampleQuestions];

export type PracticeFilter = {
  topic: TopicId | "all";
  difficulty: Difficulty | "all";
};

export function visibleQuestions(source: Question[] = allQuestions): Question[] {
  return source
    .filter((question) => question.published && (question.access === "free" || features.premiumPacks))
    .slice()
    .sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}

export function filterQuestions(list: Question[], filter: PracticeFilter): Question[] {
  return list.filter(
    (question) =>
      (filter.topic === "all" || question.topic === filter.topic) &&
      (filter.difficulty === "all" || question.difficulty === filter.difficulty),
  );
}

export function findQuestion(id: string): Question | undefined {
  return visibleQuestions().find((question) => question.id === id);
}
