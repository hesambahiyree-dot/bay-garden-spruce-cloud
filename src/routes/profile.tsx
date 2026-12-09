import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, ChevronLeft, Settings } from "lucide-react";
import { Shell } from "@/components/shell";
import { findQuestion, visibleQuestions } from "@/data/bank";
import { difficultyLabel } from "@/data/topics";
import { formatDigits, relativeFa } from "@/lib/digits";
import { levelFor } from "@/lib/levels";
import { statsOf, useApp } from "@/lib/store";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

function ProfilePage() {
  const name = useApp((state) => state.name);
  const points = useApp((state) => state.points);
  const streak = useApp((state) => state.streak);
  const bestStreak = useApp((state) => state.bestStreak);
  const attempts = useApp((state) => state.attempts);
  const bookmarks = useApp((state) => state.bookmarks);
  const activities = useApp((state) => state.activities);
  const digits = useApp((state) => state.digits);
  const stats = statsOf(attempts);
  const level = levelFor(points);
  const num = (value: string | number) => formatDigits(value, digits);
  const saved = bookmarks
    .map((id) => visibleQuestions().find((question) => question.id === id))
    .filter((question) => question != null);

  return (
    <Shell>
      <div className="flex flex-col gap-5 px-4 pt-6 pb-28">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted">پروفایل محلی</p>
            <h1 className="text-2xl font-bold">{name}</h1>
          </div>
          <Link
            to="/settings"
            aria-label="تنظیمات"
            className="flex size-11 items-center justify-center rounded-2xl border border-line bg-paper-2"
          >
            <Settings className="size-5" />
          </Link>
        </header>

        <section className="rounded-3xl border border-line bg-paper-2 p-5">
          <p className="text-sm text-muted">سطح فعلی</p>
          <p className="text-xl font-bold">{level.current.name}</p>
          <p className="mt-1 text-3xl font-bold tabular-nums text-pine">{num(points)}</p>
          <p className="text-sm text-muted">امتیاز کل</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-pine-2">
            <div className="h-full rounded-full bg-pine" style={{ width: `${Math.round(level.ratio * 100)}%` }} />
          </div>
        </section>

        <section className="grid grid-cols-2 gap-2">
          <Info label="سؤال حل‌شده" value={num(stats.answered)} />
          <Info label="پاسخ درست" value={num(stats.correct)} />
          <Info label="درصد موفقیت" value={`${num(stats.accuracy)}٪`} />
          <Info label="بهترین روند" value={num(bestStreak)} />
          <Info label="روند فعلی" value={num(streak)} />
          <Info label="سؤال‌های نشان‌شده" value={num(saved.length)} />
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Bookmark className="size-4 text-brass" />
            سؤال‌های نشان‌شده
          </h2>
          {saved.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line px-4 py-5 text-sm text-muted">
              هنوز سؤالی نشان نشده. از صفحهٔ سؤال، علامت نشان را بزنید.
            </p>
          ) : (
            saved.map((question) => (
              <Link
                key={question.id}
                to="/question/$id"
                params={{ id: question.id }}
                className="flex items-center justify-between rounded-2xl border border-line bg-paper-2 px-3 py-3"
              >
                <span>
                  <span className="block text-sm font-semibold">{question.title}</span>
                  <span className="text-xs text-muted">{difficultyLabel(question.difficulty)}</span>
                </span>
                <ChevronLeft className="size-4 text-muted" />
              </Link>
            ))
          )}
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold">تاریخچه</h2>
          {activities.length === 0 ? (
            <p className="text-sm text-muted">تاریخچه‌ای نیست.</p>
          ) : (
            activities.map((activity) => {
              const known = activity.questionId ? findQuestion(activity.questionId) : undefined;
              const row = (
                <span className="flex items-center justify-between gap-3">
                  <span>
                    <span className="block text-sm font-medium">{activity.title}</span>
                    <span className="text-xs text-muted">
                      {activity.correct ? "درست" : "نادرست"}
                      {activity.points ? ` · ${num(activity.points)}` : ""} · {num(relativeFa(activity.at))}
                    </span>
                  </span>
                  {known ? <ChevronLeft className="size-4 text-muted" /> : null}
                </span>
              );
              return known ? (
                <Link key={activity.id} to="/question/$id" params={{ id: known.id }} className="rounded-2xl border border-line px-3 py-3">
                  {row}
                </Link>
              ) : (
                <div key={activity.id} className="rounded-2xl border border-line px-3 py-3">
                  {row}
                </div>
              );
            })
          )}
        </section>
      </div>
    </Shell>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-paper-2 px-3 py-3">
      <p className="text-lg font-bold tabular-nums">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
