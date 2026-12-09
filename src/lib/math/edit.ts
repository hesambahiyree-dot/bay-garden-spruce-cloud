import { uid, type Caret, type Node, type Row, type Slot, type Step } from "./types.ts";

export type Action =
  | { t: "sym"; v: string }
  | { t: "frac" }
  | { t: "sup" }
  | { t: "sub" }
  | { t: "sqrt" }
  | { t: "nroot" }
  | { t: "group"; style: "round" | "square" | "abs" }
  | { t: "close"; ch: ")" | "]" }
  | { t: "back" }
  | { t: "left" }
  | { t: "right" }
  | { t: "out" }
  | { t: "clear" };

function child(node: Node, slot: Slot): Row | null {
  switch (node.type) {
    case "frac":
      if (slot === "num") return node.num;
      if (slot === "den") return node.den;
      return null;
    case "sqrt":
      if (slot === "body") return node.body;
      if (slot === "index") return node.index;
      return null;
    case "sup":
      return slot === "exp" ? node.exp : null;
    case "sub":
      return slot === "sub" ? node.sub : null;
    case "group":
      return slot === "body" ? node.body : null;
    default:
      return null;
  }
}

function withChild(node: Node, slot: Slot, row: Row): Node {
  switch (node.type) {
    case "frac":
      if (slot === "num") return { ...node, num: row };
      if (slot === "den") return { ...node, den: row };
      return node;
    case "sqrt":
      if (slot === "body") return { ...node, body: row };
      if (slot === "index") return { ...node, index: row };
      return node;
    case "sup":
      return slot === "exp" ? { ...node, exp: row } : node;
    case "sub":
      return slot === "sub" ? { ...node, sub: row } : node;
    case "group":
      return slot === "body" ? { ...node, body: row } : node;
    default:
      return node;
  }
}

export function getRow(root: Row, path: Step[]): Row {
  let row = root;
  for (const step of path) {
    const node = row[step.index];
    if (!node) return [];
    const next = child(node, step.slot);
    if (!next) return [];
    row = next;
  }
  return row;
}

export function setRow(root: Row, path: Step[], next: Row): Row {
  if (path.length === 0) return next;
  const [head, ...rest] = path;
  return root.map((node, index) => {
    if (index !== head.index) return node;
    const current = child(node, head.slot);
    if (!current) return node;
    return withChild(node, head.slot, setRow(current, rest, next));
  });
}

function clamp(row: Row, offset: number) {
  if (offset < 0) return 0;
  if (offset > row.length) return row.length;
  return offset;
}

function makeStruct(action: Action): Node | null {
  const id = uid();
  switch (action.t) {
    case "frac":
      return { id, type: "frac", num: [], den: [] };
    case "sup":
      return { id, type: "sup", exp: [] };
    case "sub":
      return { id, type: "sub", sub: [] };
    case "sqrt":
      return { id, type: "sqrt", body: [], index: null };
    case "nroot":
      return { id, type: "sqrt", body: [], index: [] };
    case "group":
      return { id, type: "group", style: action.style, body: [] };
    default:
      return null;
  }
}

function entrySlot(node: Node): Slot {
  switch (node.type) {
    case "frac":
      return "num";
    case "sqrt":
      return node.index ? "index" : "body";
    case "sup":
      return "exp";
    case "sub":
      return "sub";
    case "group":
      return "body";
    default:
      return "body";
  }
}

export function reduce(root: Row, caret: Caret, action: Action): { row: Row; caret: Caret } {
  if (action.t === "clear") return { row: [], caret: { path: [], offset: 0 } };

  const path = caret.path;
  const row = getRow(root, path);
  const offset = clamp(row, caret.offset);

  if (action.t === "left") {
    if (offset > 0) return { row: root, caret: { path, offset: offset - 1 } };
    if (path.length === 0) return { row: root, caret: { path, offset } };
    const last = path[path.length - 1];
    return { row: root, caret: { path: path.slice(0, -1), offset: last.index } };
  }

  if (action.t === "right" || action.t === "out") {
    if (action.t === "right" && offset < row.length) {
      return { row: root, caret: { path, offset: offset + 1 } };
    }
    if (path.length === 0) return { row: root, caret: { path, offset } };
    const last = path[path.length - 1];
    return { row: root, caret: { path: path.slice(0, -1), offset: last.index + 1 } };
  }

  if (action.t === "close") {
    if (path.length > 0 && offset === row.length) {
      const parentPath = path.slice(0, -1);
      const last = path[path.length - 1];
      const parent = getRow(root, parentPath);
      const node = parent[last.index];
      const round = action.ch === ")" && node?.type === "group" && node.style === "round";
      const square = action.ch === "]" && node?.type === "group" && node.style === "square";
      if (round || square) {
        return { row: root, caret: { path: parentPath, offset: last.index + 1 } };
      }
    }
    return reduce(root, { path, offset }, { t: "sym", v: action.ch });
  }

  if (action.t === "back") {
    if (offset === 0) {
      if (path.length === 0) return { row: root, caret: { path, offset } };
      const parentPath = path.slice(0, -1);
      const last = path[path.length - 1];
      if (row.length === 0) {
        const parent = getRow(root, parentPath);
        const next = parent.filter((_, i) => i !== last.index);
        return {
          row: setRow(root, parentPath, next),
          caret: { path: parentPath, offset: last.index },
        };
      }
      return { row: root, caret: { path: parentPath, offset: last.index } };
    }
    const prev = row[offset - 1];
    if (prev?.type === "sym" && prev.value.length > 1) {
      const next = row.slice();
      next[offset - 1] = { ...prev, value: prev.value.slice(0, -1) };
      return { row: setRow(root, path, next), caret: { path, offset } };
    }
    const next = row.filter((_, i) => i !== offset - 1);
    return { row: setRow(root, path, next), caret: { path, offset: offset - 1 } };
  }

  if (action.t === "sym") {
    const prev = row[offset - 1];
    const digit = /^[0-9]$/.test(action.v);
    const dot = action.v === ".";
    if (prev?.type === "sym") {
      if (digit && /^[0-9]+$/.test(prev.value)) {
        const next = row.slice();
        next[offset - 1] = { ...prev, value: prev.value + action.v };
        return { row: setRow(root, path, next), caret: { path, offset } };
      }
      if (dot && /^[0-9]+$/.test(prev.value) && !prev.value.includes(".")) {
        const next = row.slice();
        next[offset - 1] = { ...prev, value: prev.value + "." };
        return { row: setRow(root, path, next), caret: { path, offset } };
      }
    }
    const node: Node = { id: uid(), type: "sym", value: action.v };
    const next = [...row.slice(0, offset), node, ...row.slice(offset)];
    return { row: setRow(root, path, next), caret: { path, offset: offset + 1 } };
  }

  const node = makeStruct(action);
  if (!node) return { row: root, caret: { path, offset } };
  const next = [...row.slice(0, offset), node, ...row.slice(offset)];
  return {
    row: setRow(root, path, next),
    caret: { path: [...path, { index: offset, slot: entrySlot(node) }], offset: 0 },
  };
}
