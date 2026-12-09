import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as ChevronRight, r as X } from "../_libs/lucide-react.mjs";
import { d as uid, f as useApp, n as blankPage, o as formatDigits, p as useHydrated, t as Shell } from "./digits-B2PUpR5o.mjs";
import { n as Chip } from "./ui-CClA2yok.mjs";
import { n as MathView, r as ScratchPad, t as MathEditor } from "./scratch-pad-C9JRm1rE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notebook-D4dKvvEP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function NotebookPage() {
	const hydrated = useHydrated();
	const pages = useApp((state) => state.pages);
	const pageId = useApp((state) => state.pageId);
	const setPages = useApp((state) => state.setPages);
	const digits = useApp((state) => state.digits);
	const [mathOn, setMathOn] = (0, import_react.useState)(false);
	const [row, setRow] = (0, import_react.useState)([]);
	const [confirmClear, setConfirmClear] = (0, import_react.useState)(false);
	const page = pages.find((item) => item.id === pageId) ?? pages[0];
	const num = (value) => formatDigits(value, digits);
	function update(partial) {
		const current = useApp.getState();
		const active = current.pages.find((item) => item.id === current.pageId) ?? current.pages[0];
		if (!active) return;
		current.setPages(current.pages.map((item) => item.id === active.id ? {
			...item,
			...partial
		} : item), active.id);
	}
	function placeMath() {
		const current = useApp.getState();
		const active = current.pages.find((item) => item.id === current.pageId) ?? current.pages[0];
		if (!active || row.length === 0) return;
		const sticker = {
			id: uid(),
			x: (32 - active.panX) / active.scale,
			y: (32 - active.panY) / active.scale,
			row
		};
		update({ stickers: [...active.stickers, sticker].slice(-30) });
		setRow([]);
		setMathOn(false);
	}
	if (!hydrated || !page) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		nav: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "px-4 py-8 text-sm text-muted",
			children: "دفتر در حال باز شدن است."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		nav: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-dvh flex-col",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center gap-2 border-b border-line px-2 py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							"aria-label": "خانه",
							className: "flex size-11 items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "flex-1 text-base font-bold",
							children: "دفتر ریاضی"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "px-2 text-sm font-semibold text-pine",
							onClick: () => setMathOn((open) => !open),
							children: mathOn ? "بستن عبارت" : "عبارت ریاضی"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2 overflow-x-auto px-3 py-2",
					children: [
						pages.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
							pressed: item.id === page.id,
							onClick: () => setPages(pages, item.id),
							children: ["صفحه ", num(index + 1)]
						}, item.id)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							disabled: pages.length >= 8,
							onClick: () => {
								if (pages.length >= 8) return;
								const next = blankPage(uid());
								setPages([...pages, next], next.id);
							},
							children: "صفحه جدید"
						}),
						pages.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
							onClick: () => {
								const rest = pages.filter((item) => item.id !== page.id);
								setPages(rest, rest[0]?.id);
							},
							children: "حذف صفحه"
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScratchPad, {
					className: "min-h-0 flex-1",
					ruled: true,
					strokes: page.strokes,
					onStrokes: (strokes) => update({ strokes }),
					view: {
						scale: page.scale,
						panX: page.panX,
						panY: page.panY
					},
					onViewChange: (view) => update(view),
					overlay: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pointer-events-none absolute inset-0 overflow-hidden",
						children: page.stickers.map((sticker) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pointer-events-auto absolute flex items-start gap-1 rounded-xl border border-line bg-paper-2 px-2 py-1",
							style: {
								left: page.panX + sticker.x * page.scale,
								top: page.panY + sticker.y * page.scale,
								transform: `scale(${page.scale})`,
								transformOrigin: "top left"
							},
							onPointerDown: (event) => {
								event.stopPropagation();
								event.preventDefault();
								const startX = event.clientX;
								const startY = event.clientY;
								const origin = {
									x: sticker.x,
									y: sticker.y
								};
								const scale = page.scale || 1;
								const move = (ev) => {
									update({ stickers: (useApp.getState().pages.find((item) => item.id === page.id)?.stickers ?? []).map((item) => item.id === sticker.id ? {
										...item,
										x: origin.x + (ev.clientX - startX) / scale,
										y: origin.y + (ev.clientY - startY) / scale
									} : item) });
								};
								const up = () => {
									window.removeEventListener("pointermove", move);
									window.removeEventListener("pointerup", up);
								};
								window.addEventListener("pointermove", move);
								window.addEventListener("pointerup", up);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathView, {
									row: sticker.row,
									digits,
									className: "text-base"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "حذف عبارت",
								className: "flex size-7 items-center justify-center text-muted",
								onPointerDown: (event) => event.stopPropagation(),
								onClick: () => update({ stickers: page.stickers.filter((item) => item.id !== sticker.id) }),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}, sticker.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "safe-bottom border-t border-line",
					children: [confirmClear ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2 px-3 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-xl bg-brass text-sm font-semibold text-paper",
							onClick: () => {
								update({
									strokes: [],
									stickers: []
								});
								setConfirmClear(false);
							},
							children: "پاک شود"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-xl border border-line text-sm",
							onClick: () => setConfirmClear(false),
							children: "انصراف"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "px-3 py-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 w-full rounded-xl border border-line text-sm",
							onClick: () => setConfirmClear(true),
							children: "پاک کردن کل صفحه"
						})
					}), mathOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-h-[48dvh] overflow-y-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MathEditor, {
							initial: row,
							digits,
							onChange: setRow
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "px-3 pb-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: row.length === 0,
								onClick: placeMath,
								className: "min-h-11 w-full rounded-2xl bg-pine text-sm font-semibold text-paper disabled:opacity-50",
								children: "گذاشتن روی کاغذ"
							})
						})]
					}) : null]
				})
			]
		})
	});
}
//#endregion
export { NotebookPage as component };
