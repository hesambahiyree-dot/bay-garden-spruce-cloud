//#region node_modules/.nitro/vite/services/ssr/assets/topics-C1LSReb7.js
var TOPICS = [
	{
		id: "arithmetic",
		label: "حساب و عملیات",
		blurb: "جمع، تفریق، ضرب و تقسیم"
	},
	{
		id: "integers",
		label: "اعداد صحیح و گویا",
		blurb: "علامت، ترتیب و چهار عمل"
	},
	{
		id: "fractions",
		label: "کسرها",
		blurb: "جمع، ضرب و ساده‌سازی"
	},
	{
		id: "powers",
		label: "توان و رادیکال",
		blurb: "توان، جذر و ساده کردن"
	},
	{
		id: "algebra",
		label: "عبارت‌های جبری",
		blurb: "ساده کردن و ضرب"
	},
	{
		id: "equations",
		label: "معادلات",
		blurb: "پیدا کردن مجهول"
	},
	{
		id: "inequalities",
		label: "نامعادلات",
		blurb: "بازه و جهت نامساوی"
	},
	{
		id: "geometry",
		label: "هندسه",
		blurb: "طول، مساحت و وتر"
	},
	{
		id: "stats",
		label: "آمار و احتمال",
		blurb: "میانگین، میانه، شانس"
	},
	{
		id: "puzzles",
		label: "ترکیبی و هوش",
		blurb: "الگو و مسئلهٔ کلامی"
	}
];
var DIFFICULTIES = [
	{
		id: "easy",
		label: "آسان"
	},
	{
		id: "medium",
		label: "متوسط"
	},
	{
		id: "hard",
		label: "سخت"
	},
	{
		id: "veryHard",
		label: "بسیار سخت"
	}
];
function topicLabel(id) {
	return TOPICS.find((topic) => topic.id === id)?.label ?? id;
}
function difficultyLabel(id) {
	return DIFFICULTIES.find((item) => item.id === id)?.label ?? id;
}
//#endregion
export { topicLabel as i, TOPICS as n, difficultyLabel as r, DIFFICULTIES as t };
