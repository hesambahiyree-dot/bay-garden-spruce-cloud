import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as ChartColumn, C as Equal, _ as Plus, b as Hash, d as Sigma, g as Puzzle, h as Radical, i as Variable, s as Triangle, w as Divide } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/topic-icon-OQVo43pq.js
var import_jsx_runtime = require_jsx_runtime();
var ICONS = {
	arithmetic: Plus,
	integers: Hash,
	fractions: Divide,
	powers: Radical,
	algebra: Variable,
	equations: Equal,
	inequalities: Sigma,
	geometry: Triangle,
	stats: ChartColumn,
	puzzles: Puzzle
};
function TopicIcon({ id, className }) {
	const Icon = ICONS[id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className });
}
//#endregion
export { TopicIcon as t };
