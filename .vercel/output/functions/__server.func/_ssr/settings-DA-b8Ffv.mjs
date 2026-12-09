import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { D as ChevronRight } from "../_libs/lucide-react.mjs";
import { f as useApp, l as roadmap, o as formatDigits, p as useHydrated, t as Shell } from "./digits-B2PUpR5o.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/settings-DA-b8Ffv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var THEMES = [
	{
		id: "light",
		label: "روشن"
	},
	{
		id: "dark",
		label: "تیره"
	},
	{
		id: "system",
		label: "سیستم"
	}
];
var DIGITS = [{
	id: "fa",
	label: "فارسی"
}, {
	id: "en",
	label: "لاتین"
}];
var SCORE_FIELDS = [
	{
		key: "easy",
		label: "آسان"
	},
	{
		key: "medium",
		label: "متوسط"
	},
	{
		key: "hard",
		label: "سخت"
	},
	{
		key: "veryHard",
		label: "بسیار سخت"
	}
];
function SettingsPage() {
	const name = useApp((state) => state.name);
	const theme = useApp((state) => state.theme);
	const digits = useApp((state) => state.digits);
	const scoring = useApp((state) => state.scoring);
	const setName = useApp((state) => state.setName);
	const setTheme = useApp((state) => state.setTheme);
	const setDigits = useApp((state) => state.setDigits);
	const setScoring = useApp((state) => state.setScoring);
	const resetProgress = useApp((state) => state.resetProgress);
	const hydrated = useHydrated();
	const [confirm, setConfirm] = (0, import_react.useState)(false);
	const [draftName, setDraftName] = (0, import_react.useState)(name);
	(0, import_react.useEffect)(() => {
		if (hydrated) setDraftName(useApp.getState().name);
	}, [hydrated]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-6 px-4 pt-6 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					"aria-label": "خانه",
					className: "flex size-11 items-center justify-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-bold",
					children: "تنظیمات"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex flex-col gap-2 text-sm font-medium",
				children: ["نام", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: draftName,
					maxLength: 24,
					onChange: (event) => setDraftName(event.target.value),
					onBlur: () => setName(draftName),
					className: "min-h-11 rounded-2xl border border-line bg-paper-2 px-3 text-base"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-medium",
					children: "حالت نمایش"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-2",
					children: THEMES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": theme === item.id,
						onClick: () => setTheme(item.id),
						className: theme === item.id ? "min-h-11 rounded-xl bg-pine text-sm font-semibold text-paper" : "min-h-11 rounded-xl border border-line bg-paper-2 text-sm",
						children: item.label
					}, item.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
					className: "text-sm font-medium",
					children: "رقم‌ها در فرمول و امتیاز"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: DIGITS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": digits === item.id,
						onClick: () => setDigits(item.id),
						className: digits === item.id ? "min-h-11 rounded-xl bg-pine text-sm font-semibold text-paper" : "min-h-11 rounded-xl border border-line bg-paper-2 text-sm",
						children: [
							item.label,
							" · ",
							formatDigits("0123456789", item.id)
						]
					}, item.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "text-sm font-medium",
						children: "امتیاز هر سطح"
					}),
					SCORE_FIELDS.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center justify-between gap-3 text-sm",
						children: [field.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							inputMode: "numeric",
							value: scoring[field.key],
							onChange: (event) => {
								const next = Number(event.target.value);
								if (!Number.isFinite(next)) return;
								setScoring({
									...scoring,
									[field.key]: Math.max(0, Math.min(200, Math.round(next)))
								});
							},
							className: "min-h-11 w-24 rounded-xl border border-line bg-paper-2 px-3 text-center tabular-nums"
						})]
					}, field.key)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-xl border border-line text-sm",
						onClick: () => setScoring({
							easy: 10,
							medium: 20,
							hard: 35,
							veryHard: 50
						}),
						children: "بازگشت امتیازها به پیش‌فرض"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-line bg-paper-2 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-bold",
						children: "نسخه‌های بعد"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted",
						children: "این‌ها هنوز فعال نیستند و دکمه‌ای برای پرداخت ندارند."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-3 flex flex-col gap-2",
						children: roadmap.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: item.note
						})] }, item.title))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-bold",
						children: "پیشرفت ذخیره‌شده"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "امتیاز، پاسخ‌ها، نشان‌ها و پیش‌نویس‌ها پاک می‌شوند. دفتر ریاضی می‌ماند."
					}),
					confirm ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-xl bg-brass text-sm font-semibold text-paper",
							onClick: () => {
								resetProgress();
								setConfirm(false);
							},
							children: "تأیید پاک‌سازی"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-xl border border-line text-sm",
							onClick: () => setConfirm(false),
							children: "انصراف"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 rounded-xl border border-line text-sm",
						onClick: () => setConfirm(true),
						children: "پاک کردن امتیاز و پاسخ‌ها"
					})
				]
			})
		]
	}) });
}
//#endregion
export { SettingsPage as component };
