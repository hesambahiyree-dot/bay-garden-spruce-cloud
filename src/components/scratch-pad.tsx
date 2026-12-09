import { Eraser, Hand, PenLine, Redo2, RotateCcw, Trash2, Undo2, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { PenName, Stroke } from "@/lib/draw";
import { uid } from "@/lib/math/types";
import { useApp } from "@/lib/store";

type View = { scale: number; panX: number; panY: number };

const COLORS: { id: Exclude<PenName, "erase">; label: string }[] = [
  { id: "ink", label: "مشکی" },
  { id: "pine", label: "سبز" },
  { id: "brass", label: "طلایی" },
];

function tokenColor(pen: Exclude<PenName, "erase">) {
  const name = pen === "ink" ? "--color-ink" : pen === "pine" ? "--color-pine" : "--color-brass";
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#1a1714";
}

export function ScratchPad({
  strokes,
  onStrokes,
  view,
  onViewChange,
  className,
  ruled = false,
  overlay,
}: {
  strokes: Stroke[];
  onStrokes: (strokes: Stroke[]) => void;
  view?: View;
  onViewChange?: (view: View) => void;
  className?: string;
  ruled?: boolean;
  overlay?: ReactNode;
}) {
  const theme = useApp((state) => state.theme);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tool, setTool] = useState<"pen" | "erase" | "pan">("pen");
  const [pen, setPen] = useState<Exclude<PenName, "erase">>("ink");
  const [live, setLive] = useState<Stroke | null>(null);
  const liveRef = useRef<Stroke | null>(null);
  const strokesRef = useRef(strokes);
  strokesRef.current = strokes;
  const [localView, setLocalView] = useState<View>({ scale: 1, panX: 0, panY: 0 });
  const [rev, setRev] = useState(0);
  const past = useRef<Stroke[][]>([]);
  const future = useRef<Stroke[][]>([]);
  const drawing = useRef(false);
  const panOrigin = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const current = view ?? localView;

  function setView(next: View) {
    if (onViewChange) onViewChange(next);
    else setLocalView(next);
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const observer = new ResizeObserver(() => setRev((value) => value + 1));
    observer.observe(parent);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width < 2 || height < 2) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const all = live ? [...strokes, live] : strokes;
    for (const stroke of all) {
      if (stroke.points.length === 0) continue;
      ctx.save();
      ctx.setTransform(
        dpr * current.scale,
        0,
        0,
        dpr * current.scale,
        dpr * current.panX,
        dpr * current.panY,
      );
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = stroke.size / current.scale;
      if (stroke.pen === "erase") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.strokeStyle = "#000";
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = tokenColor(stroke.pen);
      }
      ctx.beginPath();
      const first = stroke.points[0];
      if (!first) {
        ctx.restore();
        continue;
      }
      ctx.moveTo(first.x, first.y);
      if (stroke.points.length === 1) ctx.lineTo(first.x + 0.2, first.y);
      else for (const point of stroke.points.slice(1)) ctx.lineTo(point.x, point.y);
      ctx.stroke();
      ctx.restore();
    }
  }, [strokes, live, current.scale, current.panX, current.panY, rev, theme]);

  function worldPoint(event: PointerEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * canvas.clientWidth;
    const y = ((event.clientY - rect.top) / rect.height) * canvas.clientHeight;
    return { x: (x - current.panX) / current.scale, y: (y - current.panY) / current.scale };
  }

  function remember() {
    past.current.push(strokesRef.current);
    if (past.current.length > 30) past.current.shift();
    future.current = [];
    setRev((value) => value + 1);
  }

  function onDown(event: PointerEvent<HTMLCanvasElement>) {
    if (tool === "pan" && view) {
      panOrigin.current = { x: event.clientX, y: event.clientY, panX: current.panX, panY: current.panY };
      event.currentTarget.setPointerCapture(event.pointerId);
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = true;
    remember();
    const point = worldPoint(event);
    const stroke: Stroke = {
      id: uid(),
      pen: tool === "erase" ? "erase" : pen,
      size: tool === "erase" ? 18 : 2.6,
      points: [point],
    };
    liveRef.current = stroke;
    setLive(stroke);
  }

  function onMove(event: PointerEvent<HTMLCanvasElement>) {
    if (panOrigin.current && view) {
      const origin = panOrigin.current;
      setView({
        scale: current.scale,
        panX: origin.panX + (event.clientX - origin.x),
        panY: origin.panY + (event.clientY - origin.y),
      });
      return;
    }
    const currentLive = liveRef.current;
    if (!drawing.current || !currentLive) return;
    const point = worldPoint(event);
    const last = currentLive.points[currentLive.points.length - 1];
    if (last && Math.hypot(point.x - last.x, point.y - last.y) < 1.4 / current.scale) return;
    const next = { ...currentLive, points: [...currentLive.points, point] };
    liveRef.current = next;
    setLive(next);
  }

  function onUp() {
    panOrigin.current = null;
    const done = liveRef.current;
    if (!drawing.current || !done) return;
    drawing.current = false;
    liveRef.current = null;
    const next = [...strokesRef.current, done];
    let total = next.reduce((sum, stroke) => sum + stroke.points.length, 0);
    const trimmed = next.slice();
    while (total > 2000 && trimmed.length > 1) {
      total -= trimmed[0]?.points.length ?? 0;
      trimmed.shift();
    }
    setLive(null);
    onStrokes(trimmed);
  }

  function undo() {
    const prev = past.current.pop();
    if (!prev) return;
    future.current.push(strokes);
    onStrokes(prev);
    setRev((value) => value + 1);
  }

  function redo() {
    const next = future.current.pop();
    if (!next) return;
    past.current.push(strokes);
    onStrokes(next);
    setRev((value) => value + 1);
  }

  function zoom(factor: number) {
    if (!view || !onViewChange) return;
    const canvas = canvasRef.current;
    const width = canvas?.clientWidth ?? 200;
    const height = canvas?.clientHeight ?? 200;
    const nextScale = Math.max(0.6, Math.min(2.8, current.scale * factor));
    const cx = width / 2;
    const cy = height / 2;
    const worldX = (cx - current.panX) / current.scale;
    const worldY = (cy - current.panY) / current.scale;
    onViewChange({
      scale: nextScale,
      panX: cx - worldX * nextScale,
      panY: cy - worldY * nextScale,
    });
  }

  return (
    <div className={cn("flex min-h-0 flex-col", className)}>
      <div className="flex gap-1.5 overflow-x-auto px-3 py-2">
        <ToolButton label="قلم" pressed={tool === "pen"} onClick={() => setTool("pen")}>
          <PenLine className="size-5" />
        </ToolButton>
        <ToolButton label="پاک‌کن" pressed={tool === "erase"} onClick={() => setTool("erase")}>
          <Eraser className="size-5" />
        </ToolButton>
        {COLORS.map((color) => (
          <ToolButton key={color.id} label={color.label} pressed={pen === color.id && tool === "pen"} onClick={() => { setPen(color.id); setTool("pen"); }}>
            <span
              className={cn(
                "size-4 rounded-full border border-line",
                color.id === "ink" && "bg-ink",
                color.id === "pine" && "bg-pine",
                color.id === "brass" && "bg-brass",
              )}
            />
          </ToolButton>
        ))}
        <ToolButton label="برگرداندن" onClick={undo} disabled={past.current.length === 0}>
          <Undo2 className="size-5" />
        </ToolButton>
        <ToolButton label="از نو" onClick={redo} disabled={future.current.length === 0}>
          <Redo2 className="size-5" />
        </ToolButton>
        <ToolButton
          label="پاک کردن طرح"
          onClick={() => {
            remember();
            onStrokes([]);
          }}
        >
          <Trash2 className="size-5" />
        </ToolButton>
        {view && onViewChange ? (
          <>
            <ToolButton label="بزرگ‌نمایی" onClick={() => zoom(1.2)}>
              <ZoomIn className="size-5" />
            </ToolButton>
            <ToolButton label="کوچک‌نمایی" onClick={() => zoom(1 / 1.2)}>
              <ZoomOut className="size-5" />
            </ToolButton>
            <ToolButton label="جابه‌جایی" pressed={tool === "pan"} onClick={() => setTool("pan")}>
              <Hand className="size-5" />
            </ToolButton>
            <ToolButton label="نمای اول" onClick={() => onViewChange({ scale: 1, panX: 0, panY: 0 })}>
              <RotateCcw className="size-5" />
            </ToolButton>
          </>
        ) : null}
      </div>
      <div className={cn("relative min-h-0 flex-1", ruled && "paper-sheet")}>
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full touch-none"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        />
        {overlay}
      </div>
    </div>
  );
}

function ToolButton({
  children,
  label,
  pressed,
  disabled,
  onClick,
}: {
  children: ReactNode;
  label: string;
  pressed?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-xl border border-line disabled:opacity-40",
        pressed ? "bg-pine text-paper" : "bg-paper-2 text-ink",
      )}
    >
      {children}
    </button>
  );
}
