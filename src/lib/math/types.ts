export type Slot = "num" | "den" | "body" | "exp" | "sub" | "index";

export type SymNode = { id: string; type: "sym"; value: string };
export type FracNode = { id: string; type: "frac"; num: Node[]; den: Node[] };
export type SqrtNode = { id: string; type: "sqrt"; body: Node[]; index: Node[] | null };
export type SupNode = { id: string; type: "sup"; exp: Node[] };
export type SubNode = { id: string; type: "sub"; sub: Node[] };
export type GroupNode = {
  id: string;
  type: "group";
  style: "round" | "square" | "abs";
  body: Node[];
};

export type Node = SymNode | FracNode | SqrtNode | SupNode | SubNode | GroupNode;
export type Row = Node[];

export type Step = { index: number; slot: Slot };
export type Caret = { path: Step[]; offset: number };

export function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function emptyCaret(): Caret {
  return { path: [], offset: 0 };
}
