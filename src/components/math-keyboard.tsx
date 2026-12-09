import { useState } from "react";
import { cn } from "@/lib/cn";
import { formatDigits } from "@/lib/digits";
import type { Action } from "@/lib/math/edit";
import { useApp } from "@/lib/store";

type Key = { label: string; action: Action; tone?: "soft" };

const numbers: Key[] = [
  { label: "7", action: { t: "sym", v: "7" } },
  { label: "8", action: { t: "sym", v: "8" } },
  { label: "9", action: { t: "sym", v: "9" } },
  { label: "÷", action: { t: "sym", v: "÷" } },
  { label: "√", action: { t: "sqrt" }, tone: "soft" },
  { label: "کسر", action: { t: "frac" }, tone: "soft" },
  { label: "4", action: { t: "sym", v: "4" } },
  { label: "5", action: { t: "sym", v: "5" } },
  { label: "6", action: { t: "sym", v: "6" } },
  { label: "×", action: { t: "sym", v: "×" } },
  { label: "توان", action: { t: "sup" }, tone: "soft" },
  { label: "زیر", action: { t: "sub" }, tone: "soft" },
  { label: "1", action: { t: "sym", v: "1" } },
  { label: "2", action: { t: "sym", v: "2" } },
  { label: "3", action: { t: "sym", v: "3" } },
  { label: "−", action: { t: "sym", v: "−" } },
  { label: "(", action: { t: "group", style: "round" }, tone: "soft" },
  { label: ")", action: { t: "close", ch: ")" } },
  { label: "0", action: { t: "sym", v: "0" } },
  { label: ".", action: { t: "sym", v: "." } },
  { label: "=", action: { t: "sym", v: "=" } },
  { label: "+", action: { t: "sym", v: "+" } },
  { label: "|x|", action: { t: "group", style: "abs" }, tone: "soft" },
  { label: "⌫", action: { t: "back" } },
];

const symbols: Key[] = [
  { label: "x", action: { t: "sym", v: "x" } },
  { label: "y", action: { t: "sym", v: "y" } },
  { label: "z", action: { t: "sym", v: "z" } },
  { label: "a", action: { t: "sym", v: "a" } },
  { label: "b", action: { t: "sym", v: "b" } },
  { label: "π", action: { t: "sym", v: "π" } },
  { label: "<", action: { t: "sym", v: "<" } },
  { label: ">", action: { t: "sym", v: ">" } },
  { label: "≤", action: { t: "sym", v: "≤" } },
  { label: "≥", action: { t: "sym", v: "≥" } },
  { label: "≠", action: { t: "sym", v: "≠" } },
  { label: "°", action: { t: "sym", v: "°" } },
  { label: "[", action: { t: "group", style: "square" }, tone: "soft" },
  { label: "]", action: { t: "close", ch: "]" } },
  { label: "ⁿ√", action: { t: "nroot" }, tone: "soft" },
  { label: "∠", action: { t: "sym", v: "∠" } },
  { label: "△", action: { t: "sym", v: "△" } },
  { label: "⌫", action: { t: "back" } },
];

export function MathKeyboard({ onAction }: { onAction: (action: Action) => void }) {
  const digits = useApp((state) => state.digits);
  const [panel, setPanel] = useState<"num" | "sym">("num");
  const keys = panel === "num" ? numbers : symbols;
  return (
    <div className="border-t border-line bg-paper pt-2">
      <div className="mb-2 grid grid-cols-2 gap-2 px-3">
        <PanelButton pressed={panel === "num"} onClick={() => setPanel("num")}>
          اعداد
        </PanelButton>
        <PanelButton pressed={panel === "sym"} onClick={() => setPanel("sym")}>
          نمادها
        </PanelButton>
      </div>
      <div className="grid grid-cols-6 gap-1.5 px-3 pb-3">
        {keys.map((key) => (
          <button
            key={key.label + panel}
            type="button"
            aria-label={key.label}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => onAction(key.action)}
            className={cn(
              "min-h-11 rounded-xl border border-line text-base font-semibold transition-transform duration-150 active:scale-[0.96]",
              key.tone === "soft" ? "bg-pine-2 text-pine" : "bg-paper-2 text-ink",
            )}
          >
            {formatDigits(key.label, digits)}
          </button>
        ))}
      </div>
    </div>
  );
}

function PanelButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onPointerDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-xl text-sm font-semibold",
        pressed ? "bg-pine text-paper" : "bg-paper-2 text-muted",
      )}
    >
      {children}
    </button>
  );
}
