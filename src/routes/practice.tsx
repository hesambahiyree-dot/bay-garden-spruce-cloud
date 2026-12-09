import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Bookmark, Check, ChevronLeft } from "lucide-react";
import { Shell } from "@/components/shell";
import { TopicIcon } from "@/components/topic-icon";
import { Button, Chip } from "@/components/ui";
import { filterQuestions, visibleQuestions } from "@/data/bank";
import { DIFFICULTIES, TOPICS, difficultyLabel, topicLabel } from "@/data/topics";
import type { Difficulty, TopicId } from "@/data/types";
import { formatDigits } from "@/lib/digits";
import { pointsFor, useApp } from "@/lib/store";

export const Route = createFileRoute("/practice")({
  component: PracticePage,
});

function PracticePage() {
  const navigate = useNavigate();
  const filter = useApp((state) => state.filter);
  const setFilter = useApp((state) => state.setFilter);
  const attempts = useApp((state) => state.attempts);
  const bookmarks = useApp((state) => state.bookmarks);
  const scoring = useApp((state) => state.scoring);
  const digits = useApp((state) => state.digits);
  const questions = filterQuestions(visibleQuestions(), filter);
  const num = (value: string | number) => formatDigits(value, digits);

  function openFirst() {
    const next = questions.find((question) => !attempts[question.id]?.correct) ?? questions[0];
    if (!next) return;
    void navigate({ to: "/question/$id", params: { id: next.id } });
  }

  return (
    <Shell>
      <div className="flex flex-col gap-4 px-4 pt-6 pb-28">
        <header>
          <h1 className="text-2xl font-bold">تمرین</h1>
          <p className="text-sm text-muted">موضوع و سطح را انتخاب کنید. حل سؤال خودکار نیست.</p>
        </header>

        <div className="flex gap-2 overflow-x-auto pb-1">
          <Chip pressed={filter.topic === "all"} onClick={() => setFilter({ ...filter, topic: "all" })}>
            همه
          </Chip>
          {TOPICS.map((topic) => (
            <Chip
              key={topic.id}
              pressed={filter.topic === topic.id}
              onClick={() => setFilter({ ...filter, topic: topic.id as TopicId })}
            >
              {topic.label}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Chip pressed={filter.difficulty === "all"} onClick={() => setFilter({ ...filter, difficulty: "all" })}>
            هر سطح
          </Chip>
          {DIFFICULTIES.map((item) => (
            <Chip
              key={item.id}
              pressed={filter.difficulty === item.id}
              onClick={() => setFilter({ ...filter, difficulty: item.id as Difficulty })}
            >
              {item.label}
            </Chip>
          ))}
        </div>

        {questions.length > 0 ? (
          <Button onClick={openFirst}>شروع از اولین سؤال حل‌نشده</Button>
        ) : null}

        {questions.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line px-4 py-8 text-center text-sm text-muted">
            سؤالی با این فیلتر پیدا نشد. فیلتر را عوض کنید یا بعداً به بانک سؤال اضافه کنید.
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {questions.map((question, index) => {
              const attempt = attempts[question.id];
              return (
                <li key={question.id}>
                  <Link
                    to="/question/$id"
                    params={{ id: question.id }}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-paper-2 px-3 py-3"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-pine-2 text-pine">
                      <TopicIcon id={question.topic} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {num(index + 1)}. {question.title}
                      </span>
                      <span className="text-xs text-muted">
                        {topicLabel(question.topic)} · {difficultyLabel(question.difficulty)} · {num(pointsFor(question, scoring))} امتیاز
                      </span>
                    </span>
                    {bookmarks.includes(question.id) ? <Bookmark className="size-4 text-brass" /> : null}
                    {attempt?.correct ? <Check className="size-4 text-pine" /> : null}
                    <ChevronLeft className="size-4 text-muted" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Shell>
  );
}
