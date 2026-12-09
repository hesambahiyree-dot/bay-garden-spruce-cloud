import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ui-CClA2yok.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function Button({ variant = "primary", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold transition-transform duration-150 ease-out active:not-disabled:scale-[0.96] disabled:opacity-50", variant === "primary" && "bg-pine text-paper", variant === "soft" && "bg-pine-2 text-pine", variant === "line" && "border border-line bg-paper-2 text-ink", variant === "ghost" && "bg-transparent text-ink", className),
		...props
	});
}
function Chip({ pressed, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		"aria-pressed": pressed,
		className: cn("min-h-11 shrink-0 rounded-full border px-3 text-sm font-medium transition-transform duration-150 active:scale-[0.96] disabled:opacity-40", pressed ? "border-pine bg-pine text-paper" : "border-line bg-paper-2 text-ink", className),
		...props
	});
}
//#endregion
export { Chip as n, cn as r, Button as t };
