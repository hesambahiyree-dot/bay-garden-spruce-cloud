import type { Node, Row } from "./types.ts";

export function serialize(row: Row): string {
  return row.map(serializeNode).join("");
}

function serializeNode(node: Node): string {
  switch (node.type) {
    case "sym":
      return node.value;
    case "frac":
      return `(${serialize(node.num)})/(${serialize(node.den)})`;
    case "sqrt": {
      const body = `(${serialize(node.body)})`;
      if (node.index && node.index.length > 0) return `√[${serialize(node.index)}]${body}`;
      return `√${body}`;
    }
    case "sup":
      return `^(${serialize(node.exp)})`;
    case "sub":
      return `_(${serialize(node.sub)})`;
    case "group": {
      const body = serialize(node.body);
      if (node.style === "abs") return `|${body}|`;
      if (node.style === "square") return `[${body}]`;
      return `(${body})`;
    }
  }
}
