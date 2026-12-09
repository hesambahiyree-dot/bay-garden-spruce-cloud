import { i as __toESM } from "../_runtime.mjs";
import { J as require_react, S as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as BookOpen, a as UserRound, u as SquarePen, y as House } from "../_libs/lucide-react.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/digits-B2PUpR5o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* قابلیت‌های نسخهٔ بعد. تا وقتی false هستند هیچ دکمهٔ خرید یا
* مسابقه‌ای در رابط نشان داده نمی‌شود.
* سؤال با access: "premium" هم مخفی می‌ماند.
*/
var features = {
	premiumPacks: false,
	timedExams: false,
	onlineContests: false,
	leaderboard: false,
	cloudSync: false
};
var roadmap = [
	{
		title: "بسته‌های سؤال",
		note: "مجموعه‌های پیشرفته، جدا از بانک رایگان."
	},
	{
		title: "آزمون زمان‌دار",
		note: "سنجش با وقت محدود، بدون حل خودکار."
	},
	{
		title: "مسابقه و رتبه",
		note: "نیاز به حساب آنلاین دارد و در این نسخه نیست."
	}
];
var free = {
	published: true,
	access: "free",
	packId: "sample"
};
/**
* همهٔ سؤال‌ها این‌جا جمع می‌شوند.
* بانک ۲۰۰تایی بعدی را به صورت یک آرایهٔ Question در فایل تازه بسازید
* و کنار sampleQuestions پخش کنید. نیازی به تغییر صفحه‌ها نیست.
*
* برنامه به شبکه وابسته نیست و همین داده داخل بستهٔ وب (و بعداً APK با Capacitor) می‌ماند.
*/
var allQuestions = [...[
	{
		...free,
		id: "arith-add",
		title: "جمع دو عدد",
		prompt: "حاصل جمع 48 و 27 را به دست آورید.",
		topic: "arithmetic",
		difficulty: "easy",
		points: 10,
		answer: "75",
		accepted: ["75"],
		numeric: true,
		order: 10,
		steps: [{
			title: "جدا کردن دهگان و یکان",
			body: "48 همان 40+8 است و 27 همان 20+7."
		}, {
			title: "جمع جزءها",
			body: "40+20=60 و 8+7=15. پس 60+15=75."
		}]
	},
	{
		...free,
		id: "arith-order",
		title: "ترتیب عملیات",
		prompt: "حاصل `12×15-40` را به دست آورید.",
		topic: "arithmetic",
		difficulty: "medium",
		points: 20,
		answer: "140",
		accepted: ["140"],
		numeric: true,
		order: 20,
		steps: [{
			title: "اول ضرب",
			body: "12×15=180. ضرب بر تفریق مقدم است."
		}, {
			title: "سپس تفریق",
			body: "180-40=140."
		}]
	},
	{
		...free,
		id: "arith-word",
		title: "عدد مجهول",
		prompt: "از عددی، یک‌سومِ آن کم شد و بعد 50 واحد به آن اضافه شد. حاصل 350 است. عدد اولیه چیست؟",
		topic: "arithmetic",
		difficulty: "veryHard",
		points: 50,
		answer: "450",
		accepted: ["450"],
		numeric: true,
		order: 30,
		steps: [
			{
				title: "نوشتن رابطه",
				body: "اگر عدد n باشد: n − n/3 + 50 = 350."
			},
			{
				title: "ساده‌کردن",
				body: "2n/3 + 50 = 350 پس 2n/3 = 300."
			},
			{
				title: "پیدا کردن n",
				body: "n = 300 × 3 / 2 = 450."
			}
		]
	},
	{
		...free,
		id: "int-sum",
		title: "جمع با عدد منفی",
		prompt: "حاصل `-7+12` چیست؟",
		topic: "integers",
		difficulty: "easy",
		points: 10,
		answer: "5",
		accepted: ["5"],
		numeric: true,
		order: 40,
		steps: [{
			title: "جهت‌ها",
			body: "از −7 به اندازهٔ 12 واحد به سمت مثبت حرکت می‌کنیم."
		}, {
			title: "نتیجه",
			body: "12−7=5."
		}]
	},
	{
		...free,
		id: "int-product",
		title: "ضرب دو منفی",
		prompt: "حاصل `(-4)×(-6)-8` را بنویسید.",
		topic: "integers",
		difficulty: "medium",
		points: 20,
		answer: "16",
		accepted: ["16"],
		numeric: true,
		order: 50,
		steps: [{
			title: "ضرب",
			body: "منفی در منفی مثبت است: (−4)×(−6)=24."
		}, {
			title: "تفریق",
			body: "24−8=16."
		}]
	},
	{
		...free,
		id: "int-chain",
		title: "تفریقِ عدد منفی",
		prompt: "حاصل `-15-(-9)+4` چیست؟",
		topic: "integers",
		difficulty: "hard",
		points: 35,
		answer: "-2",
		accepted: ["-2"],
		numeric: true,
		order: 60,
		steps: [{
			title: "تبدیل تفریق",
			body: "کم کردنِ −9 همان افزودن 9 است: −15+9+4."
		}, {
			title: "حساب",
			body: "−15+9=−6 و −6+4=−2."
		}]
	},
	{
		...free,
		id: "frac-add",
		title: "جمع دو کسر",
		prompt: "حاصل `\\frac{1}{2}+\\frac{1}{4}` را به ساده‌ترین شکل بنویسید.",
		topic: "fractions",
		difficulty: "easy",
		points: 10,
		answer: "\\frac{3}{4}",
		accepted: ["3/4", "0.75"],
		numeric: false,
		order: 70,
		steps: [{
			title: "مخرج مشترک",
			body: "یک‌دوم همان 2/4 است."
		}, {
			title: "جمع صورتها",
			body: "2/4 + 1/4 = 3/4. کسر ساده‌تر نمی‌شود."
		}]
	},
	{
		...free,
		id: "frac-mul",
		title: "ضرب کسرها",
		prompt: "حاصل `\\frac{2}{3}×\\frac{9}{4}` را ساده کنید.",
		topic: "fractions",
		difficulty: "medium",
		points: 20,
		answer: "\\frac{3}{2}",
		accepted: ["3/2", "1.5"],
		numeric: false,
		order: 80,
		steps: [{
			title: "ضرب صورت و مخرج",
			body: "(2×9)/(3×4)=18/12."
		}, {
			title: "ساده کردن",
			body: "بر 6 بخش می‌کنیم: 3/2."
		}]
	},
	{
		...free,
		id: "frac-mixed",
		title: "تقسیم عدد مخلوط",
		prompt: "2 و یک‌سوم را بر `\\frac{7}{9}` تقسیم کنید.",
		topic: "fractions",
		difficulty: "veryHard",
		points: 50,
		answer: "3",
		accepted: ["3"],
		numeric: true,
		order: 90,
		steps: [{
			title: "تبدیل به کسر",
			body: "2 و یک‌سوم = 7/3."
		}, {
			title: "ضرب در معکوس",
			body: "(7/3) ÷ (7/9) = (7/3) × (9/7) = 9/3 = 3."
		}]
	},
	{
		...free,
		id: "pow-basic",
		title: "توان ساده",
		prompt: "مقدار `2^{4}` چند است؟",
		topic: "powers",
		difficulty: "easy",
		points: 10,
		answer: "16",
		accepted: ["16"],
		numeric: true,
		order: 100,
		steps: [{
			title: "معنی توان",
			body: "2 به توان 4 یعنی 2×2×2×2."
		}, {
			title: "حساب",
			body: "4×2=8 و 8×2=16."
		}]
	},
	{
		...free,
		id: "pow-tower",
		title: "توانِ توان",
		prompt: "مقدار `(2^{3})^{2}÷4` چند است؟",
		topic: "powers",
		difficulty: "hard",
		points: 35,
		answer: "16",
		accepted: ["16"],
		numeric: true,
		order: 110,
		steps: [
			{
				title: "پرانتز",
				body: "2^{3}=8."
			},
			{
				title: "توان بیرونی",
				body: "8^{2}=64."
			},
			{
				title: "تقسیم",
				body: "64÷4=16."
			}
		]
	},
	{
		...free,
		id: "pow-root",
		title: "ساده‌کردن رادیکال",
		prompt: "`\\sqrt{48}` را ساده کنید و نتیجه را به شکل عدد ضربدر جذر بنویسید.",
		topic: "powers",
		difficulty: "veryHard",
		points: 50,
		answer: "4\\sqrt{3}",
		accepted: ["4sqrt(3)"],
		numeric: false,
		order: 120,
		steps: [{
			title: "عامل مربعی",
			body: "48=16×3 و 16 مربع کامل است."
		}, {
			title: "خروج از جذر",
			body: "√48 = √16 × √3 = 4√3."
		}]
	},
	{
		...free,
		id: "alg-like",
		title: "جمع عبارت‌های متشابه",
		prompt: "عبارت `3x+2x` را ساده کنید.",
		topic: "algebra",
		difficulty: "easy",
		points: 10,
		answer: "5x",
		accepted: ["5x"],
		numeric: false,
		order: 130,
		steps: [{
			title: "ضریب‌ها",
			body: "هر دو جمله بر حسب x هستند."
		}, {
			title: "جمع",
			body: "3+2=5 پس حاصل 5x است."
		}]
	},
	{
		...free,
		id: "alg-dist",
		title: "خاصیت توزیع",
		prompt: "پرانتز را باز کنید: `2(x+3)`",
		topic: "algebra",
		difficulty: "medium",
		points: 20,
		answer: "2x+6",
		accepted: ["2x+6", "6+2x"],
		numeric: false,
		order: 140,
		steps: [{
			title: "ضرب در هر جمله",
			body: "2 در x و 2 در 3 ضرب می‌شود."
		}, {
			title: "نتیجه",
			body: "2x+6."
		}]
	},
	{
		...free,
		id: "alg-diff",
		title: "اتحاد مزدوج",
		prompt: "حاصل `(x+2)(x-2)` را گسترده بنویسید.",
		topic: "algebra",
		difficulty: "hard",
		points: 35,
		answer: "x^{2}-4",
		accepted: ["x^2-4"],
		numeric: false,
		order: 150,
		steps: [{
			title: "اتحاد",
			body: "(a+b)(a−b)=a^{2}−b^{2}."
		}, {
			title: "جایگذاری",
			body: "a=x و b=2 پس x^{2}−4."
		}]
	},
	{
		...free,
		id: "eq-easy",
		title: "معادلهٔ یک‌مرحله‌ای",
		prompt: "جواب معادلهٔ `x+5=12` را بنویسید.",
		topic: "equations",
		difficulty: "easy",
		points: 10,
		answer: "7",
		accepted: ["7", "x=7"],
		numeric: false,
		order: 160,
		steps: [{
			title: "جدا کردن x",
			body: "از دو طرف 5 کم می‌کنیم."
		}, {
			title: "نتیجه",
			body: "x=12−5=7."
		}]
	},
	{
		...free,
		id: "eq-two",
		title: "معادلهٔ دومرحله‌ای",
		prompt: "جواب `2x-3=11` چیست؟",
		topic: "equations",
		difficulty: "medium",
		points: 20,
		answer: "7",
		accepted: ["7", "x=7"],
		numeric: false,
		order: 170,
		steps: [{
			title: "جمع",
			body: "به دو طرف 3 اضافه می‌کنیم: 2x=14."
		}, {
			title: "تقسیم",
			body: "بر 2 بخش می‌کنیم: x=7."
		}]
	},
	{
		...free,
		id: "eq-paren",
		title: "معادله با پرانتز",
		prompt: "جواب `3(x-1)=2x+4` را پیدا کنید.",
		topic: "equations",
		difficulty: "hard",
		points: 35,
		answer: "7",
		accepted: ["7", "x=7"],
		numeric: false,
		order: 180,
		steps: [{
			title: "باز کردن پرانتز",
			body: "3x−3=2x+4."
		}, {
			title: "جمع‌کردن جمله‌های x",
			body: "3x−2x=4+3 پس x=7."
		}]
	},
	{
		...free,
		id: "ineq-add",
		title: "نامعادلهٔ ساده",
		prompt: "مجموعهٔ جواب `x+2>5` را بنویسید.",
		topic: "inequalities",
		difficulty: "easy",
		points: 10,
		answer: "x>3",
		accepted: ["x>3"],
		numeric: false,
		order: 190,
		steps: [{
			title: "کم کردن",
			body: "از دو طرف 2 کم می‌کنیم. جهت عوض نمی‌شود."
		}, {
			title: "نتیجه",
			body: "x>3."
		}]
	},
	{
		...free,
		id: "ineq-flip",
		title: "ضرب در عدد منفی",
		prompt: "مجموعهٔ جواب `-2x<6` را بنویسید.",
		topic: "inequalities",
		difficulty: "medium",
		points: 20,
		answer: "x>-3",
		accepted: ["x>-3"],
		numeric: false,
		order: 200,
		steps: [{
			title: "تقسیم بر منفی",
			body: "دو طرف را بر −2 بخش می‌کنیم و جهت را برمی‌گردانیم."
		}, {
			title: "نتیجه",
			body: "x>−3."
		}]
	},
	{
		...free,
		id: "ineq-two",
		title: "نامعادلهٔ دومرحله‌ای",
		prompt: "مجموعهٔ جواب `3x-1≥5` را بنویسید.",
		topic: "inequalities",
		difficulty: "hard",
		points: 35,
		answer: "x≥2",
		accepted: ["x>=2"],
		numeric: false,
		order: 210,
		steps: [{
			title: "جمع",
			body: "3x≥6."
		}, {
			title: "تقسیم",
			body: "x≥2. جهت عوض نمی‌شود."
		}]
	},
	{
		...free,
		id: "geo-perim",
		title: "محیط مربع",
		prompt: "محیط مربعی به ضلع 6 را بنویسید.",
		topic: "geometry",
		difficulty: "easy",
		points: 10,
		answer: "24",
		accepted: ["24"],
		numeric: true,
		order: 220,
		steps: [{
			title: "فرمول",
			body: "محیط مربع چهار برابر ضلع است."
		}, {
			title: "حساب",
			body: "4×6=24."
		}]
	},
	{
		...free,
		id: "geo-rect",
		title: "مساحت مستطیل",
		prompt: "مساحت مستطیلی به طول 8 و عرض 5 چقدر است؟",
		topic: "geometry",
		difficulty: "medium",
		points: 20,
		answer: "40",
		accepted: ["40"],
		numeric: true,
		order: 230,
		steps: [{
			title: "فرمول",
			body: "مساحت مستطیل = طول × عرض."
		}, {
			title: "حساب",
			body: "8×5=40."
		}]
	},
	{
		...free,
		id: "geo-hyp",
		title: "وتر مثلث قائم",
		prompt: "در مثلث قائم‌الزاویه با اضلاع قائم 3 و 4، اندازهٔ وتر چیست؟",
		topic: "geometry",
		difficulty: "hard",
		points: 35,
		answer: "5",
		accepted: ["5"],
		numeric: true,
		order: 240,
		steps: [{
			title: "فیثاغورس",
			body: "وتر^{2} = 3^{2}+4^{2} = 9+16 = 25."
		}, {
			title: "جذر",
			body: "وتر = √25 = 5."
		}]
	},
	{
		...free,
		id: "stat-mean",
		title: "میانگین سه عدد",
		prompt: "میانگین 4، 6 و 8 چیست؟",
		topic: "stats",
		difficulty: "easy",
		points: 10,
		answer: "6",
		accepted: ["6"],
		numeric: true,
		order: 250,
		steps: [{
			title: "جمع",
			body: "4+6+8=18."
		}, {
			title: "تقسیم بر تعداد",
			body: "18÷3=6."
		}]
	},
	{
		...free,
		id: "stat-die",
		title: "احتمال عدد زوج",
		prompt: "در پرتاب یک تاس سالم، احتمال آمدن عدد زوج را به شکل کسر ساده بنویسید.",
		topic: "stats",
		difficulty: "medium",
		points: 20,
		answer: "\\frac{1}{2}",
		accepted: [
			"1/2",
			"0.5",
			"3/6"
		],
		numeric: false,
		order: 260,
		steps: [{
			title: "حالت‌های مطلوب",
			body: "عددهای زوج: 2 و 4 و 6، یعنی 3 حالت."
		}, {
			title: "احتمال",
			body: "3/6 = 1/2."
		}]
	},
	{
		...free,
		id: "stat-median",
		title: "میانه",
		prompt: "میانهٔ داده‌های 3، 9، 7، 12 و 10 چیست؟",
		topic: "stats",
		difficulty: "hard",
		points: 35,
		answer: "9",
		accepted: ["9"],
		numeric: true,
		order: 270,
		steps: [{
			title: "مرتب‌سازی",
			body: "3، 7، 9، 10، 12."
		}, {
			title: "دادهٔ وسط",
			body: "پنج داده داریم؛ سومی 9 است."
		}]
	},
	{
		...free,
		id: "puz-seq",
		title: "الگوی توانی",
		prompt: "عدد بعدی الگوی 2، 4، 8، 16 چیست؟",
		topic: "puzzles",
		difficulty: "easy",
		points: 10,
		answer: "32",
		accepted: ["32"],
		numeric: true,
		order: 280,
		steps: [{
			title: "رابطه",
			body: "هر جمله دو برابر جملهٔ قبل است."
		}, {
			title: "جملهٔ بعد",
			body: "16×2=32."
		}]
	},
	{
		...free,
		id: "puz-work",
		title: "کار گروهی",
		prompt: "سه کارگر کاری را در 6 روز تمام می‌کنند. همان کار با دو کارگر، با سرعت یکسان، چند روز طول می‌کشد؟",
		topic: "puzzles",
		difficulty: "medium",
		points: 20,
		answer: "9",
		accepted: ["9"],
		numeric: true,
		order: 290,
		steps: [{
			title: "حجم کار",
			body: "3×6=18 کارگر-روز."
		}, {
			title: "دو کارگر",
			body: "18÷2=9 روز."
		}]
	},
	{
		...free,
		id: "puz-digit",
		title: "عدد دو رقمی",
		prompt: "عددی دو رقمی است. مجموع رقم‌هایش 11 است و اگر رقم‌ها جابه‌جا شوند 27 واحد کوچک‌تر می‌شود. خود عدد را بنویسید.",
		topic: "puzzles",
		difficulty: "veryHard",
		points: 50,
		answer: "74",
		accepted: ["74"],
		numeric: true,
		order: 300,
		steps: [
			{
				title: "مجهول‌ها",
				body: "رقم دهگان a و یکان b. پس a+b=11 و عدد برابر 10a+b است."
			},
			{
				title: "اختلاف",
				body: "(10a+b)−(10b+a)=27 پس 9(a−b)=27 و a−b=3."
			},
			{
				title: "حل دستگاه",
				body: "a+b=11 و a−b=3 نتیجه می‌دهد a=7 و b=4. عدد 74 است."
			}
		]
	},
	{
		id: "draft-hidden",
		title: "پیش‌نویس منتشرنشده",
		prompt: "این سؤال نباید در تمرین دیده شود.",
		topic: "arithmetic",
		difficulty: "easy",
		points: 10,
		answer: "1",
		accepted: ["1"],
		numeric: true,
		steps: [{
			title: "پنهان",
			body: "فقط برای آزمون ساختار بانک است."
		}],
		order: 900,
		published: false,
		access: "free",
		packId: "sample"
	},
	{
		id: "premium-sample",
		title: "نمونهٔ بستهٔ پیشرفته",
		prompt: "این سؤال متعلق به بستهٔ آینده است.",
		topic: "puzzles",
		difficulty: "hard",
		points: 35,
		answer: "1",
		accepted: ["1"],
		numeric: true,
		steps: [{
			title: "بسته",
			body: "تا فعال شدن بسته‌ها در فهرست تمرین نمی‌آید."
		}],
		order: 910,
		published: true,
		access: "premium",
		packId: "advanced"
	}
]];
function visibleQuestions(source = allQuestions) {
	return source.filter((question) => question.published && (question.access === "free" || features.premiumPacks)).slice().sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
}
function filterQuestions(list, filter) {
	return list.filter((question) => (filter.topic === "all" || question.topic === filter.topic) && (filter.difficulty === "all" || question.difficulty === filter.difficulty));
}
function findQuestion(id) {
	return visibleQuestions().find((question) => question.id === id);
}
function blankPage(id) {
	return {
		id,
		strokes: [],
		stickers: [],
		scale: 1,
		panX: 0,
		panY: 0
	};
}
var FA$1 = "۰۱۲۳۴۵۶۷۸۹";
var AR = "٠١٢٣٤٥٦٧٨٩";
function toLatinDigits(value) {
	return value.replace(/[۰-۹٠-٩]/g, (ch) => {
		const fa = FA$1.indexOf(ch);
		if (fa >= 0) return String(fa);
		const ar = AR.indexOf(ch);
		return ar >= 0 ? String(ar) : ch;
	});
}
function normalize(value) {
	return toLatinDigits(value).replace(/\s+/g, "").replace(/[×·⋅*]/g, "*").replace(/÷/g, "/").replace(/[−–—]/g, "-").replace(/≠/g, "!=").replace(/≤/g, "<=").replace(/≥/g, ">=").replace(/π/g, "pi").replace(/°/g, "deg").replace(/٫/g, ".").toLowerCase();
}
function atom(value) {
	return /^[0-9.]+$/.test(value) || /^[a-z][a-z0-9]*$/.test(value);
}
function canonicalize(raw) {
	let value = normalize(raw);
	for (let pass = 0; pass < 6; pass++) value = value.replace(/\(([^()]+)\)\/\(([^()]+)\)/g, (all, num, den) => atom(num) && atom(den) ? `${num}/${den}` : all).replace(/\^\(([^()]+)\)/g, (all, inner) => atom(inner) ? `^${inner}` : all).replace(/_\(([^()]+)\)/g, (all, inner) => atom(inner) ? `_${inner}` : all).replace(/√\[([^\]]+)\]\(([^()]*)\)/g, "root($1,$2)").replace(/√\(([^()]*)\)/g, "sqrt($1)").replace(/√([0-9]+(?:\.[0-9]+)?)/g, "sqrt($1)").replace(/(\d)\*(?=[a-z(√])/g, "$1");
	return value;
}
var Num = class {
	i = 0;
	source;
	constructor(source) {
		this.source = source;
	}
	eof() {
		return this.i >= this.source.length;
	}
	peek() {
		return this.source[this.i] ?? "";
	}
	parseExpr() {
		let value = this.parseTerm();
		while (this.peek() === "+" || this.peek() === "-") {
			const op = this.peek();
			this.i += 1;
			const right = this.parseTerm();
			value = op === "+" ? value + right : value - right;
		}
		return value;
	}
	parseTerm() {
		let value = this.parsePow();
		while (this.peek() === "*" || this.peek() === "/") {
			const op = this.peek();
			this.i += 1;
			const right = this.parsePow();
			if (op === "/" && right === 0) throw new Error("div0");
			value = op === "*" ? value * right : value / right;
		}
		return value;
	}
	parsePow() {
		const base = this.parseUnary();
		if (this.peek() === "^") {
			this.i += 1;
			return base ** this.parsePow();
		}
		return base;
	}
	parseUnary() {
		if (this.peek() === "+") {
			this.i += 1;
			return this.parseUnary();
		}
		if (this.peek() === "-") {
			this.i += 1;
			return -this.parseUnary();
		}
		return this.parsePrimary();
	}
	parsePrimary() {
		if (this.peek() === "(") {
			this.i += 1;
			const value = this.parseExpr();
			if (this.peek() !== ")") throw new Error("paren");
			this.i += 1;
			return value;
		}
		const match = /^(\d+(?:\.\d+)?)/.exec(this.source.slice(this.i));
		if (!match) throw new Error("num");
		this.i += match[1].length;
		return Number(match[1]);
	}
};
function pureNumber(canonical) {
	if (!canonical || !/^[-+0-9.*/()^]+$/.test(canonical)) return null;
	try {
		const parser = new Num(canonical);
		const value = parser.parseExpr();
		if (!parser.eof() || !Number.isFinite(value)) return null;
		return value;
	} catch {
		return null;
	}
}
function matches(raw, accepted, numeric) {
	const user = canonicalize(raw);
	if (!user) return false;
	for (const item of accepted) {
		const target = canonicalize(item);
		if (user === target) return true;
		if (!numeric) continue;
		const left = pureNumber(user);
		const right = pureNumber(target);
		if (left != null && right != null && Math.abs(left - right) < 1e-6) return true;
	}
	return false;
}
function uid() {
	return Math.random().toString(36).slice(2, 10);
}
function emptyCaret() {
	return {
		path: [],
		offset: 0
	};
}
var defaultScoring = {
	easy: 10,
	medium: 20,
	hard: 35,
	veryHard: 50
};
var firstPage = blankPage("page-1");
var initial = {
	name: "کاربر",
	theme: "system",
	digits: "fa",
	points: 0,
	streak: 0,
	bestStreak: 0,
	scoring: defaultScoring,
	attempts: {},
	bookmarks: [],
	activities: [],
	filter: {
		topic: "all",
		difficulty: "all"
	},
	drafts: {},
	scratches: {},
	pages: [firstPage],
	pageId: firstPage.id
};
var useApp = create()(persist((set, get) => ({
	...initial,
	setName: (name) => set({ name: name.trim().slice(0, 24) || "کاربر" }),
	setTheme: (theme) => set({ theme }),
	setDigits: (digits) => set({ digits }),
	setScoring: (scoring) => set({ scoring }),
	setFilter: (filter) => set({ filter }),
	toggleBookmark: (id) => {
		set({ bookmarks: get().bookmarks.includes(id) ? get().bookmarks.filter((item) => item !== id) : [id, ...get().bookmarks] });
	},
	saveDraft: (id, row) => set({ drafts: {
		...get().drafts,
		[id]: row
	} }),
	saveScratch: (id, strokes) => set({ scratches: {
		...get().scratches,
		[id]: strokes
	} }),
	reveal: (id) => {
		const prev = get().attempts[id];
		if (prev?.correct) {
			set({ attempts: {
				...get().attempts,
				[id]: {
					...prev,
					revealed: true
				}
			} });
			return;
		}
		set({ attempts: {
			...get().attempts,
			[id]: {
				correct: false,
				points: prev?.points ?? 0,
				at: prev?.at ?? Date.now(),
				revealed: true,
				answer: prev?.answer ?? "",
				submitted: prev?.submitted ?? false,
				locked: true
			}
		} });
	},
	submit: (question, raw) => {
		const ok = matches(raw, question.accepted, question.numeric);
		const prev = get().attempts[question.id];
		const now = Date.now();
		if (prev?.correct) {
			set({ attempts: {
				...get().attempts,
				[question.id]: {
					...prev,
					answer: raw,
					at: now,
					submitted: true
				}
			} });
			return {
				kind: "already",
				awarded: 0
			};
		}
		const locked = Boolean(prev?.locked);
		let awarded = 0;
		let streak = get().streak;
		if (ok && !locked) {
			awarded = get().scoring[question.difficulty] ?? question.points;
			streak += 1;
		} else if (!ok) streak = 0;
		const attempt = {
			correct: ok,
			points: (prev?.points ?? 0) + awarded,
			at: now,
			revealed: prev?.revealed ?? false,
			answer: raw,
			submitted: true,
			locked: locked || ok
		};
		const activity = {
			id: uid(),
			at: now,
			title: question.title,
			questionId: question.id,
			correct: ok,
			points: awarded
		};
		set({
			attempts: {
				...get().attempts,
				[question.id]: attempt
			},
			points: get().points + awarded,
			streak,
			bestStreak: Math.max(get().bestStreak, streak),
			activities: [activity, ...get().activities].slice(0, 40)
		});
		if (ok && awarded > 0) return {
			kind: "correct",
			awarded
		};
		if (ok) return {
			kind: "seen",
			awarded: 0
		};
		return {
			kind: "wrong",
			awarded: 0
		};
	},
	resetProgress: () => set({
		points: 0,
		streak: 0,
		bestStreak: 0,
		attempts: {},
		bookmarks: [],
		activities: [],
		drafts: {},
		scratches: {}
	}),
	setPages: (pages, pageId) => set({
		pages: pages.length > 0 ? pages : [blankPage("page-1")],
		pageId: pageId ?? pages[0]?.id ?? "page-1"
	})
}), {
	name: "riazi-challenge",
	storage: createJSONStorage(() => localStorage),
	skipHydration: true,
	partialize: (state) => ({
		name: state.name,
		theme: state.theme,
		digits: state.digits,
		points: state.points,
		streak: state.streak,
		bestStreak: state.bestStreak,
		scoring: state.scoring,
		attempts: state.attempts,
		bookmarks: state.bookmarks,
		activities: state.activities,
		filter: state.filter,
		drafts: state.drafts,
		scratches: state.scratches,
		pages: state.pages,
		pageId: state.pageId
	})
}));
function pointsFor(question, scoring) {
	return scoring[question.difficulty] ?? question.points;
}
function statsOf(attempts) {
	const list = Object.values(attempts).filter((item) => item.submitted);
	const correct = list.filter((item) => item.correct).length;
	const known = visibleQuestions().length;
	return {
		answered: list.length,
		correct,
		accuracy: list.length ? Math.round(correct / list.length * 100) : 0,
		known
	};
}
function applyTheme(theme) {
	const dark = theme === "dark" || theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches;
	document.documentElement.classList.toggle("dark", dark);
}
function useThemeSync() {
	const theme = useApp((state) => state.theme);
	(0, import_react.useEffect)(() => {
		applyTheme(theme);
		if (theme !== "system") return;
		const media = window.matchMedia("(prefers-color-scheme: dark)");
		const onChange = () => applyTheme("system");
		media.addEventListener("change", onChange);
		return () => media.removeEventListener("change", onChange);
	}, [theme]);
}
function useHydrated() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		Promise.resolve(useApp.persist.rehydrate()).then(() => setReady(true));
	}, []);
	return ready;
}
var NAV = [
	{
		to: "/",
		label: "خانه",
		icon: House,
		exact: true
	},
	{
		to: "/practice",
		label: "تمرین",
		icon: SquarePen,
		exact: false
	},
	{
		to: "/notebook",
		label: "دفتر",
		icon: BookOpen,
		exact: false
	},
	{
		to: "/profile",
		label: "پروفایل",
		icon: UserRound,
		exact: false
	}
];
function Shell({ children, nav = true }) {
	useThemeSync();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto min-h-dvh w-full max-w-lg bg-paper text-ink",
		children: [children, nav ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
			className: "safe-bottom fixed inset-x-0 bottom-0 z-30 mx-auto grid w-full max-w-lg grid-cols-4 border-t border-line bg-paper-2",
			children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: item.to,
				activeOptions: { exact: item.exact },
				className: "nav-link flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-medium",
				activeProps: { className: "active" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "size-5" }), item.label]
			}, item.to))
		}) : null]
	});
}
var FA = "۰۱۲۳۴۵۶۷۸۹";
function formatDigits(value, style) {
	const text = String(value);
	if (style === "en") return text;
	return text.replace(/\d/g, (d) => FA[Number(d)] ?? d);
}
function relativeFa(at, now = Date.now()) {
	const seconds = Math.max(0, Math.round((now - at) / 1e3));
	if (seconds < 45) return "همین حالا";
	const minutes = Math.round(seconds / 60);
	if (minutes < 60) return `${minutes} دقیقه پیش`;
	const hours = Math.round(minutes / 60);
	if (hours < 24) return `${hours} ساعت پیش`;
	return `${Math.round(hours / 24)} روز پیش`;
}
//#endregion
export { findQuestion as a, relativeFa as c, uid as d, useApp as f, filterQuestions as i, roadmap as l, visibleQuestions as m, blankPage as n, formatDigits as o, useHydrated as p, emptyCaret as r, pointsFor as s, Shell as t, statsOf as u };
