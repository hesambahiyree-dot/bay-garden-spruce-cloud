//#region node_modules/.nitro/vite/services/ssr/assets/levels-CNvTvwdP.js
var LEVELS = [
	{
		name: "نوآموز",
		min: 0
	},
	{
		name: "کاوشگر",
		min: 50
	},
	{
		name: "حل‌کننده",
		min: 150
	},
	{
		name: "تحلیل‌گر",
		min: 320
	},
	{
		name: "استادکار",
		min: 560
	},
	{
		name: "چیره‌دست",
		min: 900
	}
];
function levelFor(points) {
	let index = 0;
	for (let i = 0; i < LEVELS.length; i++) if (points >= LEVELS[i].min) index = i;
	const current = LEVELS[index];
	const next = LEVELS[index + 1] ?? null;
	const span = next ? next.min - current.min : 1;
	const gained = points - current.min;
	return {
		current,
		next,
		ratio: next ? Math.max(0, Math.min(1, gained / span)) : 1,
		remain: next ? Math.max(0, next.min - points) : 0,
		index
	};
}
//#endregion
export { levelFor as t };
