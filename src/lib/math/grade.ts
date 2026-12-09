const FA = "۰۱۲۳۴۵۶۷۸۹";
const AR = "٠١٢٣٤٥٦٧٨٩";

export function toLatinDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (ch) => {
    const fa = FA.indexOf(ch);
    if (fa >= 0) return String(fa);
    const ar = AR.indexOf(ch);
    return ar >= 0 ? String(ar) : ch;
  });
}

export function normalize(value: string): string {
  return toLatinDigits(value)
    .replace(/\s+/g, "")
    .replace(/[×·⋅*]/g, "*")
    .replace(/÷/g, "/")
    .replace(/[−–—]/g, "-")
    .replace(/≠/g, "!=")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/π/g, "pi")
    .replace(/°/g, "deg")
    .replace(/٫/g, ".")
    .toLowerCase();
}

function atom(value: string) {
  return /^[0-9.]+$/.test(value) || /^[a-z][a-z0-9]*$/.test(value);
}

export function canonicalize(raw: string): string {
  let value = normalize(raw);
  for (let pass = 0; pass < 6; pass++) {
    value = value
      .replace(/\(([^()]+)\)\/\(([^()]+)\)/g, (all, num: string, den: string) =>
        atom(num) && atom(den) ? `${num}/${den}` : all,
      )
      .replace(/\^\(([^()]+)\)/g, (all, inner: string) => (atom(inner) ? `^${inner}` : all))
      .replace(/_\(([^()]+)\)/g, (all, inner: string) => (atom(inner) ? `_${inner}` : all))
      .replace(/√\[([^\]]+)\]\(([^()]*)\)/g, "root($1,$2)")
      .replace(/√\(([^()]*)\)/g, "sqrt($1)")
      .replace(/√([0-9]+(?:\.[0-9]+)?)/g, "sqrt($1)")
      .replace(/(\d)\*(?=[a-z(√])/g, "$1");
  }
  return value;
}

class Num {
  private i = 0;
  private readonly source: string;
  constructor(source: string) {
    this.source = source;
  }
  eof() {
    return this.i >= this.source.length;
  }
  private peek() {
    return this.source[this.i] ?? "";
  }
  parseExpr(): number {
    let value = this.parseTerm();
    while (this.peek() === "+" || this.peek() === "-") {
      const op = this.peek();
      this.i += 1;
      const right = this.parseTerm();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }
  private parseTerm(): number {
    let value = this.parsePow();
    while (this.peek() === "*" || this.peek() === "/") {
      const op = this.peek();
      this.i += 1;
      const right = this.parsePow();
      if (op === "/" && right === 0) throw new Error("div0");
      value = op === "*" ? value * right : value / right;
    }
    return value;
  }
  private parsePow(): number {
    const base = this.parseUnary();
    if (this.peek() === "^") {
      this.i += 1;
      return base ** this.parsePow();
    }
    return base;
  }
  private parseUnary(): number {
    if (this.peek() === "+") {
      this.i += 1;
      return this.parseUnary();
    }
    if (this.peek() === "-") {
      this.i += 1;
      return -this.parseUnary();
    }
    return this.parsePrimary();
  }
  private parsePrimary(): number {
    if (this.peek() === "(") {
      this.i += 1;
      const value = this.parseExpr();
      if (this.peek() !== ")") throw new Error("paren");
      this.i += 1;
      return value;
    }
    const match = /^(\d+(?:\.\d+)?)/.exec(this.source.slice(this.i));
    if (!match) throw new Error("num");
    this.i += match[1].length;
    return Number(match[1]);
  }
}

function pureNumber(canonical: string): number | null {
  if (!canonical || !/^[-+0-9.*/()^]+$/.test(canonical)) return null;
  try {
    const parser = new Num(canonical);
    const value = parser.parseExpr();
    if (!parser.eof() || !Number.isFinite(value)) return null;
    return value;
  } catch {
    return null;
  }
}

export function matches(raw: string, accepted: string[], numeric: boolean): boolean {
  const user = canonicalize(raw);
  if (!user) return false;
  for (const item of accepted) {
    const target = canonicalize(item);
    if (user === target) return true;
    if (!numeric) continue;
    const left = pureNumber(user);
    const right = pureNumber(target);
    if (left != null && right != null && Math.abs(left - right) < 1e-6) return true;
  }
  return false;
}
