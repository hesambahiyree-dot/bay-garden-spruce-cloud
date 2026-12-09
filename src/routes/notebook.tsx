import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, X } from "lucide-react";
import { useState } from "react";
import { MathEditor } from "@/components/math-editor";
import { MathView } from "@/components/math-view";
import { ScratchPad } from "@/components/scratch-pad";
import { Shell, useHydrated } from "@/components/shell";
import { Chip } from "@/components/ui";
import { blankPage, type Sticker } from "@/lib/draw";
import { formatDigits } from "@/lib/digits";
import { uid, type Row } from "@/lib/math/types";
import { useApp } from "@/lib/store";

export const Route = createFileRoute("/notebook")({
  component: NotebookPage,
});

function NotebookPage() {
  const hydrated = useHydrated();
  const pages = useApp((state) => state.pages);
  const pageId = useApp((state) => state.pageId);
  const setPages = useApp((state) => state.setPages);
  const digits = useApp((state) => state.digits);
  const [mathOn, setMathOn] = useState(false);
  const [row, setRow] = useState<Row>([]);
  const [confirmClear, setConfirmClear] = useState(false);
  const page = pages.find((item) => item.id === pageId) ?? pages[0];
  const num = (value: number) => formatDigits(value, digits);

  function update(partial: Partial<NonNullable<typeof page>>) {
    const current = useApp.getState();
    const active = current.pages.find((item) => item.id === current.pageId) ?? current.pages[0];
    if (!active) return;
    current.setPages(
      current.pages.map((item) => (item.id === active.id ? { ...item, ...partial } : item)),
      active.id,
    );
  }

  function placeMath() {
    const current = useApp.getState();
    const active = current.pages.find((item) => item.id === current.pageId) ?? current.pages[0];
    if (!active || row.length === 0) return;
    const sticker: Sticker = {
      id: uid(),
      x: (32 - active.panX) / active.scale,
      y: (32 - active.panY) / active.scale,
      row,
    };
    update({ stickers: [...active.stickers, sticker].slice(-30) });
    setRow([]);
    setMathOn(false);
  }

  if (!hydrated || !page) {
    return (
      <Shell nav={false}>
        <div className="px-4 py-8 text-sm text-muted">دفتر در حال باز شدن است.</div>
      </Shell>
    );
  }

  return (
    <Shell nav={false}>
      <div className="flex h-dvh flex-col">
        <header className="flex items-center gap-2 border-b border-line px-2 py-2">
          <Link to="/" aria-label="خانه" className="flex size-11 items-center justify-center">
            <ChevronRight className="size-5" />
          </Link>
          <h1 className="flex-1 text-base font-bold">دفتر ریاضی</h1>
          <button type="button" className="px-2 text-sm font-semibold text-pine" onClick={() => setMathOn((open) => !open)}>
            {mathOn ? "بستن عبارت" : "عبارت ریاضی"}
          </button>
        </header>
        <div className="flex gap-2 overflow-x-auto px-3 py-2">
          {pages.map((item, index) => (
            <Chip key={item.id} pressed={item.id === page.id} onClick={() => setPages(pages, item.id)}>
              صفحه {num(index + 1)}
            </Chip>
          ))}
          <Chip
            disabled={pages.length >= 8}
            onClick={() => {
              if (pages.length >= 8) return;
              const next = blankPage(uid());
              setPages([...pages, next], next.id);
            }}
          >
            صفحه جدید
          </Chip>
          {pages.length > 1 ? (
            <Chip
              onClick={() => {
                const rest = pages.filter((item) => item.id !== page.id);
                setPages(rest, rest[0]?.id);
              }}
            >
              حذف صفحه
            </Chip>
          ) : null}
        </div>
        <ScratchPad
          className="min-h-0 flex-1"
          ruled
          strokes={page.strokes}
          onStrokes={(strokes) => update({ strokes })}
          view={{ scale: page.scale, panX: page.panX, panY: page.panY }}
          onViewChange={(view) => update(view)}
          overlay={
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {page.stickers.map((sticker) => (
                <div
                  key={sticker.id}
                  className="pointer-events-auto absolute flex items-start gap-1 rounded-xl border border-line bg-paper-2 px-2 py-1"
                  style={{
                    left: page.panX + sticker.x * page.scale,
                    top: page.panY + sticker.y * page.scale,
                    transform: `scale(${page.scale})`,
                    transformOrigin: "top left",
                  }}
                  onPointerDown={(event) => {
                    event.stopPropagation();
                    event.preventDefault();
                    const startX = event.clientX;
                    const startY = event.clientY;
                    const origin = { x: sticker.x, y: sticker.y };
                    const scale = page.scale || 1;
                    const move = (ev: PointerEvent) => {
                      update({
                        stickers: (useApp.getState().pages.find((item) => item.id === page.id)?.stickers ?? []).map((item) =>
                          item.id === sticker.id
                            ? {
                                ...item,
                                x: origin.x + (ev.clientX - startX) / scale,
                                y: origin.y + (ev.clientY - startY) / scale,
                              }
                            : item,
                        ),
                      });
                    };
                    const up = () => {
                      window.removeEventListener("pointermove", move);
                      window.removeEventListener("pointerup", up);
                    };
                    window.addEventListener("pointermove", move);
                    window.addEventListener("pointerup", up);
                  }}
                >
                  <span dir="ltr">
                    <MathView row={sticker.row} digits={digits} className="text-base" />
                  </span>
                  <button
                    type="button"
                    aria-label="حذف عبارت"
                    className="flex size-7 items-center justify-center text-muted"
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={() => update({ stickers: page.stickers.filter((item) => item.id !== sticker.id) })}
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ))}
            </div>
          }
        />
        <div className="safe-bottom border-t border-line">
          {confirmClear ? (
            <div className="grid grid-cols-2 gap-2 px-3 py-3">
              <button
                type="button"
                className="min-h-11 rounded-xl bg-brass text-sm font-semibold text-paper"
                onClick={() => {
                  update({ strokes: [], stickers: [] });
                  setConfirmClear(false);
                }}
              >
                پاک شود
              </button>
              <button type="button" className="min-h-11 rounded-xl border border-line text-sm" onClick={() => setConfirmClear(false)}>
                انصراف
              </button>
            </div>
          ) : (
            <div className="px-3 py-2">
              <button type="button" className="min-h-11 w-full rounded-xl border border-line text-sm" onClick={() => setConfirmClear(true)}>
                پاک کردن کل صفحه
              </button>
            </div>
          )}
          {mathOn ? (
            <div className="max-h-[48dvh] overflow-y-auto">
              <MathEditor initial={row} digits={digits} onChange={setRow} />
              <div className="px-3 pb-3">
                <button
                  type="button"
                  disabled={row.length === 0}
                  onClick={placeMath}
                  className="min-h-11 w-full rounded-2xl bg-pine text-sm font-semibold text-paper disabled:opacity-50"
                >
                  گذاشتن روی کاغذ
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </Shell>
  );
}
