import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as CornerUpLeft, S as Eraser, T as Delete, l as Trash2, m as Redo2, n as ZoomOut, o as Undo2, p as RotateCcw, t as ZoomIn, v as PenLine, x as Hand } from "../_libs/lucide-react.mjs";
import { d as uid, f as useApp, o as formatDigits, r as emptyCaret } from "./digits-B2PUpR5o.mjs";
import { r as cn } from "./ui-CClA2yok.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scratch-pad-C9JRm1rE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var numbers = [
	{
		label: "7",
		action: {
			t: "sym",
			v: "7"
		}
	},
	{
		label: "8",
		action: {
			t: "sym",
			v: "8"
		}
	},
	{
		label: "9",
		action: {
			t: "sym",
			v: "9"
		}
	},
	{
		label: "÷",
		action: {
			t: "sym",
			v: "÷"
		}
	},
	{
		label: "√",
		action: { t: "sqrt" },
		tone: "soft"
	},
	{
		label: "کسر",
		action: { t: "frac" },
		tone: "soft"
	},
	{
		label: "4",
		action: {
			t: "sym",
			v: "4"
		}
	},
	{
		label: "5",
		action: {
			t: "sym",
			v: "5"
		}
	},
	{
		label: "6",
		action: {
			t: "sym",
			v: "6"
		}
	},
	{
		label: "×",
		action: {
			t: "sym",
			v: "×"
		}
	},
	{
		label: "توان",
		action: { t: "sup" },
		tone: "soft"
	},
	{
		label: "زیر",
		action: { t: "sub" },
		tone: "soft"
	},
	{
		label: "1",
		action: {
			t: "sym",
			v: "1"
		}
	},
	{
		label: "2",
		action: {
			t: "sym",
			v: "2"
		}
	},
	{
		label: "3",
		action: {
			t: "sym",
			v: "3"
		}
	},
	{
		label: "−",
		action: {
			t: "sym",
			v: "−"
		}
	},
	{
		label: "(",
		action: {
			t: "group",
			style: "round"
		},
		tone: "soft"
	},
	{
		label: ")",
		action: {
			t: "close",
			ch: ")"
		}
	},
	{
		label: "0",
		action: {
			t: "sym",
			v: "0"
		}
	},
	{
		label: ".",
		action: {
			t: "sym",
			v: "."
		}
	},
	{
		label: "=",
		action: {
			t: "sym",
			v: "="
		}
	},
	{
		label: "+",
		action: {
			t: "sym",
			v: "+"
		}
	},
	{
		label: "|x|",
		action: {
			t: "group",
			style: "abs"
		},
		tone: "soft"
	},
	{
		label: "⌫",
		action: { t: "back" }
	}
];
var symbols = [
	{
		label: "x",
		action: {
			t: "sym",
			v: "x"
		}
	},
	{
		label: "y",
		action: {
			t: "sym",
			v: "y"
		}
	},
	{
		label: "z",
		action: {
			t: "sym",
			v: "z"
		}
	},
	{
		label: "a",
		action: {
			t: "sym",
			v: "a"
		}
	},
	{
		label: "b",
		action: {
			t: "sym",
			v: "b"
		}
	},
	{
		label: "π",
		action: {
			t: "sym",
			v: "π"
		}
	},
	{
		label: "<",
		action: {
			t: "sym",
			v: "<"
		}
	},
	{
		label: ">",
		action: {
			t: "sym",
			v: ">"
		}
	},
	{
		label: "≤",
		action: {
			t: "sym",
			v: "≤"
		}
	},
	{
		label: "≥",
		action: {
			t: "sym",
			v: "≥"
		}
	},
	{
		label: "≠",
		action: {
			t: "sym",
			v: "≠"
		}
	},
	{
		label: "°",
		action: {
			t: "sym",
			v: "°"
		}
	},
	{
		label: "[",
		action: {
			t: "group",
			style: "square"
		},
		tone: "soft"
	},
	{
		label: "]",
		action: {
			t: "close",
			ch: "]"
		}
	},
	{
		label: "ⁿ√",
		action: { t: "nroot" },
		tone: "soft"
	},
	{
		label: "∠",
		action: {
			t: "sym",
			v: "∠"
		}
	},
	{
		label: "△",
		action: {
			t: "sym",
			v: "△"
		}
	},
	{
		label: "⌫",
		action: { t: "back" }
	}
];
function MathKeyboard({ onAction }) {
	const digits = useApp((state) => state.digits);
	const [panel, setPanel] = (0, import_react.useState)("num");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-t border-line bg-paper pt-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 grid grid-cols-2 gap-2 px-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelButton, {
				pressed: panel === "num",
				onClick: () => setPanel("num"),
				children: "اعداد"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PanelButton, {
				pressed: panel === "sym",
				onClick: () => setPanel("sym"),
				children: "نمادها"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-6 gap-1.5 px-3 pb-3",
			children: (panel === "num" ? numbers : symbols).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": key.label,
				onPointerDown: (event) => event.preventDefault(),
				onClick: () => onAction(key.action),
				className: cn("min-h-11 rounded-xl border border-line text-base font-semibold transition-transform duration-150 active:scale-[0.96]", key.tone === "soft" ? "bg-pine-2 text-pine" : "bg-paper-2 text-ink"),
				children: formatDigits(key.label, digits)
			}, key.label + panel))
		})]
	});
}
function PanelButton({ pressed, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": pressed,
		onPointerDown: (event) => event.preventDefault(),
		onClick,
		className: cn("min-h-11 rounded-xl text-sm font-semibold", pressed ? "bg-pine text-paper" : "bg-paper-2 text-muted"),
		children
	});
}
function serialize(row) {
	return row.map(serializeNode).join("");
}
function serializeNode(node) {
	switch (node.type) {
		case "sym": return node.value;
		case "frac": return `(${serialize(node.num)})/(${serialize(node.den)})`;
		case "sqrt": {
			const body = `(${serialize(node.body)})`;
			if (node.index && node.index.length > 0) return `√[${serialize(node.index)}]${body}`;
			return `√${body}`;
		}
		case "sup": return `^(${serialize(node.exp)})`;
		case "sub": return `_(${serialize(node.sub)})`;
		case "group": {
			const body = serialize(node.body);
			if (node.style === "abs") return `|${body}|`;
			if (node.style === "square") return `[${body}]`;
			return `(${body})`;
		}
	}
}
function samePath(a, b) {
	if (!a || a.length !== b.length) return false;
	return a.every((step, index) => step.index === b[index]?.index && step.slot === b[index]?.slot);
}
function showSym(value, digits) {
	return formatDigits(value, digits);
}
function MathView({ row, digits, caret, onCaret, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		dir: "ltr",
		className: cn("inline-flex items-center text-lg", className),
		"aria-label": serialize(row) || "عبارت خالی",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowView, {
			row,
			path: [],
			digits,
			caret,
			onCaret
		})
	});
}
function CaretMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "caret mx-px inline-block h-5 w-0.5 bg-pine",
		"aria-hidden": true
	});
}
function RowView({ row, path, digits, caret, onCaret }) {
	const active = Boolean(onCaret && caret && samePath(caret.path, path));
	const parts = [];
	let index = 0;
	while (index < row.length) {
		const node = row[index];
		if (!node) break;
		if (node.type === "sup" || node.type === "sub") {
			parts.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cluster, {
				base: null,
				baseIndex: index,
				scripts: [{
					node,
					index
				}],
				path,
				digits,
				caret,
				onCaret,
				active
			}, node.id));
			index += 1;
			continue;
		}
		const scripts = [];
		let look = index + 1;
		while (look < row.length && (row[look]?.type === "sup" || row[look]?.type === "sub") && scripts.length < 2) {
			const script = row[look];
			if (!script) break;
			if (scripts.some((item) => item.node.type === script.type)) break;
			scripts.push({
				node: script,
				index: look
			});
			look += 1;
		}
		parts.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cluster, {
			base: node,
			baseIndex: index,
			scripts,
			path,
			digits,
			caret,
			onCaret,
			active
		}, node.id));
		index = look;
	}
	if (active && caret && caret.offset === row.length) parts.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaretMark, {}, "end"));
	if (row.length === 0 && !(active && caret)) parts.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block min-w-3" }, "empty"));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center",
		children: parts
	});
}
function Cluster({ base, baseIndex, scripts, path, digits, caret, onCaret, active }) {
	const caretAt = (offset) => active && caret?.offset === offset;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center",
		children: [
			caretAt(baseIndex) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaretMark, {}) : null,
			base ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NodeBody, {
				node: base,
				index: baseIndex,
				path,
				digits,
				caret,
				onCaret
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-5 min-w-3 rounded border border-dashed border-line" }),
			scripts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "math-script inline-flex flex-col justify-between",
				children: scripts.map((script, scriptIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: script.node.type === "sup" ? "relative -top-2" : "relative top-1",
					children: [caretAt(baseIndex + 1 + scriptIndex) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CaretMark, {}) : null, script.node.type === "sup" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
						row: script.node.exp,
						path: [...path, {
							index: script.index,
							slot: "exp"
						}],
						digits,
						caret,
						onCaret
					}) : script.node.type === "sub" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
						row: script.node.sub,
						path: [...path, {
							index: script.index,
							slot: "sub"
						}],
						digits,
						caret,
						onCaret
					}) : null]
				}, script.node.id))
			}) : null
		]
	});
}
function NodeBody({ node, index, path, digits, caret, onCaret }) {
	if (node.type === "sym") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "px-px",
		children: showSym(node.value, digits)
	});
	if (node.type === "frac") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "math-frac",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "math-num",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
				row: node.num,
				path: [...path, {
					index,
					slot: "num"
				}],
				digits,
				caret,
				onCaret
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "math-den",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
				row: node.den,
				path: [...path, {
					index,
					slot: "den"
				}],
				digits,
				caret,
				onCaret
			})
		})]
	});
	if (node.type === "sqrt") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-stretch",
		children: [
			node.index ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "math-script self-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
					row: node.index,
					path: [...path, {
						index,
						slot: "index"
					}],
					digits,
					caret,
					onCaret
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "px-px",
				children: "√"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "border-t border-ink px-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
					row: node.body,
					path: [...path, {
						index,
						slot: "body"
					}],
					digits,
					caret,
					onCaret
				})
			})
		]
	});
	if (node.type === "group") {
		const open = node.style === "square" ? "[" : node.style === "abs" ? "|" : "(";
		const close = node.style === "square" ? "]" : node.style === "abs" ? "|" : ")";
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: open }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlotRow, {
					row: node.body,
					path: [...path, {
						index,
						slot: "body"
					}],
					digits,
					caret,
					onCaret
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: close })
			]
		});
	}
	return null;
}
function SlotRow({ row, path, digits, caret, onCaret }) {
	const active = Boolean(onCaret && caret && samePath(caret.path, path));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		dir: "ltr",
		role: onCaret ? "button" : void 0,
		className: cn("inline-flex min-h-6 min-w-3 items-center justify-center rounded px-0.5", active && "bg-pine-2"),
		onPointerDown: (event) => {
			if (!onCaret) return;
			event.preventDefault();
			event.stopPropagation();
			onCaret({
				path,
				offset: row.length
			});
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowView, {
			row,
			path,
			digits,
			caret,
			onCaret
		})
	});
}
function child(node, slot) {
	switch (node.type) {
		case "frac":
			if (slot === "num") return node.num;
			if (slot === "den") return node.den;
			return null;
		case "sqrt":
			if (slot === "body") return node.body;
			if (slot === "index") return node.index;
			return null;
		case "sup": return slot === "exp" ? node.exp : null;
		case "sub": return slot === "sub" ? node.sub : null;
		case "group": return slot === "body" ? node.body : null;
		default: return null;
	}
}
function withChild(node, slot, row) {
	switch (node.type) {
		case "frac":
			if (slot === "num") return {
				...node,
				num: row
			};
			if (slot === "den") return {
				...node,
				den: row
			};
			return node;
		case "sqrt":
			if (slot === "body") return {
				...node,
				body: row
			};
			if (slot === "index") return {
				...node,
				index: row
			};
			return node;
		case "sup": return slot === "exp" ? {
			...node,
			exp: row
		} : node;
		case "sub": return slot === "sub" ? {
			...node,
			sub: row
		} : node;
		case "group": return slot === "body" ? {
			...node,
			body: row
		} : node;
		default: return node;
	}
}
function getRow(root, path) {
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
function setRow(root, path, next) {
	if (path.length === 0) return next;
	const [head, ...rest] = path;
	return root.map((node, index) => {
		if (index !== head.index) return node;
		const current = child(node, head.slot);
		if (!current) return node;
		return withChild(node, head.slot, setRow(current, rest, next));
	});
}
function clamp(row, offset) {
	if (offset < 0) return 0;
	if (offset > row.length) return row.length;
	return offset;
}
function makeStruct(action) {
	const id = uid();
	switch (action.t) {
		case "frac": return {
			id,
			type: "frac",
			num: [],
			den: []
		};
		case "sup": return {
			id,
			type: "sup",
			exp: []
		};
		case "sub": return {
			id,
			type: "sub",
			sub: []
		};
		case "sqrt": return {
			id,
			type: "sqrt",
			body: [],
			index: null
		};
		case "nroot": return {
			id,
			type: "sqrt",
			body: [],
			index: []
		};
		case "group": return {
			id,
			type: "group",
			style: action.style,
			body: []
		};
		default: return null;
	}
}
function entrySlot(node) {
	switch (node.type) {
		case "frac": return "num";
		case "sqrt": return node.index ? "index" : "body";
		case "sup": return "exp";
		case "sub": return "sub";
		case "group": return "body";
		default: return "body";
	}
}
function reduce(root, caret, action) {
	if (action.t === "clear") return {
		row: [],
		caret: {
			path: [],
			offset: 0
		}
	};
	const path = caret.path;
	const row = getRow(root, path);
	const offset = clamp(row, caret.offset);
	if (action.t === "left") {
		if (offset > 0) return {
			row: root,
			caret: {
				path,
				offset: offset - 1
			}
		};
		if (path.length === 0) return {
			row: root,
			caret: {
				path,
				offset
			}
		};
		const last = path[path.length - 1];
		return {
			row: root,
			caret: {
				path: path.slice(0, -1),
				offset: last.index
			}
		};
	}
	if (action.t === "right" || action.t === "out") {
		if (action.t === "right" && offset < row.length) return {
			row: root,
			caret: {
				path,
				offset: offset + 1
			}
		};
		if (path.length === 0) return {
			row: root,
			caret: {
				path,
				offset
			}
		};
		const last = path[path.length - 1];
		return {
			row: root,
			caret: {
				path: path.slice(0, -1),
				offset: last.index + 1
			}
		};
	}
	if (action.t === "close") {
		if (path.length > 0 && offset === row.length) {
			const parentPath = path.slice(0, -1);
			const last = path[path.length - 1];
			const node = getRow(root, parentPath)[last.index];
			const round = action.ch === ")" && node?.type === "group" && node.style === "round";
			const square = action.ch === "]" && node?.type === "group" && node.style === "square";
			if (round || square) return {
				row: root,
				caret: {
					path: parentPath,
					offset: last.index + 1
				}
			};
		}
		return reduce(root, {
			path,
			offset
		}, {
			t: "sym",
			v: action.ch
		});
	}
	if (action.t === "back") {
		if (offset === 0) {
			if (path.length === 0) return {
				row: root,
				caret: {
					path,
					offset
				}
			};
			const parentPath = path.slice(0, -1);
			const last = path[path.length - 1];
			if (row.length === 0) return {
				row: setRow(root, parentPath, getRow(root, parentPath).filter((_, i) => i !== last.index)),
				caret: {
					path: parentPath,
					offset: last.index
				}
			};
			return {
				row: root,
				caret: {
					path: parentPath,
					offset: last.index
				}
			};
		}
		const prev = row[offset - 1];
		if (prev?.type === "sym" && prev.value.length > 1) {
			const next = row.slice();
			next[offset - 1] = {
				...prev,
				value: prev.value.slice(0, -1)
			};
			return {
				row: setRow(root, path, next),
				caret: {
					path,
					offset
				}
			};
		}
		return {
			row: setRow(root, path, row.filter((_, i) => i !== offset - 1)),
			caret: {
				path,
				offset: offset - 1
			}
		};
	}
	if (action.t === "sym") {
		const prev = row[offset - 1];
		const digit = /^[0-9]$/.test(action.v);
		const dot = action.v === ".";
		if (prev?.type === "sym") {
			if (digit && /^[0-9]+$/.test(prev.value)) {
				const next = row.slice();
				next[offset - 1] = {
					...prev,
					value: prev.value + action.v
				};
				return {
					row: setRow(root, path, next),
					caret: {
						path,
						offset
					}
				};
			}
			if (dot && /^[0-9]+$/.test(prev.value) && !prev.value.includes(".")) {
				const next = row.slice();
				next[offset - 1] = {
					...prev,
					value: prev.value + "."
				};
				return {
					row: setRow(root, path, next),
					caret: {
						path,
						offset
					}
				};
			}
		}
		const node = {
			id: uid(),
			type: "sym",
			value: action.v
		};
		return {
			row: setRow(root, path, [
				...row.slice(0, offset),
				node,
				...row.slice(offset)
			]),
			caret: {
				path,
				offset: offset + 1
			}
		};
	}
	const node = makeStruct(action);
	if (!node) return {
		row: root,
		caret: {
			path,
			offset
		}
	};
	return {
		row: setRow(root, path, [
			...row.slice(0, offset),
			node,
			...row.slice(offset)
		]),
		caret: {
			path: [...path, {
				index: offset,
				slot: entrySlot(node)
			}],
			offset: 0
		}
	};
}
function MathEditor({ initial, digits, onChange }) {
	const [row, setRow] = (0, import_react.useState)(initial);
	const [caret, setCaret] = (0, import_react.useState)(emptyCaret());
	const [past, setPast] = (0, import_react.useState)([]);
	const [future, setFuture] = (0, import_react.useState)([]);
	const onChangeRef = (0, import_react.useRef)(onChange);
	onChangeRef.current = onChange;
	function publish(nextRow, nextCaret) {
		setRow(nextRow);
		setCaret(nextCaret);
		onChangeRef.current?.(nextRow);
	}
	function commit(next) {
		setPast((items) => [...items, {
			row,
			caret
		}].slice(-40));
		setFuture([]);
		publish(next.row, next.caret);
	}
	function apply(action) {
		const next = reduce(row, caret, action);
		if (action.t === "left" || action.t === "right" || action.t === "out" || action.t === "close" && next.row === row) {
			setCaret(next.caret);
			return;
		}
		commit(next);
	}
	function undo() {
		const prev = past[past.length - 1];
		if (!prev) return;
		setPast((items) => items.slice(0, -1));
		setFuture((items) => [{
			row,
			caret
		}, ...items]);
		publish(prev.row, prev.caret);
	}
	function redo() {
		const next = future[0];
		if (!next) return;
		setFuture((items) => items.slice(1));
		setPast((items) => [...items, {
			row,
			caret
		}]);
		publish(next.row, next.caret);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-4 pb-2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-16 rounded-2xl border border-line bg-paper-2 px-3 py-3",
				children: [row.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pointer-events-none text-sm text-muted",
					children: "پاسخ را با صفحه‌کلید بنویسید"
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathView, {
					row,
					digits,
					caret,
					onCaret: setCaret
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-7 gap-1.5 px-3 pb-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "برگرداندن",
					disabled: past.length === 0,
					onClick: undo,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "از نو",
					disabled: future.length === 0,
					onClick: redo,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Redo2, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "حرکت به چپ",
					onClick: () => apply({ t: "left" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						children: "←"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "حرکت به راست",
					onClick: () => apply({ t: "right" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						children: "→"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "خروج از ساختار",
					onClick: () => apply({ t: "out" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CornerUpLeft, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "حذف",
					onClick: () => apply({ t: "back" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Delete, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: "پاک کردن عبارت",
					onClick: () => apply({ t: "clear" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						className: "text-xs font-semibold",
						children: "پاک"
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathKeyboard, { onAction: apply })
	] });
}
function IconButton({ label, disabled, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		disabled,
		onPointerDown: (event) => event.preventDefault(),
		onClick,
		className: "flex min-h-11 items-center justify-center rounded-xl border border-line bg-paper-2 text-ink disabled:opacity-40",
		children
	});
}
var COLORS = [
	{
		id: "ink",
		label: "مشکی"
	},
	{
		id: "pine",
		label: "سبز"
	},
	{
		id: "brass",
		label: "طلایی"
	}
];
function tokenColor(pen) {
	const name = pen === "ink" ? "--color-ink" : pen === "pine" ? "--color-pine" : "--color-brass";
	return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || "#1a1714";
}
function ScratchPad({ strokes, onStrokes, view, onViewChange, className, ruled = false, overlay }) {
	const theme = useApp((state) => state.theme);
	const canvasRef = (0, import_react.useRef)(null);
	const [tool, setTool] = (0, import_react.useState)("pen");
	const [pen, setPen] = (0, import_react.useState)("ink");
	const [live, setLive] = (0, import_react.useState)(null);
	const liveRef = (0, import_react.useRef)(null);
	const strokesRef = (0, import_react.useRef)(strokes);
	strokesRef.current = strokes;
	const [localView, setLocalView] = (0, import_react.useState)({
		scale: 1,
		panX: 0,
		panY: 0
	});
	const [rev, setRev] = (0, import_react.useState)(0);
	const past = (0, import_react.useRef)([]);
	const future = (0, import_react.useRef)([]);
	const drawing = (0, import_react.useRef)(false);
	const panOrigin = (0, import_react.useRef)(null);
	const current = view ?? localView;
	function setView(next) {
		if (onViewChange) onViewChange(next);
		else setLocalView(next);
	}
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		const parent = canvas?.parentElement;
		if (!canvas || !parent) return;
		const observer = new ResizeObserver(() => setRev((value) => value + 1));
		observer.observe(parent);
		return () => observer.disconnect();
	}, []);
	(0, import_react.useEffect)(() => {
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
			ctx.setTransform(dpr * current.scale, 0, 0, dpr * current.scale, dpr * current.panX, dpr * current.panY);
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
			if (stroke.points.length === 1) ctx.lineTo(first.x + .2, first.y);
			else for (const point of stroke.points.slice(1)) ctx.lineTo(point.x, point.y);
			ctx.stroke();
			ctx.restore();
		}
	}, [
		strokes,
		live,
		current.scale,
		current.panX,
		current.panY,
		rev,
		theme
	]);
	function worldPoint(event) {
		const canvas = canvasRef.current;
		if (!canvas) return {
			x: 0,
			y: 0
		};
		const rect = canvas.getBoundingClientRect();
		const x = (event.clientX - rect.left) / rect.width * canvas.clientWidth;
		const y = (event.clientY - rect.top) / rect.height * canvas.clientHeight;
		return {
			x: (x - current.panX) / current.scale,
			y: (y - current.panY) / current.scale
		};
	}
	function remember() {
		past.current.push(strokesRef.current);
		if (past.current.length > 30) past.current.shift();
		future.current = [];
		setRev((value) => value + 1);
	}
	function onDown(event) {
		if (tool === "pan" && view) {
			panOrigin.current = {
				x: event.clientX,
				y: event.clientY,
				panX: current.panX,
				panY: current.panY
			};
			event.currentTarget.setPointerCapture(event.pointerId);
			return;
		}
		event.currentTarget.setPointerCapture(event.pointerId);
		drawing.current = true;
		remember();
		const point = worldPoint(event);
		const stroke = {
			id: uid(),
			pen: tool === "erase" ? "erase" : pen,
			size: tool === "erase" ? 18 : 2.6,
			points: [point]
		};
		liveRef.current = stroke;
		setLive(stroke);
	}
	function onMove(event) {
		if (panOrigin.current && view) {
			const origin = panOrigin.current;
			setView({
				scale: current.scale,
				panX: origin.panX + (event.clientX - origin.x),
				panY: origin.panY + (event.clientY - origin.y)
			});
			return;
		}
		const currentLive = liveRef.current;
		if (!drawing.current || !currentLive) return;
		const point = worldPoint(event);
		const last = currentLive.points[currentLive.points.length - 1];
		if (last && Math.hypot(point.x - last.x, point.y - last.y) < 1.4 / current.scale) return;
		const next = {
			...currentLive,
			points: [...currentLive.points, point]
		};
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
		while (total > 2e3 && trimmed.length > 1) {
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
	function zoom(factor) {
		if (!view || !onViewChange) return;
		const canvas = canvasRef.current;
		const width = canvas?.clientWidth ?? 200;
		const height = canvas?.clientHeight ?? 200;
		const nextScale = Math.max(.6, Math.min(2.8, current.scale * factor));
		const cx = width / 2;
		const cy = height / 2;
		const worldX = (cx - current.panX) / current.scale;
		const worldY = (cy - current.panY) / current.scale;
		onViewChange({
			scale: nextScale,
			panX: cx - worldX * nextScale,
			panY: cy - worldY * nextScale
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex min-h-0 flex-col", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-1.5 overflow-x-auto px-3 py-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
					label: "قلم",
					pressed: tool === "pen",
					onClick: () => setTool("pen"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
					label: "پاک‌کن",
					pressed: tool === "erase",
					onClick: () => setTool("erase"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eraser, { className: "size-5" })
				}),
				COLORS.map((color) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
					label: color.label,
					pressed: pen === color.id && tool === "pen",
					onClick: () => {
						setPen(color.id);
						setTool("pen");
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-4 rounded-full border border-line", color.id === "ink" && "bg-ink", color.id === "pine" && "bg-pine", color.id === "brass" && "bg-brass") })
				}, color.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
					label: "برگرداندن",
					onClick: undo,
					disabled: past.current.length === 0,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Undo2, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
					label: "از نو",
					onClick: redo,
					disabled: future.current.length === 0,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Redo2, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
					label: "پاک کردن طرح",
					onClick: () => {
						remember();
						onStrokes([]);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-5" })
				}),
				view && onViewChange ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
						label: "بزرگ‌نمایی",
						onClick: () => zoom(1.2),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
						label: "کوچک‌نمایی",
						onClick: () => zoom(1 / 1.2),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
						label: "جابه‌جایی",
						pressed: tool === "pan",
						onClick: () => setTool("pan"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hand, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ToolButton, {
						label: "نمای اول",
						onClick: () => onViewChange({
							scale: 1,
							panX: 0,
							panY: 0
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-5" })
					})
				] }) : null
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("relative min-h-0 flex-1", ruled && "paper-sheet"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				className: "absolute inset-0 h-full w-full touch-none",
				onPointerDown: onDown,
				onPointerMove: onMove,
				onPointerUp: onUp,
				onPointerCancel: onUp
			}), overlay]
		})]
	});
}
function ToolButton({ children, label, pressed, disabled, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-label": label,
		"aria-pressed": pressed,
		disabled,
		onClick,
		className: cn("flex size-11 shrink-0 items-center justify-center rounded-xl border border-line disabled:opacity-40", pressed ? "bg-pine text-paper" : "bg-paper-2 text-ink"),
		children
	});
}
//#endregion
export { serialize as i, MathView as n, ScratchPad as r, MathEditor as t };
