import type { Row } from "@/lib/math/types";

export type PenName = "ink" | "pine" | "brass" | "erase";

export type Stroke = {
  id: string;
  pen: PenName;
  size: number;
  points: { x: number; y: number }[];
};

export type Sticker = {
  id: string;
  x: number;
  y: number;
  row: Row;
};

export type NotePage = {
  id: string;
  strokes: Stroke[];
  stickers: Sticker[];
  scale: number;
  panX: number;
  panY: number;
};

export function blankPage(id: string): NotePage {
  return { id, strokes: [], stickers: [], scale: 1, panX: 0, panY: 0 };
}
