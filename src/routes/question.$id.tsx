import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { MathEditor } from "@/components/math-editor";
import { MathView } from "@/components/math-view";
import { RichText } from "@/components/rich-text";
import { ScratchPad } from "@/components/scratch-pad";
import { Shell, useHydrated } from "@/components/shell";
import { Button } from "@/components/ui";
import { filterQuestions, findQuestion, visibleQuestions } from "@/data/bank";
import { difficultyLabel, topicLabel } from "@/data/topics";
import { formatDigits } from "@/lib/digits";
import { serialize } from "@/lib/math/serialize";
import { parseMath } from "@/lib/math/parse";
import type { Row } from "@/lib/math/types";
import { pointsFor, useApp, type Attempt } from "@/lib/store";
import type { Stroke } from "@/lib/draw";

export const Route = createFileRoute("/question/$id")({
  component: QuestionPage,
});

const EMPTY_STROKES: Stroke[] = [];

function QuestionPage() {
  const { id } = Route.useParams();
  const question = findQuestion(id);
  const hydrated = useHydrated();
  const digits = useApp((state) => state.digits);
  const scoring = useApp((state) => state.scoring);
  const filter = useApp((state) => state.filter);
  const attempt = useApp((state) => state.attempts[id]);
  const marked = useApp((state) => state.bookmarks.includes(id));
  const draft = useApp((state) => state.drafts[id]);
  const scratch = useApp((state) => state.scratches[id]) ?? EMPTY_STROKES;
  const toggleBookmark = useApp((state) => state.toggleBookmark);
  const saveDraft = useApp((state) => state.saveDraft);
  const saveScratch = useApp((state) => state.saveScratch);
  const reveal = useApp((state) => state.reveal);
  const submit = useApp((state) => state.submit);
  const [row, setRow] = useState<Row>([]);
  const [note, setNote] = useState<string | null>(null);
  const [solution, setSolution] = useState(false);
  const [scratchOpen, setScratchOpen] = useState(false);
  const num = (value: string | number) => formatDigits(value, digits);

  useEffect(() => {
    if (!hydrated) return;
    setNote(null);
    setSolution(false);
    setScratchOpen(false);
    setRow(useApp.getState().drafts[id] ?? []);
  }, [id, hydrated]);

  if (!question) {
    return (
      <Shell nav={false}>
        <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
          <h1 className="text-xl font-bold">این سؤال در دسترس نیست</h1>
          <p className="text-sm text-muted">یا منتشر نشده، یا در این نسخه داخل بستهٔ آینده است.</p>
          <Link to="/practice" className="min-h-11 rounded-2xl bg-pine px-4 py-3 text-sm font-semibold text-paper">
            بازگشت به تمرین
          </Link>
        </div>
      </Shell>
    );
  }

  const pool = filterQuestions(visibleQuestions(), filter);
  const list = pool.some((item) => item.id === question.id) ? pool : visibleQuestions();
  const index = list.findIndex((item) => item.id === question.id);
  const prev = index > 0 ? list[index - 1] : undefined;
  const next = index >= 0 && index < list.length - 1 ? list[index + 1] : undefined;
  const points = pointsFor(question, scoring);

  function onSubmit() {
    const raw = serialize(row);
    if (!raw.trim()) {
      setNote("اول یک پاسخ بنویسید.");
      return;
    }
    const result = submit(question!, raw);
    if (result.kind === "correct") setNote(`درست بود. ${num(result.awarded)} امتیاز گرفتید.`);
    else if (result.kind === "seen") setNote("درست است، ولی چون پاسخنامه را دیده‌اید امتیازی ثبت نشد.");
    else if (result.kind === "already") setNote("این سؤال را قبلاً درست حل کرده‌اید.");
    else setNote("این پاسخ با پاسخ ذخیره شده یکی نیست. می‌توانید اصلاح کنید یا پاسخنامه را ببینید.");
  }

  return (
    <Shell nav={false}>
      <div className="flex h-dvh flex-col">
        <header className="flex items-center gap-2 border-b border-line px-3 py-2">
          <Link to="/practice" aria-label="بازگشت" className="flex size-11 items-center justify-center">
            <ChevronRight className="size-5" />
          </Link>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{question.title}</p>
            <p className="truncate text-xs text-muted">
              {topicLabel(question.topic)} · {difficultyLabel(question.difficulty)} · {num(points)} امتیاز
              {list.length ? ` · ${num(index + 1)} از ${num(list.length)}` : ""}
            </p>
          </div>
          <button
            type="button"
            aria-label={marked ? "برداشتن نشان" : "نشان کردن"}
            aria-pressed={marked}
            onClick={() => toggleBookmark(question.id)}
            className="flex size-11 items-center justify-center"
          >
            <Bookmark className={marked ? "size-5 fill-brass text-brass" : "size-5"} />
          </button>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
          <RichText text={question.prompt} digits={digits} className="text-base" />
          <div className="mt-4">
            <button
              type="button"
              aria-expanded={scratchOpen}
              onClick={() => setScratchOpen((open) => !open)}
              className="text-sm font-semibold text-pine"
            >
              {scratchOpen ? "بستن دفترچهٔ محاسبه" : "دفترچهٔ محاسبه"}
            </button>
            {scratchOpen ? (
              <div className="mt-2 h-64 overflow-hidden rounded-2xl border border-line">
                <ScratchPad
                  className="h-full"
                  ruled
                  strokes={scratch}
                  onStrokes={(strokes) => saveScratch(question.id, strokes)}
                />
              </div>
            ) : null}
          </div>
          {note ? (
            <p className="mt-4 rounded-2xl bg-pine-2 px-3 py-3 text-sm text-pine" role="status">
              {note}
            </p>
          ) : null}
          {attempt ? <AttemptLine attempt={attempt} digits={digits} /> : null}
          {solution ? (
            <section className="mt-4 rounded-2xl border border-line bg-paper-2 p-4">
              <h2 className="text-base font-bold">پاسخنامه</h2>
              <ol className="mt-3 flex flex-col gap-3">
                {question.steps.map((step, stepIndex) => (
                  <li key={step.title}>
                    <p className="text-sm font-semibold">
                      {num(stepIndex + 1)}. {step.title}
                    </p>
                    <RichText text={step.body} digits={digits} className="text-sm text-muted" />
                  </li>
                ))}
              </ol>
              <div className="mt-4 border-t border-line pt-3">
                <p className="text-xs text-muted">جواب نهایی</p>
                <div className="mt-1" dir="ltr">
                  <MathView row={parseMath(question.answer)} digits={digits} />
                </div>
              </div>
            </section>
          ) : null}
        </main>

        <footer className="safe-bottom border-t border-line bg-paper">
          <div className="grid grid-cols-2 gap-2 px-3 py-2">
            {prev ? (
              <Link
                to="/question/$id"
                params={{ id: prev.id }}
                className="flex min-h-11 items-center justify-center gap-1 rounded-xl border border-line text-sm"
              >
                <ChevronRight className="size-4" />
                قبلی
              </Link>
            ) : (
              <span className="flex min-h-11 items-center justify-center rounded-xl border border-line text-sm text-muted">
                قبلی
              </span>
            )}
            {next ? (
              <Link
                to="/question/$id"
                params={{ id: next.id }}
                className="flex min-h-11 items-center justify-center gap-1 rounded-xl border border-line text-sm"
              >
                بعدی
                <ChevronLeft className="size-4" />
              </Link>
            ) : (
              <span className="flex min-h-11 items-center justify-center rounded-xl border border-line text-sm text-muted">
                بعدی
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 px-3 pb-2">
            <Button onClick={onSubmit}>ثبت پاسخ</Button>
            <Button
              variant="line"
              onClick={() => {
                if (!solution) reveal(question.id);
                setSolution((open) => !open);
              }}
            >
              {solution ? "بستن پاسخنامه" : "پاسخنامه"}
            </Button>
          </div>
          {!attempt?.correct && !attempt?.locked ? (
            <p className="px-4 pb-2 text-center text-xs text-muted">اگر پاسخنامه را باز کنید، امتیاز این سؤال ثبت نمی‌شود.</p>
          ) : null}
          {hydrated ? (
            <div className="max-h-[48dvh] overflow-y-auto">
              <MathEditor
                key={id}
                initial={draft ?? []}
                digits={digits}
                onChange={(next) => {
                  setRow(next);
                  saveDraft(id, next);
                }}
              />
            </div>
          ) : (
            <div className="mx-4 mb-3 min-h-16 rounded-2xl border border-line" />
          )}
        </footer>
      </div>
    </Shell>
  );
}

function AttemptLine({ attempt, digits }: { attempt: Attempt; digits: "fa" | "en" }) {
  if (!attempt.submitted) return null;
  return (
    <p className="mt-3 text-sm text-muted">
      آخرین ثبت: {attempt.correct ? "درست" : "نادرست"}
      {attempt.points > 0 ? ` · ${formatDigits(attempt.points, digits)} امتیاز` : ""}
    </p>
  );
}
