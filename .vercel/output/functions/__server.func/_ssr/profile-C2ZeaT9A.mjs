import { S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { O as ChevronLeft, f as Settings, j as Bookmark } from "../_libs/lucide-react.mjs";
import { a as findQuestion, c as relativeFa, f as useApp, m as visibleQuestions, o as formatDigits, t as Shell, u as statsOf } from "./digits-B2PUpR5o.mjs";
import { r as difficultyLabel } from "./topics-C1LSReb7.mjs";
import { t as levelFor } from "./levels-CNvTvwdP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-C2ZeaT9A.js
var import_jsx_runtime = require_jsx_runtime();
function ProfilePage() {
	const name = useApp((state) => state.name);
	const points = useApp((state) => state.points);
	const streak = useApp((state) => state.streak);
	const bestStreak = useApp((state) => state.bestStreak);
	const attempts = useApp((state) => state.attempts);
	const bookmarks = useApp((state) => state.bookmarks);
	const activities = useApp((state) => state.activities);
	const digits = useApp((state) => state.digits);
	const stats = statsOf(attempts);
	const level = levelFor(points);
	const num = (value) => formatDigits(value, digits);
	const saved = bookmarks.map((id) => visibleQuestions().find((question) => question.id === id)).filter((question) => question != null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-5 px-4 pt-6 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "پروفایل محلی"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: name
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/settings",
					"aria-label": "تنظیمات",
					className: "flex size-11 items-center justify-center rounded-2xl border border-line bg-paper-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-line bg-paper-2 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "سطح فعلی"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xl font-bold",
						children: level.current.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-3xl font-bold tabular-nums text-pine",
						children: num(points)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "امتیاز کل"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 h-2 overflow-hidden rounded-full bg-pine-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full rounded-full bg-pine",
							style: { width: `${Math.round(level.ratio * 100)}%` }
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid grid-cols-2 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "سؤال حل‌شده",
						value: num(stats.answered)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "پاسخ درست",
						value: num(stats.correct)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "درصد موفقیت",
						value: `${num(stats.accuracy)}٪`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "بهترین روند",
						value: num(bestStreak)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "روند فعلی",
						value: num(streak)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
						label: "سؤال‌های نشان‌شده",
						value: num(saved.length)
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-bold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "size-4 text-brass" }), "سؤال‌های نشان‌شده"]
				}), saved.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl border border-dashed border-line px-4 py-5 text-sm text-muted",
					children: "هنوز سؤالی نشان نشده. از صفحهٔ سؤال، علامت نشان را بزنید."
				}) : saved.map((question) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/question/$id",
					params: { id: question.id },
					className: "flex items-center justify-between rounded-2xl border border-line bg-paper-2 px-3 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm font-semibold",
						children: question.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: difficultyLabel(question.difficulty)
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4 text-muted" })]
				}, question.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-bold",
					children: "تاریخچه"
				}), activities.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "تاریخچه‌ای نیست."
				}) : activities.map((activity) => {
					const known = activity.questionId ? findQuestion(activity.questionId) : void 0;
					const row = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium",
							children: activity.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [
								activity.correct ? "درست" : "نادرست",
								activity.points ? ` · ${num(activity.points)}` : "",
								" · ",
								num(relativeFa(activity.at))
							]
						})] }), known ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4 text-muted" }) : null]
					});
					return known ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/question/$id",
						params: { id: known.id },
						className: "rounded-2xl border border-line px-3 py-3",
						children: row
					}, activity.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-line px-3 py-3",
						children: row
					}, activity.id);
				})]
			})
		]
	}) });
}
function Info({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-line bg-paper-2 px-3 py-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-lg font-bold tabular-nums",
			children: value
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted",
			children: label
		})]
	});
}
//#endregion
export { ProfilePage as component };
