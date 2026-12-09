import type { ReactNode } from "react";
import { formatDigits, type DigitStyle } from "@/lib/digits";
import { cn } from "@/lib/cn";
import type { Caret, Node, Row, Step } from "@/lib/math/types";
import { serialize } from "@/lib/math/serialize";

function samePath(a: Step[] | undefined, b: Step[]) {
  if (!a || a.length !== b.length) return false;
  return a.every((step, index) => step.index === b[index]?.index && step.slot === b[index]?.slot);
}

function showSym(value: string, digits: DigitStyle) {
  return formatDigits(value, digits);
}

export function MathView({
  row,
  digits,
  caret,
  onCaret,
  className,
}: {
  row: Row;
  digits: DigitStyle;
  caret?: Caret;
  onCaret?: (caret: Caret) => void;
  className?: string;
}) {
  return (
    <span dir="ltr" className={cn("inline-flex items-center text-lg", className)} aria-label={serialize(row) || "عبارت خالی"}>
      <RowView row={row} path={[]} digits={digits} caret={caret} onCaret={onCaret} />
    </span>
  );
}

function CaretMark() {
  return <span className="caret mx-px inline-block h-5 w-0.5 bg-pine" aria-hidden />;
}

function RowView({
  row,
  path,
  digits,
  caret,
  onCaret,
}: {
  row: Row;
  path: Step[];
  digits: DigitStyle;
  caret?: Caret;
  onCaret?: (caret: Caret) => void;
}) {
  const active = Boolean(onCaret && caret && samePath(caret.path, path));
  const parts: ReactNode[] = [];
  let index = 0;
  while (index < row.length) {
    const node = row[index];
    if (!node) break;
    if (node.type === "sup" || node.type === "sub") {
      parts.push(
        <Cluster
          key={node.id}
          base={null}
          baseIndex={index}
          scripts={[{ node, index }]}
          path={path}
          digits={digits}
          caret={caret}
          onCaret={onCaret}
          active={active}
        />,
      );
      index += 1;
      continue;
    }
    const scripts: { node: Node; index: number }[] = [];
    let look = index + 1;
    while (look < row.length && (row[look]?.type === "sup" || row[look]?.type === "sub") && scripts.length < 2) {
      const script = row[look];
      if (!script) break;
      if (scripts.some((item) => item.node.type === script.type)) break;
      scripts.push({ node: script, index: look });
      look += 1;
    }
    parts.push(
      <Cluster
        key={node.id}
        base={node}
        baseIndex={index}
        scripts={scripts}
        path={path}
        digits={digits}
        caret={caret}
        onCaret={onCaret}
        active={active}
      />,
    );
    index = look;
  }
  if (active && caret && caret.offset === row.length) parts.push(<CaretMark key="end" />);
  if (row.length === 0 && !(active && caret)) {
    parts.push(<span key="empty" className="inline-block min-w-3" />);
  }
  return <span className="inline-flex items-center">{parts}</span>;
}

function Cluster({
  base,
  baseIndex,
  scripts,
  path,
  digits,
  caret,
  onCaret,
  active,
}: {
  base: Node | null;
  baseIndex: number;
  scripts: { node: Node; index: number }[];
  path: Step[];
  digits: DigitStyle;
  caret?: Caret;
  onCaret?: (caret: Caret) => void;
  active: boolean;
}) {
  const caretAt = (offset: number) => active && caret?.offset === offset;
  return (
    <span className="inline-flex items-center">
      {caretAt(baseIndex) ? <CaretMark /> : null}
      {base ? (
        <NodeBody node={base} index={baseIndex} path={path} digits={digits} caret={caret} onCaret={onCaret} />
      ) : (
        <span className="inline-block h-5 min-w-3 rounded border border-dashed border-line" />
      )}
      {scripts.length > 0 ? (
        <span className="math-script inline-flex flex-col justify-between">
          {scripts.map((script, scriptIndex) => (
            <span key={script.node.id} className={script.node.type === "sup" ? "relative -top-2" : "relative top-1"}>
              {caretAt(baseIndex + 1 + scriptIndex) ? <CaretMark /> : null}
              {script.node.type === "sup" ? (
                <SlotRow
                  row={script.node.exp}
                  path={[...path, { index: script.index, slot: "exp" }]}
                  digits={digits}
                  caret={caret}
                  onCaret={onCaret}
                />
              ) : script.node.type === "sub" ? (
                <SlotRow
                  row={script.node.sub}
                  path={[...path, { index: script.index, slot: "sub" }]}
                  digits={digits}
                  caret={caret}
                  onCaret={onCaret}
                />
              ) : null}
            </span>
          ))}
        </span>
      ) : null}
    </span>
  );
}

function NodeBody({
  node,
  index,
  path,
  digits,
  caret,
  onCaret,
}: {
  node: Node;
  index: number;
  path: Step[];
  digits: DigitStyle;
  caret?: Caret;
  onCaret?: (caret: Caret) => void;
}) {
  if (node.type === "sym") {
    return <span className="px-px">{showSym(node.value, digits)}</span>;
  }
  if (node.type === "frac") {
    return (
      <span className="math-frac">
        <span className="math-num">
          <SlotRow row={node.num} path={[...path, { index, slot: "num" }]} digits={digits} caret={caret} onCaret={onCaret} />
        </span>
        <span className="math-den">
          <SlotRow row={node.den} path={[...path, { index, slot: "den" }]} digits={digits} caret={caret} onCaret={onCaret} />
        </span>
      </span>
    );
  }
  if (node.type === "sqrt") {
    return (
      <span className="inline-flex items-stretch">
        {node.index ? (
          <span className="math-script self-start">
            <SlotRow
              row={node.index}
              path={[...path, { index, slot: "index" }]}
              digits={digits}
              caret={caret}
              onCaret={onCaret}
            />
          </span>
        ) : null}
        <span className="px-px">√</span>
        <span className="border-t border-ink px-1">
          <SlotRow row={node.body} path={[...path, { index, slot: "body" }]} digits={digits} caret={caret} onCaret={onCaret} />
        </span>
      </span>
    );
  }
  if (node.type === "group") {
    const open = node.style === "square" ? "[" : node.style === "abs" ? "|" : "(";
    const close = node.style === "square" ? "]" : node.style === "abs" ? "|" : ")";
    return (
      <span className="inline-flex items-center">
        <span>{open}</span>
        <SlotRow row={node.body} path={[...path, { index, slot: "body" }]} digits={digits} caret={caret} onCaret={onCaret} />
        <span>{close}</span>
      </span>
    );
  }
  return null;
}

function SlotRow({
  row,
  path,
  digits,
  caret,
  onCaret,
}: {
  row: Row;
  path: Step[];
  digits: DigitStyle;
  caret?: Caret;
  onCaret?: (caret: Caret) => void;
}) {
  const active = Boolean(onCaret && caret && samePath(caret.path, path));
  return (
    <span
      dir="ltr"
      role={onCaret ? "button" : undefined}
      className={cn("inline-flex min-h-6 min-w-3 items-center justify-center rounded px-0.5", active && "bg-pine-2")}
      onPointerDown={(event) => {
        if (!onCaret) return;
        event.preventDefault();
        event.stopPropagation();
        onCaret({ path, offset: row.length });
      }}
    >
      <RowView row={row} path={path} digits={digits} caret={caret} onCaret={onCaret} />
    </span>
  );
}
