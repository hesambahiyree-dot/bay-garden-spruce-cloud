import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, ChevronLeft, Settings } from "lucide-react";
import { Logo } from "@/components/logo";
import { Shell } from "@/components/shell";
import { TopicIcon } from "@/components/topic-icon";
import { Button } from "@/components/ui";
import { visibleQuestions } from "@/data/bank";
import { TOPICS } from "@/data/topics";
import { formatDigits, relativeFa } from "@/lib/digits";
import { levelFor } from "@/lib/levels";
import { statsOf, useApp } from "@/lib/store";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const navigate = useNavigate();
  const name = useApp((state) => state.name);
  const points = useApp((state) => state.points);
  const streak = useApp((state) => state.streak);
  const digits = useApp((state) => state.digits);
  const attempts = useApp((state) => state.attempts);
  const activities = useApp((state) => state.activities);
  const setFilter = useApp((state) => state.setFilter);
  const questions = visibleQuestions();
  const stats = statsOf(attempts);
  const level = levelFor(points);
  const num = (value: string | number) => formatDigits(value, digits);

  function start() {
    setFilter({ topic: "all", difficulty: "all" });
    const next = questions.find((question) => !attempts[question.id]?.correct) ?? questions[0];
    if (!next) return;
    void navigate({ to: "/question/$id", params: { id: next.id } });
  }

  return (
    <Shell>
      <div className="flex flex-col gap-6 px-4 pt-6 pb-28">
        <header className="rise flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <p className="text-sm text-muted">سلام {name}</p>
              <h1 className="text-2xl font-bold">چالش ریاضی</h1>
            </div>
          </div>
          <Link
            to="/settings"
            aria-label="تنظیمات"
            className="flex size-11 items-center justify-center rounded-2xl border border-line bg-paper-2"
          >
            <Settings className="size-5" />
          </Link>
        </header>

        <section className="rise rise-2 rounded-3xl border border-line bg-paper-2 p-5">
          <p className="text-sm text-muted">امتیاز فعلی</p>
          <p className="mt-1 text-4xl font-bold tabular-nums text-pine">{num(points)}</p>
          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="font-semibold">{level.current.name}</span>
            <span className="text-muted">
              {level.next ? `${num(level.remain)} امتیاز تا ${level.next.name}` : "بالاترین سطح"}
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-pine-2">
            <div className="h-full rounded-full bg-pine" style={{ width: `${Math.round(level.ratio * 100)}%` }} />
          </div>
        </section>

        <section className="rise rise-3 grid grid-cols-3 gap-2">
          <Stat label="پاسخ‌داده‌شده" value={num(stats.answered)} />
          <Stat label="درصد موفقیت" value={`${num(stats.accuracy)}٪`} />
          <Stat label="روند درست" value={num(streak)} />
        </section>

        {questions.length > 0 ? (
          <Button onClick={start}>شروع تمرین</Button>
        ) : (
          <p className="rounded-2xl border border-line bg-paper-2 px-4 py-6 text-center text-sm text-muted">
            هنوز سؤال منتشرشده‌ای در بانک نیست.
          </p>
        )}

        <Link
          to="/notebook"
          className="flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-line bg-paper-2 text-sm font-semibold"
        >
          <BookOpen className="size-4" />
          دفتر ریاضی
        </Link>

        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">دسته‌بندی سؤال‌ها</h2>
            <Link to="/practice" className="text-sm font-medium text-pine">
              همه
            </Link>
          </div>
          {questions.length === 0 ? (
            <p className="text-sm text-muted">با اضافه شدن سؤال، دسته‌ها این‌جا پر می‌شوند.</p>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {TOPICS.map((topic) => {
                const list = questions.filter((question) => question.topic === topic.id);
                const solved = list.filter((question) => attempts[question.id]?.correct).length;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => {
                      setFilter({ topic: topic.id, difficulty: "all" });
                      void navigate({ to: "/practice" });
                    }}
                    className="flex min-h-24 flex-col items-start gap-2 rounded-2xl border border-line bg-paper-2 p-3 text-start"
                  >
                    <span className="flex size-9 items-center justify-center rounded-xl bg-pine-2 text-pine">
                      <TopicIcon id={topic.id} className="size-4" />
                    </span>
                    <span className="text-sm font-semibold leading-5">{topic.label}</span>
                    <span className="text-xs text-muted">
                      {num(solved)} از {num(list.length)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-bold">آخرین فعالیت‌ها</h2>
          {activities.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line px-4 py-5 text-sm text-muted">
              هنوز فعالیتی ثبت نشده. با یک سؤال کوتاه شروع کنید.
            </p>
          ) : (
            activities.slice(0, 5).map((activity) => {
              const body = (
                <span className="flex items-center justify-between gap-3">
                  <span>
                    <span className="block text-sm font-medium">{activity.title}</span>
                    <span className="text-xs text-muted">
                      {activity.correct ? "درست" : "نادرست"}
                      {activity.points ? ` · ${num(activity.points)} امتیاز` : ""} · {num(relativeFa(activity.at))}
                    </span>
                  </span>
                  <ChevronLeft className="size-4 text-muted" />
                </span>
              );
              return activity.questionId ? (
                <Link
                  key={activity.id}
                  to="/question/$id"
                  params={{ id: activity.questionId }}
                  className="rounded-2xl border border-line bg-paper-2 px-3 py-3"
                >
                  {body}
                </Link>
              ) : (
                <div key={activity.id} className="rounded-2xl border border-line bg-paper-2 px-3 py-3">
                  {body}
                </div>
              );
            })
          )}
        </section>

        <p className="text-center text-xs text-muted">
          {num(stats.known)} سؤال آزمایشی در این نسخه. سؤال‌های تازه را بعداً به بانک اضافه می‌کنید.
        </p>
      </div>
    </Shell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-paper-2 px-2 py-3 text-center">
      <p className="text-lg font-bold tabular-nums">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
