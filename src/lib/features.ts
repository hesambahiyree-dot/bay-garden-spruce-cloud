/**
 * قابلیت‌های نسخهٔ بعد. تا وقتی false هستند هیچ دکمهٔ خرید یا
 * مسابقه‌ای در رابط نشان داده نمی‌شود.
 * سؤال با access: "premium" هم مخفی می‌ماند.
 */
export const features = {
  premiumPacks: false,
  timedExams: false,
  onlineContests: false,
  leaderboard: false,
  cloudSync: false,
} as const;

export const roadmap = [
  { title: "بسته‌های سؤال", note: "مجموعه‌های پیشرفته، جدا از بانک رایگان." },
  { title: "آزمون زمان‌دار", note: "سنجش با وقت محدود، بدون حل خودکار." },
  { title: "مسابقه و رتبه", note: "نیاز به حساب آنلاین دارد و در این نسخه نیست." },
] as const;
