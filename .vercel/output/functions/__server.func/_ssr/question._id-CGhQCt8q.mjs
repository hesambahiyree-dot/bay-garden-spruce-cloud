import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as ChevronRight, O as ChevronLeft, j as Bookmark } from "../_libs/lucide-react.mjs";
import { a as findQuestion, f as useApp, i as filterQuestions, m as visibleQuestions, o as formatDigits, p as useHydrated, s as pointsFor, t as Shell } from "./digits-B2PUpR5o.mjs";
import { r as cn, t as Button } from "./ui-CClA2yok.mjs";
import { i as serialize, n as MathView, r as ScratchPad, t as MathEditor } from "./scratch-pad-C9JRm1rE.mjs";
import { i as topicLabel, r as difficultyLabel } from "./topics-C1LSReb7.mjs";
import { n as Route } from "./router-BWEcmL3C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/question._id-CGhQCt8q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Parser = class {
	i = 0;
	n = 0;
	source;
	constructor(source) {
		this.source = source;
	}
	id() {
		this.n += 1;
		return `p${this.n}`;
	}
	eof() {
		return this.i >= this.source.length;
	}
	peek() {
		return this.source[this.i] ?? "";
	}
	starts(lit) {
		return this.source.startsWith(lit, this.i);
	}
	skip() {
		while (!this.eof() && /\s/.test(this.peek())) this.i += 1;
	}
	parseRow(stop) {
		const nodes = [];
		while (!this.eof()) {
			this.skip();
			if (this.eof()) break;
			if (stop && this.peek() === stop) break;
			const node = this.parseNode();
			if (!node) break;
			const prev = nodes[nodes.length - 1];
			if (node.type === "sym" && prev?.type === "sym" && /^[0-9]+$/.test(prev.value) && /^[0-9.]$/.test(node.value) && !(node.value === "." && prev.value.includes("."))) prev.value += node.value;
			else nodes.push(node);
		}
		return nodes;
	}
	parseNode() {
		if (this.starts("\\frac")) {
			this.i += 5;
			return {
				id: this.id(),
				type: "frac",
				num: this.braced(),
				den: this.braced()
			};
		}
		if (this.starts("\\sqrt")) {
			this.i += 5;
			return {
				id: this.id(),
				type: "sqrt",
				body: this.braced(),
				index: null
			};
		}
		if (this.starts("\\root")) {
			this.i += 5;
			const index = this.braced();
			return {
				id: this.id(),
				type: "sqrt",
				body: this.braced(),
				index
			};
		}
		if (this.starts("\\abs")) {
			this.i += 4;
			return {
				id: this.id(),
				type: "group",
				style: "abs",
				body: this.braced()
			};
		}
		if (this.peek() === "^") {
			this.i += 1;
			const exp = this.peek() === "{" ? this.braced() : this.one();
			return {
				id: this.id(),
				type: "sup",
				exp
			};
		}
		if (this.peek() === "_") {
			this.i += 1;
			const sub = this.peek() === "{" ? this.braced() : this.one();
			return {
				id: this.id(),
				type: "sub",
				sub
			};
		}
		if (this.peek() === "\\") {
			this.i += 1;
			while (/[a-zA-Z]/.test(this.peek())) this.i += 1;
			return this.parseNode();
		}
		const ch = this.peek();
		if (!ch || ch === "{" || ch === "}") return null;
		this.i += 1;
		return {
			id: this.id(),
			type: "sym",
			value: ch
		};
	}
	one() {
		if (this.eof()) return [];
		const ch = this.peek();
		this.i += 1;
		return [{
			id: this.id(),
			type: "sym",
			value: ch
		}];
	}
	braced() {
		this.skip();
		if (this.peek() !== "{") return [];
		this.i += 1;
		const row = this.parseRow("}");
		if (this.peek() === "}") this.i += 1;
		return row;
	}
};
function parseMath(source) {
	return new Parser(source).parseRow(null);
}
function RichText({ text, digits, className }) {
	const parts = text.split(/(`[^`]+`)/g).filter((part) => part.length > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: cn("text-pretty leading-7", className),
		children: parts.map((part, index) => {
			if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
				const source = part.slice(1, -1);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					dir: "ltr",
					className: "mx-1 inline-block align-middle",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathView, {
						row: parseMath(source),
						digits
					})
				}, index);
			}
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDigits(part, digits) }, index);
		})
	});
}
var EMPTY_STROKES = [];
function QuestionPage() {
	const { id } = Route.useParams();
	const question = findQuestion(id);
	const hydrated = useHydrated();
	const digits = useApp((state) => state.digits);
	const scoring = useApp((state) => state.scoring);
	const filter = useApp((state) => state.filter);
	const attempt = useApp((state) => state.attempts[id]);
	const marked = useApp((state) => state.bookmarks.includes(id));
	const draft = useApp((state) => state.drafts[id]);
	const scratch = useApp((state) => state.scratches[id]) ?? EMPTY_STROKES;
	const toggleBookmark = useApp((state) => state.toggleBookmark);
	const saveDraft = useApp((state) => state.saveDraft);
	const saveScratch = useApp((state) => state.saveScratch);
	const reveal = useApp((state) => state.reveal);
	const submit = useApp((state) => state.submit);
	const [row, setRow] = (0, import_react.useState)([]);
	const [note, setNote] = (0, import_react.useState)(null);
	const [solution, setSolution] = (0, import_react.useState)(false);
	const [scratchOpen, setScratchOpen] = (0, import_react.useState)(false);
	const num = (value) => formatDigits(value, digits);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		setNote(null);
		setSolution(false);
		setScratchOpen(false);
		setRow(useApp.getState().drafts[id] ?? []);
	}, [id, hydrated]);
	if (!question) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		nav: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-bold",
					children: "این سؤال در دسترس نیست"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "یا منتشر نشده، یا در این نسخه داخل بستهٔ آینده است."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/practice",
					className: "min-h-11 rounded-2xl bg-pine px-4 py-3 text-sm font-semibold text-paper",
					children: "بازگشت به تمرین"
				})
			]
		})
	});
	const pool = filterQuestions(visibleQuestions(), filter);
	const list = pool.some((item) => item.id === question.id) ? pool : visibleQuestions();
	const index = list.findIndex((item) => item.id === question.id);
	const prev = index > 0 ? list[index - 1] : void 0;
	const next = index >= 0 && index < list.length - 1 ? list[index + 1] : void 0;
	const points = pointsFor(question, scoring);
	function onSubmit() {
		const raw = serialize(row);
		if (!raw.trim()) {
			setNote("اول یک پاسخ بنویسید.");
			return;
		}
		const result = submit(question, raw);
		if (result.kind === "correct") setNote(`درست بود. ${num(result.awarded)} امتیاز گرفتید.`);
		else if (result.kind === "seen") setNote("درست است، ولی چون پاسخنامه را دیده‌اید امتیازی ثبت نشد.");
		else if (result.kind === "already") setNote("این سؤال را قبلاً درست حل کرده‌اید.");
		else setNote("این پاسخ با پاسخ ذخیره شده یکی نیست. می‌توانید اصلاح کنید یا پاسخنامه را ببینید.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		nav: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-dvh flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center gap-2 border-b border-line px-3 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/practice",
							"aria-label": "بازگشت",
							className: "flex size-11 items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-semibold",
								children: question.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-xs text-muted",
								children: [
									topicLabel(question.topic),
									" · ",
									difficultyLabel(question.difficulty),
									" · ",
									num(points),
									" امتیاز",
									list.length ? ` · ${num(index + 1)} از ${num(list.length)}` : ""
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": marked ? "برداشتن نشان" : "نشان کردن",
							"aria-pressed": marked,
							onClick: () => toggleBookmark(question.id),
							className: "flex size-11 items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: marked ? "size-5 fill-brass text-brass" : "size-5" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
					className: "min-h-0 flex-1 overflow-y-auto px-4 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichText, {
							text: question.prompt,
							digits,
							className: "text-base"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-expanded": scratchOpen,
								onClick: () => setScratchOpen((open) => !open),
								className: "text-sm font-semibold text-pine",
								children: scratchOpen ? "بستن دفترچهٔ محاسبه" : "دفترچهٔ محاسبه"
							}), scratchOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 h-64 overflow-hidden rounded-2xl border border-line",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScratchPad, {
									className: "h-full",
									ruled: true,
									strokes: scratch,
									onStrokes: (strokes) => saveScratch(question.id, strokes)
								})
							}) : null]
						}),
						note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 rounded-2xl bg-pine-2 px-3 py-3 text-sm text-pine",
							role: "status",
							children: note
						}) : null,
						attempt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttemptLine, {
							attempt,
							digits
						}) : null,
						solution ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "mt-4 rounded-2xl border border-line bg-paper-2 p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-base font-bold",
									children: "پاسخنامه"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
									className: "mt-3 flex flex-col gap-3",
									children: question.steps.map((step, stepIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-semibold",
										children: [
											num(stepIndex + 1),
											". ",
											step.title
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichText, {
										text: step.body,
										digits,
										className: "text-sm text-muted"
									})] }, step.title))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 border-t border-line pt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted",
										children: "جواب نهایی"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1",
										dir: "ltr",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathView, {
											row: parseMath(question.answer),
											digits
										})
									})]
								})
							]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "safe-bottom border-t border-line bg-paper",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2 px-3 py-2",
							children: [prev ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/question/$id",
								params: { id: prev.id },
								className: "flex min-h-11 items-center justify-center gap-1 rounded-xl border border-line text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" }), "قبلی"]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex min-h-11 items-center justify-center rounded-xl border border-line text-sm text-muted",
								children: "قبلی"
							}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/question/$id",
								params: { id: next.id },
								className: "flex min-h-11 items-center justify-center gap-1 rounded-xl border border-line text-sm",
								children: ["بعدی", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex min-h-11 items-center justify-center rounded-xl border border-line text-sm text-muted",
								children: "بعدی"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-2 px-3 pb-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: onSubmit,
								children: "ثبت پاسخ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "line",
								onClick: () => {
									if (!solution) reveal(question.id);
									setSolution((open) => !open);
								},
								children: solution ? "بستن پاسخنامه" : "پاسخنامه"
							})]
						}),
						!attempt?.correct && !attempt?.locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "px-4 pb-2 text-center text-xs text-muted",
							children: "اگر پاسخنامه را باز کنید، امتیاز این سؤال ثبت نمی‌شود."
						}) : null,
						hydrated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "max-h-[48dvh] overflow-y-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathEditor, {
								initial: draft ?? [],
								digits,
								onChange: (next) => {
									setRow(next);
									saveDraft(id, next);
								}
							}, id)
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-4 mb-3 min-h-16 rounded-2xl border border-line" })
					]
				})
			]
		})
	});
}
function AttemptLine({ attempt, digits }) {
	if (!attempt.submitted) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "mt-3 text-sm text-muted",
		children: [
			"آخرین ثبت: ",
			attempt.correct ? "درست" : "نادرست",
			attempt.points > 0 ? ` · ${formatDigits(attempt.points, digits)} امتیاز` : ""
		]
	});
}
//#endregion
export { QuestionPage as component };
