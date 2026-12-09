import { useRef, useState, type ReactNode } from "react";
import { CornerUpLeft, Delete, Redo2, Undo2 } from "lucide-react";
import { MathKeyboard } from "@/components/math-keyboard";
import { MathView } from "@/components/math-view";
import type { DigitStyle } from "@/lib/digits";
import { reduce, type Action } from "@/lib/math/edit";
import { emptyCaret, type Caret, type Row } from "@/lib/math/types";

type Snap = { row: Row; caret: Caret };

export function MathEditor({
  initial,
  digits,
  onChange,
}: {
  initial: Row;
  digits: DigitStyle;
  onChange?: (row: Row) => void;
}) {
  const [row, setRow] = useState<Row>(initial);
  const [caret, setCaret] = useState<Caret>(emptyCaret());
  const [past, setPast] = useState<Snap[]>([]);
  const [future, setFuture] = useState<Snap[]>([]);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  function publish(nextRow: Row, nextCaret: Caret) {
    setRow(nextRow);
    setCaret(nextCaret);
    onChangeRef.current?.(nextRow);
  }

  function commit(next: { row: Row; caret: Caret }) {
    setPast((items) => [...items, { row, caret }].slice(-40));
    setFuture([]);
    publish(next.row, next.caret);
  }

  function apply(action: Action) {
    const next = reduce(row, caret, action);
    const movement =
      action.t === "left" ||
      action.t === "right" ||
      action.t === "out" ||
      (action.t === "close" && next.row === row);
    if (movement) {
      setCaret(next.caret);
      return;
    }
    commit(next);
  }

  function undo() {
    const prev = past[past.length - 1];
    if (!prev) return;
    setPast((items) => items.slice(0, -1));
    setFuture((items) => [{ row, caret }, ...items]);
    publish(prev.row, prev.caret);
  }

  function redo() {
    const next = future[0];
    if (!next) return;
    setFuture((items) => items.slice(1));
    setPast((items) => [...items, { row, caret }]);
    publish(next.row, next.caret);
  }

  return (
    <div>
      <div className="px-4 pb-2">
        <div className="relative min-h-16 rounded-2xl border border-line bg-paper-2 px-3 py-3">
          {row.length === 0 ? (
            <p className="pointer-events-none text-sm text-muted">پاسخ را با صفحه‌کلید بنویسید</p>
          ) : null}
          <MathView row={row} digits={digits} caret={caret} onCaret={setCaret} />
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1.5 px-3 pb-2">
        <IconButton label="برگرداندن" disabled={past.length === 0} onClick={undo}>
          <Undo2 className="size-5" />
        </IconButton>
        <IconButton label="از نو" disabled={future.length === 0} onClick={redo}>
          <Redo2 className="size-5" />
        </IconButton>
        <IconButton label="حرکت به چپ" onClick={() => apply({ t: "left" })}>
          <span aria-hidden>←</span>
        </IconButton>
        <IconButton label="حرکت به راست" onClick={() => apply({ t: "right" })}>
          <span aria-hidden>→</span>
        </IconButton>
        <IconButton label="خروج از ساختار" onClick={() => apply({ t: "out" })}>
          <CornerUpLeft className="size-5" />
        </IconButton>
        <IconButton label="حذف" onClick={() => apply({ t: "back" })}>
          <Delete className="size-5" />
        </IconButton>
        <IconButton label="پاک کردن عبارت" onClick={() => apply({ t: "clear" })}>
          <span aria-hidden className="text-xs font-semibold">
            پاک
          </span>
        </IconButton>
      </div>
      <MathKeyboard onAction={apply} />
    </div>
  );
}

function IconButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onPointerDown={(event) => event.preventDefault()}
      onClick={onClick}
      className="flex min-h-11 items-center justify-center rounded-xl border border-line bg-paper-2 text-ink disabled:opacity-40"
    >
      {children}
    </button>
  );
}
