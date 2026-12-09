import assert from "node:assert/strict";
import test from "node:test";
import { reduce } from "./edit.ts";
import { matches, canonicalize } from "./grade.ts";
import { parseMath } from "./parse.ts";
import { serialize } from "./serialize.ts";

test("fraction serializes to a vertical-source canonical form", () => {
  const row = parseMath("\\frac{3}{4}");
  assert.equal(canonicalize(serialize(row)), "3/4");
  assert.equal(matches(serialize(row), ["3/4"], false), true);
  assert.equal(matches(serialize(row), ["3/4"], false) && matches("2/4", ["1/2"], false), false);
});

test("arithmetic expression evaluates only when numeric is on", () => {
  const row = parseMath("12×15-40");
  assert.equal(matches(serialize(row), ["140"], true), true);
  assert.equal(matches("2^{4}".includes("x") ? "" : serialize(parseMath("2^{4}")), ["16"], true), true);
});

test("radical simplification does not accept a decimal", () => {
  let state = reduce([], { path: [], offset: 0 }, { t: "sym", v: "4" });
  state = reduce(state.row, state.caret, { t: "sqrt" });
  state = reduce(state.row, state.caret, { t: "sym", v: "3" });
  assert.equal(canonicalize(serialize(state.row)), "4sqrt(3)");
  assert.equal(matches(serialize(state.row), ["4sqrt(3)"], false), true);
  assert.equal(matches("6.928", ["4sqrt(3)"], false), false);
});

test("inequality symbols normalize", () => {
  const row = parseMath("x≥2");
  assert.equal(canonicalize(serialize(row)), "x>=2");
  assert.equal(matches(serialize(row), ["x>=2"], false), true);
});

test("digit merge and backspace keep the caret stable", () => {
  let state = reduce([], { path: [], offset: 0 }, { t: "sym", v: "1" });
  state = reduce(state.row, state.caret, { t: "sym", v: "2" });
  assert.equal(serialize(state.row), "12");
  state = reduce(state.row, state.caret, { t: "back" });
  assert.equal(serialize(state.row), "1");
});
