import type { Node, Row } from "./types.ts";

class Parser {
  private i = 0;
  private n = 0;
  private readonly source: string;

  constructor(source: string) {
    this.source = source;
  }

  private id() {
    this.n += 1;
    return `p${this.n}`;
  }

  private eof() {
    return this.i >= this.source.length;
  }

  private peek() {
    return this.source[this.i] ?? "";
  }

  private starts(lit: string) {
    return this.source.startsWith(lit, this.i);
  }

  private skip() {
    while (!this.eof() && /\s/.test(this.peek())) this.i += 1;
  }

  parseRow(stop: string | null): Row {
    const nodes: Node[] = [];
    while (!this.eof()) {
      this.skip();
      if (this.eof()) break;
      if (stop && this.peek() === stop) break;
      const node = this.parseNode();
      if (!node) break;
      const prev = nodes[nodes.length - 1];
      if (
        node.type === "sym" &&
        prev?.type === "sym" &&
        /^[0-9]+$/.test(prev.value) &&
        /^[0-9.]$/.test(node.value) &&
        !(node.value === "." && prev.value.includes("."))
      ) {
        prev.value += node.value;
      } else {
        nodes.push(node);
      }
    }
    return nodes;
  }

  private parseNode(): Node | null {
    if (this.starts("\\frac")) {
      this.i += 5;
      return { id: this.id(), type: "frac", num: this.braced(), den: this.braced() };
    }
    if (this.starts("\\sqrt")) {
      this.i += 5;
      return { id: this.id(), type: "sqrt", body: this.braced(), index: null };
    }
    if (this.starts("\\root")) {
      this.i += 5;
      const index = this.braced();
      return { id: this.id(), type: "sqrt", body: this.braced(), index };
    }
    if (this.starts("\\abs")) {
      this.i += 4;
      return { id: this.id(), type: "group", style: "abs", body: this.braced() };
    }
    if (this.peek() === "^") {
      this.i += 1;
      const exp = this.peek() === "{" ? this.braced() : this.one();
      return { id: this.id(), type: "sup", exp };
    }
    if (this.peek() === "_") {
      this.i += 1;
      const sub = this.peek() === "{" ? this.braced() : this.one();
      return { id: this.id(), type: "sub", sub };
    }
    if (this.peek() === "\\") {
      this.i += 1;
      while (/[a-zA-Z]/.test(this.peek())) this.i += 1;
      return this.parseNode();
    }
    const ch = this.peek();
    if (!ch || ch === "{" || ch === "}") return null;
    this.i += 1;
    return { id: this.id(), type: "sym", value: ch };
  }

  private one(): Row {
    if (this.eof()) return [];
    const ch = this.peek();
    this.i += 1;
    return [{ id: this.id(), type: "sym", value: ch }];
  }

  private braced(): Row {
    this.skip();
    if (this.peek() !== "{") return [];
    this.i += 1;
    const row = this.parseRow("}");
    if (this.peek() === "}") this.i += 1;
    return row;
  }
}

export function parseMath(source: string): Row {
  return new Parser(source).parseRow(null);
}
