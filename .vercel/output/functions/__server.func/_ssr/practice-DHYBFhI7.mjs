import { S as require_jsx_runtime, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { O as ChevronLeft, j as Bookmark, k as Check } from "../_libs/lucide-react.mjs";
import { f as useApp, i as filterQuestions, m as visibleQuestions, o as formatDigits, s as pointsFor, t as Shell } from "./digits-B2PUpR5o.mjs";
import { n as Chip, t as Button } from "./ui-CClA2yok.mjs";
import { t as TopicIcon } from "./topic-icon-OQVo43pq.mjs";
import { i as topicLabel, n as TOPICS, r as difficultyLabel, t as DIFFICULTIES } from "./topics-C1LSReb7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/practice-DHYBFhI7.js
var import_jsx_runtime = require_jsx_runtime();
function PracticePage() {
	const navigate = useNavigate();
	const filter = useApp((state) => state.filter);
	const setFilter = useApp((state) => state.setFilter);
	const attempts = useApp((state) => state.attempts);
	const bookmarks = useApp((state) => state.bookmarks);
	const scoring = useApp((state) => state.scoring);
	const digits = useApp((state) => state.digits);
	const questions = filterQuestions(visibleQuestions(), filter);
	const num = (value) => formatDigits(value, digits);
	function openFirst() {
		const next = questions.find((question) => !attempts[question.id]?.correct) ?? questions[0];
		if (!next) return;
		navigate({
			to: "/question/$id",
			params: { id: next.id }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-4 px-4 pt-6 pb-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-bold",
				children: "تمرین"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted",
				children: "موضوع و سطح را انتخاب کنید. حل سؤال خودکار نیست."
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2 overflow-x-auto pb-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: filter.topic === "all",
					onClick: () => setFilter({
						...filter,
						topic: "all"
					}),
					children: "همه"
				}), TOPICS.map((topic) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: filter.topic === topic.id,
					onClick: () => setFilter({
						...filter,
						topic: topic.id
					}),
					children: topic.label
				}, topic.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: filter.difficulty === "all",
					onClick: () => setFilter({
						...filter,
						difficulty: "all"
					}),
					children: "هر سطح"
				}), DIFFICULTIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					pressed: filter.difficulty === item.id,
					onClick: () => setFilter({
						...filter,
						difficulty: item.id
					}),
					children: item.label
				}, item.id))]
			}),
			questions.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: openFirst,
				children: "شروع از اولین سؤال حل‌نشده"
			}) : null,
			questions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-2xl border border-dashed border-line px-4 py-8 text-center text-sm text-muted",
				children: "سؤالی با این فیلتر پیدا نشد. فیلتر را عوض کنید یا بعداً به بانک سؤال اضافه کنید."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: questions.map((question, index) => {
					const attempt = attempts[question.id];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/question/$id",
						params: { id: question.id },
						className: "flex items-center gap-3 rounded-2xl border border-line bg-paper-2 px-3 py-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-10 shrink-0 items-center justify-center rounded-xl bg-pine-2 text-pine",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicIcon, {
									id: question.topic,
									className: "size-4"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block truncate text-sm font-semibold",
									children: [
										num(index + 1),
										". ",
										question.title
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs text-muted",
									children: [
										topicLabel(question.topic),
										" · ",
										difficultyLabel(question.difficulty),
										" · ",
										num(pointsFor(question, scoring)),
										" امتیاز"
									]
								})]
							}),
							bookmarks.includes(question.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { className: "size-4 text-brass" }) : null,
							attempt?.correct ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-pine" }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4 text-muted" })
						]
					}) }, question.id);
				})
			})
		]
	}) });
}
//#endregion
export { PracticePage as component };
