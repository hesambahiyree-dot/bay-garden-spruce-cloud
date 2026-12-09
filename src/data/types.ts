export type TopicId =
  | "arithmetic"
  | "integers"
  | "fractions"
  | "powers"
  | "algebra"
  | "equations"
  | "inequalities"
  | "geometry"
  | "stats"
  | "puzzles";

export type Difficulty = "easy" | "medium" | "hard" | "veryHard";

export type SolutionStep = {
  title: string;
  body: string;
};

/**
 * قالب هر سؤال. متن‌هایی که بین ` بک‌تیک هستند با دستورهای زیر
 * به فرمول تبدیل می‌شوند:
 * \frac{صورت}{مخرج}  \sqrt{عبارت}  \root{شاخص}{عبارت}  \abs{عبارت}
 * ^{توان}  _{زیرنویس}
 * بقیهٔ نویسه‌ها نماد معمولی‌اند. رقم‌ها را لاتین بنویسید؛ نمایش فارسی
 * در تنظیمات کاربر انجام می‌شود.
 */
export type Question = {
  id: string;
  title: string;
  prompt: string;
  topic: TopicId;
  difficulty: Difficulty;
  /** امتیاز پیشنهادی نویسنده. امتیاز زنده از تنظیمات سطح دشواری می‌آید. */
  points: number;
  /** شکل نمایش جواب نهایی، با همان دستورهای ریاضی. */
  answer: string;
  /** شکل‌های پذیرفته‌شده پس از یکسان‌سازی، مثلاً 3/4 یا 4sqrt(3) یا x>=2. */
  accepted: string[];
  /** اگر true باشد، مقدار عددی معادل هم قبول است؛ برای ساده‌سازی false بگذارید. */
  numeric: boolean;
  steps: SolutionStep[];
  order: number;
  published: boolean;
  access: "free" | "premium";
  packId: string;
};
