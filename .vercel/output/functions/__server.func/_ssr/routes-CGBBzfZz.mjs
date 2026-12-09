import { S as require_jsx_runtime, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as BookOpen, O as ChevronLeft, f as Settings } from "../_libs/lucide-react.mjs";
import { c as relativeFa, f as useApp, m as visibleQuestions, o as formatDigits, t as Shell, u as statsOf } from "./digits-B2PUpR5o.mjs";
import { t as Button } from "./ui-CClA2yok.mjs";
import { t as TopicIcon } from "./topic-icon-OQVo43pq.mjs";
import { n as TOPICS } from "./topics-C1LSReb7.mjs";
import { t as levelFor } from "./levels-CNvTvwdP.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CGBBzfZz.js
var import_jsx_runtime = require_jsx_runtime();
function Logo({ className = "size-12" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: "/favicon.svg",
		alt: "",
		className: `${className} rounded-2xl`
	});
}
function HomePage() {
	const navigate = useNavigate();
	const name = useApp((state) => state.name);
	const points = useApp((state) => state.points);
	const streak = useApp((state) => state.streak);
	const digits = useApp((state) => state.digits);
	const attempts = useApp((state) => state.attempts);
	const activities = useApp((state) => state.activities);
	const setFilter = useApp((state) => state.setFilter);
	const questions = visibleQuestions();
	const stats = statsOf(attempts);
	const level = levelFor(points);
	const num = (value) => formatDigits(value, digits);
	function start() {
		setFilter({
			topic: "all",
			difficulty: "all"
		});
		const next = questions.find((question) => !attempts[question.id]?.correct) ?? questions[0];
		if (!next) return;
		navigate({
			to: "/question/$id",
			params: { id: next.id }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6 px-4 pt-6 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "rise flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted",
						children: ["سلام ", name]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-2xl font-bold",
						children: "چالش ریاضی"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/settings",
					"aria-label": "تنظیمات",
					className: "flex size-11 items-center justify-center rounded-2xl border border-line bg-paper-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-5" })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rise rise-2 rounded-3xl border border-line bg-paper-2 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "امتیاز فعلی"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-4xl font-bold tabular-nums text-pine",
						children: num(points)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center justify-between text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: level.current.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted",
							children: level.next ? `${num(level.remain)} امتیاز تا ${level.next.name}` : "بالاترین سطح"
						})]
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
				className: "rise rise-3 grid grid-cols-3 gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "پاسخ‌داده‌شده",
						value: num(stats.answered)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "درصد موفقیت",
						value: `${num(stats.accuracy)}٪`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
						label: "روند درست",
						value: num(streak)
					})
				]
			}),
			questions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: start,
				children: "شروع تمرین"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl border border-line bg-paper-2 px-4 py-6 text-center text-sm text-muted",
				children: "هنوز سؤال منتشرشده‌ای در بانک نیست."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/notebook",
				className: "flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-line bg-paper-2 text-sm font-semibold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-4" }), "دفتر ریاضی"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold",
						children: "دسته‌بندی سؤال‌ها"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/practice",
						className: "text-sm font-medium text-pine",
						children: "همه"
					})]
				}), questions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "با اضافه شدن سؤال، دسته‌ها این‌جا پر می‌شوند."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: TOPICS.map((topic) => {
						const list = questions.filter((question) => question.topic === topic.id);
						const solved = list.filter((question) => attempts[question.id]?.correct).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setFilter({
									topic: topic.id,
									difficulty: "all"
								});
								navigate({ to: "/practice" });
							},
							className: "flex min-h-24 flex-col items-start gap-2 rounded-2xl border border-line bg-paper-2 p-3 text-start",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex size-9 items-center justify-center rounded-xl bg-pine-2 text-pine",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicIcon, {
										id: topic.id,
										className: "size-4"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-semibold leading-5",
									children: topic.label
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-muted",
									children: [
										num(solved),
										" از ",
										num(list.length)
									]
								})
							]
						}, topic.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-bold",
					children: "آخرین فعالیت‌ها"
				}), activities.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-2xl border border-dashed border-line px-4 py-5 text-sm text-muted",
					children: "هنوز فعالیتی ثبت نشده. با یک سؤال کوتاه شروع کنید."
				}) : activities.slice(0, 5).map((activity) => {
					const body = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-sm font-medium",
							children: activity.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-xs text-muted",
							children: [
								activity.correct ? "درست" : "نادرست",
								activity.points ? ` · ${num(activity.points)} امتیاز` : "",
								" · ",
								num(relativeFa(activity.at))
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4 text-muted" })]
					});
					return activity.questionId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/question/$id",
						params: { id: activity.questionId },
						className: "rounded-2xl border border-line bg-paper-2 px-3 py-3",
						children: body
					}, activity.id) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border border-line bg-paper-2 px-3 py-3",
						children: body
					}, activity.id);
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-center text-xs text-muted",
				children: [num(stats.known), " سؤال آزمایشی در این نسخه. سؤال‌های تازه را بعداً به بانک اضافه می‌کنید."]
			})
		]
	}) });
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-line bg-paper-2 px-2 py-3 text-center",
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
export { HomePage as component };
