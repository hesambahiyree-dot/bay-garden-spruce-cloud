import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Shell, useHydrated } from "@/components/shell";
import { roadmap } from "@/lib/features";
import { formatDigits } from "@/lib/digits";
import { useApp, type DigitStyle, type Scoring, type ThemeMode } from "@/lib/store";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

const THEMES: { id: ThemeMode; label: string }[] = [
  { id: "light", label: "روشن" },
  { id: "dark", label: "تیره" },
  { id: "system", label: "سیستم" },
];

const DIGITS: { id: DigitStyle; label: string }[] = [
  { id: "fa", label: "فارسی" },
  { id: "en", label: "لاتین" },
];

const SCORE_FIELDS: { key: keyof Scoring; label: string }[] = [
  { key: "easy", label: "آسان" },
  { key: "medium", label: "متوسط" },
  { key: "hard", label: "سخت" },
  { key: "veryHard", label: "بسیار سخت" },
];

function SettingsPage() {
  const name = useApp((state) => state.name);
  const theme = useApp((state) => state.theme);
  const digits = useApp((state) => state.digits);
  const scoring = useApp((state) => state.scoring);
  const setName = useApp((state) => state.setName);
  const setTheme = useApp((state) => state.setTheme);
  const setDigits = useApp((state) => state.setDigits);
  const setScoring = useApp((state) => state.setScoring);
  const resetProgress = useApp((state) => state.resetProgress);
  const hydrated = useHydrated();
  const [confirm, setConfirm] = useState(false);
  const [draftName, setDraftName] = useState(name);

  useEffect(() => {
    if (hydrated) setDraftName(useApp.getState().name);
  }, [hydrated]);

  return (
    <Shell>
      <div className="flex flex-col gap-6 px-4 pt-6 pb-28">
        <header className="flex items-center gap-2">
          <Link to="/" aria-label="خانه" className="flex size-11 items-center justify-center">
            <ChevronRight className="size-5" />
          </Link>
          <h1 className="text-2xl font-bold">تنظیمات</h1>
        </header>

        <label className="flex flex-col gap-2 text-sm font-medium">
          نام
          <input
            value={draftName}
            maxLength={24}
            onChange={(event) => setDraftName(event.target.value)}
            onBlur={() => setName(draftName)}
            className="min-h-11 rounded-2xl border border-line bg-paper-2 px-3 text-base"
          />
        </label>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium">حالت نمایش</legend>
          <div className="grid grid-cols-3 gap-2">
            {THEMES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={theme === item.id}
                onClick={() => setTheme(item.id)}
                className={
                  theme === item.id
                    ? "min-h-11 rounded-xl bg-pine text-sm font-semibold text-paper"
                    : "min-h-11 rounded-xl border border-line bg-paper-2 text-sm"
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-sm font-medium">رقم‌ها در فرمول و امتیاز</legend>
          <div className="grid grid-cols-2 gap-2">
            {DIGITS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={digits === item.id}
                onClick={() => setDigits(item.id)}
                className={
                  digits === item.id
                    ? "min-h-11 rounded-xl bg-pine text-sm font-semibold text-paper"
                    : "min-h-11 rounded-xl border border-line bg-paper-2 text-sm"
                }
              >
                {item.label} · {formatDigits("0123456789", item.id)}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm font-medium">امتیاز هر سطح</legend>
          {SCORE_FIELDS.map((field) => (
            <label key={field.key} className="flex items-center justify-between gap-3 text-sm">
              {field.label}
              <input
                inputMode="numeric"
                value={scoring[field.key]}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  if (!Number.isFinite(next)) return;
                  setScoring({
                    ...scoring,
                    [field.key]: Math.max(0, Math.min(200, Math.round(next))),
                  });
                }}
                className="min-h-11 w-24 rounded-xl border border-line bg-paper-2 px-3 text-center tabular-nums"
              />
            </label>
          ))}
          <button
            type="button"
            className="min-h-11 rounded-xl border border-line text-sm"
            onClick={() => setScoring({ easy: 10, medium: 20, hard: 35, veryHard: 50 })}
          >
            بازگشت امتیازها به پیش‌فرض
          </button>
        </fieldset>

        <section className="rounded-2xl border border-line bg-paper-2 p-4">
          <h2 className="text-sm font-bold">نسخه‌های بعد</h2>
          <p className="mt-1 text-sm text-muted">این‌ها هنوز فعال نیستند و دکمه‌ای برای پرداخت ندارند.</p>
          <ul className="mt-3 flex flex-col gap-2">
            {roadmap.map((item) => (
              <li key={item.title}>
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-xs text-muted">{item.note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-bold">پیشرفت ذخیره‌شده</h2>
          <p className="text-sm text-muted">امتیاز، پاسخ‌ها، نشان‌ها و پیش‌نویس‌ها پاک می‌شوند. دفتر ریاضی می‌ماند.</p>
          {confirm ? (
            <div className="grid grid-cols-2 gap-2">
              <button type="button" className="min-h-11 rounded-xl bg-brass text-sm font-semibold text-paper" onClick={() => { resetProgress(); setConfirm(false); }}>
                تأیید پاک‌سازی
              </button>
              <button type="button" className="min-h-11 rounded-xl border border-line text-sm" onClick={() => setConfirm(false)}>
                انصراف
              </button>
            </div>
          ) : (
            <button type="button" className="min-h-11 rounded-xl border border-line text-sm" onClick={() => setConfirm(true)}>
              پاک کردن امتیاز و پاسخ‌ها
            </button>
          )}
        </section>
      </div>
    </Shell>
  );
}
