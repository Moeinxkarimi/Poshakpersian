// ==========================================================================
// پارسی مزون — منطق تعاملی فروشگاه (جاوااسکریپت خالص)
// ==========================================================================

const CATEGORIES = [
  "همه محصولات",
  "مانتو و شکت",
  "شومیز و بلوز",
  "شلوار و شلوارک",
  "دامن",
  "پیراهن و سارافون",
  "هودی و سویشرت",
  "کت و شلوار",
  "ست لباس",
  "بافت و پلیور",
  "شال و روسری",
  "کیف و اکسسوری",
];

const FREE_SHIPPING_THRESHOLD = 2500000;
const SHIPPING_FEE = 59000;

const PRODUCTS = [
  {
    id: 101,
    name: "شکت پشمی اورسایز کاتیا",
    category: "مانتو و شکت",
    price: 2198000,
    originalPrice: 2680000,
    image: "./src/assets/images/prod_manto_shacket_1797345927026.jpg",
    svgType: null,
    colors: [
      { name: "سبز سدری", hex: "#7e876c" },
      { name: "شتری گرم", hex: "#b89674" },
      { name: "مشکی", hex: "#262626" },
    ],
    sizes: ["۳۶", "۳۸", "۴۰", "۴۲"],
    collections: ["new", "bestseller", "sale"],
    fabric: "فوتر پشمی لطیف با آستر نخی",
    fit: "آزاد و راحت (فری‌سایز تا ۴۴)",
    length: "۸۲ سانتی‌متر",
    description:
      "شکت پشمی کاتیا با برش مدرن و جیب‌های پاکتی کاربردی، انتخابی ایده‌آل برای استایل‌های روزمره پاییز و زمستان است. عکس‌برداری با نور طبیعی برای نمایش رنگ واقعی پارچه انجام شده است.",
  },
  {
    id: 102,
    name: "شومیز ساتن مرواریدی یاسمین",
    category: "شومیز و بلوز",
    price: 1398000,
    originalPrice: null,
    image: "./src/assets/images/prod_shomiz_blouse_1797345928047.jpg",
    svgType: null,
    colors: [
      { name: "سفید مرواریدی", hex: "#f4f1ea" },
      { name: "کرم شامپاینی", hex: "#e6d8c3" },
      { name: "سرمه‌ای", hex: "#24344d" },
    ],
    sizes: ["۳۶", "۳۸", "۴۰", "۴۲"],
    collections: ["new", "bestseller"],
    fabric: "ساتن ابریشم مات ضدچروک",
    fit: "راسته کلاسیک با سرآستین پیلی‌دار",
    length: "۶۸ سانتی‌متر",
    description:
      "شومیز مجلسی و اداری یاسمین با سرآستین‌های پلیسه ظریف و دکمه‌های مخفی، ایستایی بسیار شیکی روی شلوار پارچه‌ای و دامن دارد.",
  },
  {
    id: 103,
    name: "کت و شلوار مجلسی موکا پانیذ",
    category: "کت و شلوار",
    price: 3768000,
    originalPrice: 4250000,
    image: "./src/assets/images/prod_suit_set_1797345926473.jpg",
    svgType: null,
    colors: [
      { name: "موکا روشن", hex: "#9b836c" },
      { name: "مشکی ذغالی", hex: "#2a2a2c" },
      { name: "نسکافه‌ای", hex: "#c3a992" },
    ],
    sizes: ["۳۶", "۳۸", "۴۰", "۴۲", "۴۴"],
    collections: ["bestseller", "sale"],
    fabric: "کرپ گاباردین گرم بالا و آسترکشی کامل",
    fit: "الگوی مزونی خوش‌فرم با شلوار بگ",
    length: "کت ۷۴ / شلوار ۱۰۵ سانتی‌متر",
    description:
      "ست کت تک‌دکمه و شلوار دم‌پاگشاد پانیذ، دوخته شده با الگوی استاندارد برای مهمانی‌های رسمی، قرارهای کاری و مراسم‌های خاص.",
  },
  {
    id: 104,
    name: "سارافون پیلی‌دار مجلسی رها",
    category: "پیراهن و سارافون",
    price: 1898000,
    originalPrice: 2290000,
    image: "./src/assets/images/prod_dress_sarafan_1797345925684.jpg",
    svgType: null,
    colors: [
      { name: "زرشکی تیره", hex: "#6a1d2f" },
      { name: "سرمه‌ای", hex: "#1f2e47" },
      { name: "سبز یشمی", hex: "#284b3e" },
    ],
    sizes: ["۳۶", "۳۸", "۴۰", "۴۲"],
    collections: ["new", "sale"],
    fabric: "کرپ حریر ریزش‌دار با پلیسه حرارتی ثابت",
    fit: "کمر برش‌دار و دامن میدی کلوش",
    length: "۱۲۴ سانتی‌متر",
    description:
      "سارافون میدی رها با پلیسه‌های ظریف و ایستایی بی‌نقص؛ قابل ست کردن با انواع شومیز و بلوزهای آستین‌بلند نخی.",
  },
  {
    id: 105,
    name: "پلیور بافت کشمیری ترنم",
    category: "بافت و پلیور",
    price: 1248000,
    originalPrice: 1580000,
    image: "./src/assets/images/prod_accessories_knit_1797345927102.jpg",
    svgType: null,
    colors: [
      { name: "کاراملی", hex: "#a97e57" },
      { name: "کرم استخوانی", hex: "#eae3d5" },
      { name: "قهوه‌ای", hex: "#5a4232" },
    ],
    sizes: ["فری‌سایز (۳۶ تا ۴۴)"],
    collections: ["bestseller", "sale"],
    fabric: "نخ کشمیر ترک ضدپرز و بسیار لطیف",
    fit: "راحت و نیمه‌آزاد",
    length: "۶۴ سانتی‌متر",
    description:
      "بافت ریب‌دار گرم و سبک با بافت متراکم که بدون ایجاد حساسیت پوستی، گرمای دلپذیری در روزهای خنک فراهم می‌کند.",
  },
  {
    id: 106,
    name: "مانتو ترنچ کتان بهاره پارسی",
    category: "مانتو و شکت",
    price: 2698000,
    originalPrice: null,
    image: "./src/assets/images/hero_parsi_editorial_1797345925668.jpg",
    svgType: null,
    colors: [
      { name: "خاکی شنی", hex: "#c7ab88" },
      { name: "کرم", hex: "#e3d6c1" },
      { name: "زیتونی", hex: "#6a7158" },
    ],
    sizes: ["۳۶", "۳۸", "۴۰", "۴۲"],
    collections: ["new", "bestseller"],
    fabric: "کتان تی‌سی درجه یک و تنفس‌پذیر",
    fit: "کمربنددار با یقه انگلیسی",
    length: "۱۱۵ سانتی‌متر",
    description:
      "مانتو ترنچ امضای poshak persian با کمربند قابل تنظیم و دوخت تمیز، مناسب استفاده روزمره و استایل‌های مینیمال.",
  },
  {
    id: 107,
    name: "شلوار کرپ راسته قد نود صبا",
    category: "شلوار و شلوارک",
    price: 968000,
    originalPrice: 1180000,
    image: null,
    svgType: "trousers",
    colors: [
      { name: "مشکی", hex: "#27272a" },
      { name: "کرم نخودی", hex: "#d6cab8" },
      { name: "طوسی سنگی", hex: "#71717a" },
    ],
    sizes: ["۳۶", "۳۸", "۴۰", "۴۲", "۴۴"],
    collections: ["bestseller", "sale"],
    fabric: "کرپ مازراتی کشسان و بدون آبرفت",
    fit: "فاق بلند با پیلی جلو",
    length: "۹۲ سانتی‌متر",
    description:
      "شلوار راسته پرطرفدار صبا با کشش ملایم در کمر و فرم‌دهی عالی پاها، مناسب ست کردن با مانتو، شکت و شومیز.",
  },
  {
    id: 108,
    name: "دامن میدی پلیسه کلاسیک گلاره",
    category: "دامن",
    price: 890000,
    originalPrice: null,
    image: null,
    svgType: "skirt",
    colors: [
      { name: "کرم شکلاتی", hex: "#b5967d" },
      { name: "مشکی", hex: "#262626" },
      { name: "سبز پاستلی", hex: "#8aa191" },
    ],
    sizes: ["۳۶", "۳۸", "۴۰", "۴۲"],
    collections: ["new"],
    fabric: "کرپ شانتون ریزش‌دار با کمر کشی پنهان",
    fit: "کمر بلند و قد میدی",
    length: "۸۵ سانتی‌متر",
    description:
      "دامن پلیسه گلاره با چین‌های منظم و پارچه سبک؛ گزینه‌ای شیک برای مهمانی‌های عصرانه و استایل‌های دخترانه.",
  },
  {
    id: 109,
    name: "هودی دورس سه‌نخ پاییزی شایلین",
    category: "هودی و سویشرت",
    price: 1190000,
    originalPrice: 1490000,
    image: null,
    svgType: "hoodie",
    colors: [
      { name: "طوسی ملانژ", hex: "#8f9296" },
      { name: "زرشکی", hex: "#872337" },
      { name: "کرم وانیلی", hex: "#e9e2d4" },
    ],
    sizes: ["۳۸", "۴۰", "۴۲", "فری‌سایز"],
    collections: ["new", "sale"],
    fabric: "دورس سه‌نخ پنبه‌ای داخل کرکی",
    fit: "اورسایز اسپرت با کلاه دولایه",
    length: "۷۲ سانتی‌متر",
    description:
      "هودی ضخیم و گرم شایلین با جیب کانگورویی و سرآستین کشبافت مقاوم که پس از شست‌وشو تغییر فرم نمی‌دهد.",
  },
  {
    id: 110,
    name: "ست بلوز و دامن مجلسی آوا",
    category: "ست لباس",
    price: 2150000,
    originalPrice: 2550000,
    image: null,
    svgType: "set",
    colors: [
      { name: "صورتی چرک", hex: "#b87f83" },
      { name: "نسکافه‌ای", hex: "#a68b76" },
      { name: "سرمه‌ای", hex: "#273752" },
    ],
    sizes: ["۳۶", "۳۸", "۴۰", "۴۲"],
    collections: ["bestseller", "sale"],
    fabric: "کرپ جودون لطیف بدون نیاز به اتو",
    fit: "ست دوتکه هماهنگ",
    length: "بلوز ۶۰ / دامن ۸۶ سانتی‌متر",
    description:
      "ست کامل بلوز یقه ایستاده و دامن کلوش آوا برای روزهایی که یک استایل آماده، هماهنگ و شیک می‌خواهید.",
  },
  {
    id: 111,
    name: "شال نخی مودال ابریشمی میله‌ای",
    category: "شال و روسری",
    price: 448000,
    originalPrice: 540000,
    image: null,
    svgType: "shawl",
    colors: [
      { name: "کرم طلایی", hex: "#cbb089" },
      { name: "رز کوارتز", hex: "#c78e94" },
      { name: "مشکی", hex: "#282828" },
    ],
    sizes: ["تک‌سایز (۲۰۰×۷۵)"],
    collections: ["new", "sale"],
    fabric: "نخ مودال ابریشم خنک و ضدسرخوردن",
    fit: "قواره بلند و سبک",
    length: "۲۰۰ × ۷۵ سانتی‌متر",
    description:
      "شال سبک و چهارفصل با بافت تنفس‌پذیر که به خوبی روی سر می‌ایستد و با مانتوها و شومیزهای poshak persian ست می‌شود.",
  },
  {
    id: 112,
    name: "کیف دوشی چرم و کمربند دایمند",
    category: "کیف و اکسسوری",
    price: 1090000,
    originalPrice: null,
    image: null,
    svgType: "bag",
    colors: [
      { name: "مشکی", hex: "#222224" },
      { name: "قهوه‌ای عسلی", hex: "#8e5832" },
      { name: "سفید استخوانی", hex: "#e5dfd3" },
    ],
    sizes: ["تک‌سایز"],
    collections: ["bestseller"],
    fabric: "چرم صنعتی گرید A با یراق رنگ ثابت",
    fit: "بند زنجیری و چرمی قابل تنظیم",
    length: "۲۴ × ۱۶ × ۷ سانتی‌متر",
    description:
      "ست کیف دوشی ساختارمند به همراه کمربند کلاسیک هم‌رنگ با قفل فلزی طلایی رنگ ثابت برای تکمیل استایل مجلسی و روزمره.",
  },
];

// ---------- Storage Keys & State ----------
const STORAGE_KEYS = {
  CART: "parsimezon_cart_v1",
  WISHLIST: "parsimezon_wishlist_v1",
  USER: "parsimezon_user_v1",
  ORDERS: "parsimezon_orders_v1",
};

const COUPONS = {
  PERSIAN10: { percent: 10, label: "تخفیف ۱۰٪ کالکشن جدید (PERSIAN10)" },
  VIP20: { percent: 20, label: "تخفیف ۲۰٪ ویژه مشتریان (VIP20)" },
};

const state = {
  category: "همه محصولات",
  collection: "all",
  sort: "featured",
  search: "",
  couponCode: null,
  selectedVariants: {}, // { [productId]: { colorIndex, sizeIndex } }
  cart: sanitizeCart(loadJSON(STORAGE_KEYS.CART, [])),
  wishlist: sanitizeWishlist(loadJSON(STORAGE_KEYS.WISHLIST, [])),
  user: sanitizeUser(loadJSON(STORAGE_KEYS.USER, null)),
  orders: sanitizeOrders(loadJSON(STORAGE_KEYS.ORDERS, [])),
};

// Initialize default color/size selections
PRODUCTS.forEach((p) => {
  state.selectedVariants[p.id] = { colorIndex: 0, sizeIndex: 0 };
});

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

function sanitizeCart(value) {
  if (!Array.isArray(value)) return [];
  return value.map((item) => {
    if (!item || typeof item !== "object") return null;
    const product = PRODUCTS.find((p) => p.id === Number(item.productId));
    if (!product) return null;
    const color = product.colors.find((c) => c.name === item.colorName) || product.colors[0];
    const size = product.sizes.includes(item.size) ? item.size : product.sizes[0];
    const qty = Math.floor(Number(item.qty));
    if (!Number.isFinite(qty) || qty < 1 || qty > 99) return null;
    const key = `${product.id}__${color.name}__${size}`;
    return {
      key,
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      colorName: color.name,
      colorHex: color.hex,
      size,
      image: product.image,
      svgType: product.svgType,
      qty,
    };
  }).filter(Boolean);
}

function sanitizeWishlist(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map(Number).filter((id) => PRODUCTS.some((p) => p.id === id)))];
}

function sanitizeUser(value) {
  if (!value || typeof value !== "object") return null;
  const name = typeof value.name === "string" ? value.name.trim().slice(0, 80) : "";
  const phone = typeof value.phone === "string" ? value.phone.trim().slice(0, 20) : "";
  return name && phone ? { name, phone } : null;
}

function sanitizeOrders(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((order) => order && typeof order === "object" &&
    typeof order.id === "string" && Number.isFinite(Number(order.total)) &&
    Number.isFinite(Number(order.itemsCount)) && Number(order.itemsCount) > 0
  ).slice(0, 100).map((order) => ({
    id: String(order.id).slice(0, 40),
    total: Math.max(0, Number(order.total)),
    itemsCount: Math.max(1, Math.floor(Number(order.itemsCount))),
    date: typeof order.date === "string" ? order.date.slice(0, 40) : "",
  }));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

// ---------- Persian Number & Price Utilities ----------
const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

function toPersianDigits(input) {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

function formatToman(amount) {
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, "٬");
  return `${toPersianDigits(formatted)} تومان`;
}

function getDiscountPercent(product) {
  if (!product.originalPrice || product.originalPrice <= product.price) return 0;
  return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
}

// ---------- Bespoke Studio Garment SVG Visuals (Color-Reactive) ----------
function renderGarmentSVG(svgType, colorHex) {
  const shadeDark = adjustHex(colorHex, -24);
  const shadeLight = adjustHex(colorHex, 22);

  const templates = {
    trousers: `
      <svg viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M62 28h96l6 38 14 186h-48l-20-132-20 132H42L56 66l6-38Z" fill="${colorHex}" stroke="${shadeDark}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M62 28h96v20H62V28Z" fill="${shadeDark}" opacity="0.22"/>
        <path d="M110 48v44M82 48l-4 32M138 48l4 32" stroke="${shadeDark}" stroke-width="2" stroke-linecap="round"/>
        <rect x="102" y="32" width="16" height="10" rx="2" fill="#e6dfd3" stroke="${shadeDark}" stroke-width="1.5"/>
        <path d="M84 95l-12 145M136 95l12 145" stroke="${shadeLight}" stroke-width="1.5" opacity="0.45"/>
      </svg>`,
    skirt: `
      <svg viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M76 32h68l4 20 42 192c-52 12-108 12-160 0L72 52l4-20Z" fill="${colorHex}" stroke="${shadeDark}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M76 32h68v18H76V32Z" fill="${shadeDark}" opacity="0.28"/>
        <path d="M88 50L70 245M100 50L90 249M110 50v201M120 50l10 199M132 50l18 195" stroke="${shadeDark}" stroke-width="1.8" opacity="0.5"/>
        <path d="M94 50L78 247M126 50l16 197" stroke="${shadeLight}" stroke-width="1.4" opacity="0.45"/>
      </svg>`,
    hoodie: `
      <svg viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M82 32c14-14 42-14 56 0l10 24 38 20-16 86-20-6-8-52v138H78V104l-8 52-20 6-16-86 38-20 10-24Z" fill="${colorHex}" stroke="${shadeDark}" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M84 44c16 14 36 14 52 0" stroke="${shadeDark}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M100 54v28M120 54v28" stroke="#f5f3ef" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M82 172h56l8 42H74l8-42Z" fill="${shadeDark}" opacity="0.2"/>
        <rect x="78" y="230" width="64" height="14" rx="2" fill="${shadeDark}" opacity="0.28"/>
      </svg>`,
    set: `
      <svg viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M74 36h72l26 24-12 66-16-4-6-36v42H82V86l-6 36-16 4-12-66 26-24Z" fill="${colorHex}" stroke="${shadeDark}" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M92 36l18 22 18-22" stroke="${shadeDark}" stroke-width="2" fill="none"/>
        <path d="M82 134h56l32 114c-40 10-80 10-120 0l32-114Z" fill="${shadeDark}" opacity="0.88" stroke="${shadeDark}" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M96 134l-14 114M124 134l14 114" stroke="${shadeLight}" stroke-width="1.5" opacity="0.4"/>
      </svg>`,
    shawl: `
      <svg viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M58 50c34-18 70-18 104 0l14 176c-46 16-86 16-132 0L58 50Z" fill="${colorHex}" stroke="${shadeDark}" stroke-width="2.2"/>
        <path d="M70 46c26 28 54 64 56 184" stroke="${shadeLight}" stroke-width="2.2" opacity="0.55"/>
        <path d="M148 46c-18 42-22 102-12 184" stroke="${shadeDark}" stroke-width="2" opacity="0.35"/>
        <path d="M48 228v18M64 232v18M80 235v18M96 237v18M112 238v18M128 237v18M144 235v18M160 232v18M172 228v18" stroke="${shadeDark}" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`,
    bag: `
      <svg viewBox="0 0 220 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M76 94V68c0-20 15-34 34-34s34 14 34 34v26" stroke="#b9935a" stroke-width="4" stroke-dasharray="4 3"/>
        <rect x="40" y="92" width="140" height="106" rx="10" fill="${colorHex}" stroke="${shadeDark}" stroke-width="2.5"/>
        <path d="M40 102c0-6 5-10 10-10h120c5 0 10 4 10 10v44l-70 18-70-18v-44Z" fill="${shadeLight}" opacity="0.22" stroke="${shadeDark}" stroke-width="2"/>
        <rect x="97" y="142" width="26" height="18" rx="3" fill="#d9b25f" stroke="#7d5c24" stroke-width="1.8"/>
        <path d="M36 226h148v16H36v-16Z" rx="4" fill="${colorHex}" stroke="${shadeDark}" stroke-width="2"/>
        <rect x="162" y="222" width="20" height="24" rx="3" fill="none" stroke="#d9b25f" stroke-width="2.5"/>
      </svg>`,
  };

  return templates[svgType] || "";
}

function adjustHex(hex, amount) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000ff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

// ---------- Toast Helper ----------
let toastTimer = null;
function showToast(message) {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2800);
}

// ---------- Filtering & Sorting ----------
function normalizePersianSearch(value) {
  return String(value)
    .normalize("NFKC")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function getFilteredProducts() {
  const q = normalizePersianSearch(state.search);

  const filtered = PRODUCTS.filter((p) => {
    if (state.category !== "همه محصولات" && p.category !== state.category) {
      return false;
    }
    if (state.collection !== "all" && !p.collections.includes(state.collection)) {
      return false;
    }
    if (q) {
      const haystack = normalizePersianSearch(`${p.name} ${p.category} ${p.description} ${p.fabric}`);
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  switch (state.sort) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "discount":
      filtered.sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));
      break;
    case "newest":
      filtered.sort((a, b) => Number(b.collections.includes("new")) - Number(a.collections.includes("new")));
      break;
    default:
      break;
  }

  return filtered;
}

// ---------- Render Categories ----------
function renderCategories() {
  const bar = document.getElementById("category-bar");
  const mobileCatLinks = document.getElementById("mobile-category-links");

  if (bar) {
    bar.innerHTML = CATEGORIES.map(
      (cat) => `
      <button
        type="button"
        class="cat-btn ${state.category === cat ? "active" : ""}"
        role="tab"
        aria-selected="${state.category === cat}"
        data-category="${cat}"
      >
        ${cat}
      </button>
    `
    ).join("");
  }

  if (mobileCatLinks) {
    mobileCatLinks.innerHTML = CATEGORIES.map(
      (cat) => `
      <button type="button" class="mobile-cat-btn" data-category-jump="${cat}" data-mobile-close>
        ${cat}
      </button>
    `
    ).join("");
  }
}

// ---------- Render Product Grid ----------
function renderProducts() {
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("empty-state");
  const countEl = document.getElementById("results-count");
  const resetBtn = document.getElementById("reset-filters-btn");

  const items = getFilteredProducts();
  const hasFilters =
    state.category !== "همه محصولات" || state.collection !== "all" || state.search.trim() !== "";

  if (resetBtn) {
    resetBtn.hidden = !hasFilters;
  }

  if (countEl) {
    countEl.textContent = `نمایش ${toPersianDigits(items.length)} محصول از ${toPersianDigits(PRODUCTS.length)} مدل موجود`;
  }

  if (!grid || !emptyState) return;

  if (items.length === 0) {
    grid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  grid.innerHTML = items
    .map((product, index) => {
      const sel = state.selectedVariants[product.id] || { colorIndex: 0, sizeIndex: 0 };
      const activeColor = product.colors[sel.colorIndex] || product.colors[0];
      const discountPct = getDiscountPercent(product);
      const isFav = state.wishlist.includes(product.id);

      const mediaHtml = product.image
        ? `<img
            src="${product.image}"
            alt="${product.name}"
            class="product-img"
            loading="lazy"
            referrerpolicy="no-referrer"
          />`
        : `<div class="product-svg-stage" data-svg-product="${product.id}">
            ${renderGarmentSVG(product.svgType, activeColor.hex)}
          </div>`;

      const tagHtml =
        discountPct > 0
          ? `<span class="discount-tag">${toPersianDigits(discountPct)}٪ تخفیف</span>`
          : product.collections.includes("new")
          ? `<span class="new-tag">جدید</span>`
          : "";

      const priceHtml = product.originalPrice
        ? `<span class="price-current price-sale">${formatToman(product.price)}</span>
           <span class="price-old">${formatToman(product.originalPrice)}</span>`
        : `<span class="price-current">${formatToman(product.price)}</span>`;

      const swatchesHtml = product.colors
        .map(
          (c, idx) => `
          <button
            type="button"
            class="swatch-btn ${idx === sel.colorIndex ? "active" : ""}"
            style="background-color: ${c.hex};"
            title="${c.name}"
            aria-label="انتخاب رنگ ${c.name}"
            data-select-color="${product.id}"
            data-color-index="${idx}"
          ></button>
        `
        )
        .join("");

      const sizesHtml = product.sizes
        .map(
          (sz, idx) => `
          <button
            type="button"
            class="size-btn ${idx === sel.sizeIndex ? "active" : ""}"
            data-select-size="${product.id}"
            data-size-index="${idx}"
          >
            ${sz}
          </button>
        `
        )
        .join("");

      const staggerMs = Math.min(index * 30, 180);
      return `
        <article class="product-card" data-product-id="${product.id}" style="--stagger: ${staggerMs}ms;">
          <div class="product-media">
            ${mediaHtml}
            ${tagHtml}
            <button
              type="button"
              class="fav-card-btn ${isFav ? "is-fav" : ""}"
              aria-label="${isFav ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}"
              data-toggle-fav="${product.id}"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.5 4 8.5 4c2 0 3.5 1 3.5 2.5C12 5 13.5 4 15.5 4c4 0 7 3.5 5.5 7.5-2 5-9 9.5-9 9.5z" />
              </svg>
            </button>
            <div class="card-quick-overlay">
              <button type="button" class="quick-overlay-btn quick-overlay-btn-accent" data-add-cart="${product.id}">
                افزودن فوری
              </button>
              <button type="button" class="quick-overlay-btn" data-open-detail="${product.id}">
                مشاهده سریع
              </button>
            </div>
          </div>
          <div class="product-body">
            <div class="product-meta-line">
              <span>${product.category}</span>
              <span>رنگ: ${activeColor.name}</span>
            </div>
            <h3 class="product-title">
              <button type="button" class="product-title-btn" data-open-detail="${product.id}">
                ${product.name}
              </button>
            </h3>
            <div class="product-price-block">
              ${priceHtml}
            </div>
            <div class="variant-row">
              <div class="swatch-group" aria-label="انتخاب رنگ">
                ${swatchesHtml}
              </div>
              <div class="size-group" aria-label="انتخاب سایز">
                ${sizesHtml}
              </div>
            </div>
            <div class="card-actions">
              <button type="button" class="btn btn-primary btn-card-add" data-add-cart="${product.id}">
                افزودن به سبد خرید
              </button>
              <button type="button" class="btn btn-outline btn-card-detail" data-open-detail="${product.id}">
                مشاهده جزئیات
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// ---------- Cart Logic ----------
function addToCart(productId, colorIndex, sizeIndex, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const color = product.colors[colorIndex] || product.colors[0];
  const size = product.sizes[sizeIndex] || product.sizes[0];
  const key = `${product.id}__${color.name}__${size}`;

  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      productId: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      colorName: color.name,
      colorHex: color.hex,
      size,
      image: product.image,
      svgType: product.svgType,
      qty,
    });
  }

  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
  triggerBadgePop("cart-count");
  showToast(`«${product.name}» به سبد خرید اضافه شد.`);
}

function triggerBadgePop(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.classList.remove("badge-pop");
  void el.offsetWidth;
  el.classList.add("badge-pop");
}

function updateCartQty(key, delta) {
  const item = state.cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.key !== key);
  }
  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function removeFromCart(key) {
  state.cart = state.cart.filter((i) => i.key !== key);
  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const originalTotal = state.cart.reduce((sum, item) => sum + item.originalPrice * item.qty, 0);
  const savings = Math.max(0, originalTotal - subtotal);

  const activeCoupon = state.couponCode && COUPONS[state.couponCode] ? COUPONS[state.couponCode] : null;
  const couponDiscount = activeCoupon ? Math.round((subtotal * activeCoupon.percent) / 100) : 0;
  const discountedSubtotal = Math.max(0, subtotal - couponDiscount);
  const shipping = subtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const grandTotal = discountedSubtotal + shipping;

  const headerCount = document.getElementById("cart-count");
  const headerTotal = document.getElementById("header-cart-total");
  const mobileHeaderCount = document.getElementById("mobile-cart-count");
  const drawerCount = document.getElementById("drawer-cart-count");

  if (headerCount) headerCount.textContent = toPersianDigits(totalCount);
  if (mobileHeaderCount) mobileHeaderCount.textContent = toPersianDigits(totalCount);
  if (headerTotal) headerTotal.textContent = formatToman(subtotal);
  if (drawerCount) drawerCount.textContent = `${toPersianDigits(totalCount)} کالا`;

  // Shipping Progress Bar
  const progressText = document.getElementById("shipping-progress-text");
  const progressFill = document.getElementById("shipping-bar-fill");
  if (progressText && progressFill) {
    if (discountedSubtotal === 0) {
      progressText.textContent = `ارسال رایگان برای سفارش‌های بالای ${formatToman(FREE_SHIPPING_THRESHOLD)}`;
      progressFill.style.width = "0%";
    } else if (discountedSubtotal >= FREE_SHIPPING_THRESHOLD) {
      progressText.textContent = "تبریک! ارسال سفارش شما به سراسر ایران رایگان است.";
      progressFill.style.width = "100%";
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - discountedSubtotal;
      const pct = Math.min(100, Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100));
      progressText.textContent = `تا ارسال رایگان فقط ${formatToman(remaining)} دیگر باقی مانده است.`;
      progressFill.style.width = `${pct}%`;
    }
  }

  const container = document.getElementById("cart-items-container");
  const footer = document.getElementById("cart-footer");
  const checkoutForm = document.getElementById("checkout-form");
  const successView = document.getElementById("order-success-view");

  if (!container || !footer) return;

  // Keep checkout/success views untouched if currently active
  const inCheckout = checkoutForm && !checkoutForm.hidden;
  const inSuccess = successView && !successView.hidden;

  if (state.cart.length === 0 && !inSuccess) {
    if (checkoutForm) checkoutForm.hidden = true;
    container.hidden = false;
    footer.hidden = true;
    container.innerHTML = `
      <div class="cart-empty">
        <p>سبد خرید شما در حال حاضر خالی است.</p>
        <button type="button" class="btn btn-outline" id="cart-browse-btn">مشاهده محصولات فروشگاه</button>
      </div>
    `;
    const browseBtn = document.getElementById("cart-browse-btn");
    if (browseBtn) {
      browseBtn.addEventListener("click", () => {
        closeCartDrawer();
        document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
      });
    }
    return;
  }

  if (!inCheckout && !inSuccess) {
    container.hidden = false;
    footer.hidden = false;
  }

  container.innerHTML = state.cart
    .map((item) => {
      const thumb = item.image
        ? `<img src="${item.image}" alt="${item.name}" referrerpolicy="no-referrer" />`
        : `<div class="product-svg-stage" style="padding: 6px;">${renderGarmentSVG(item.svgType, item.colorHex)}</div>`;

      return `
        <div class="cart-item">
          <div class="cart-item-thumb">${thumb}</div>
          <div class="cart-item-info">
            <div class="cart-item-top">
              <h3 class="cart-item-title">${item.name}</h3>
              <button type="button" class="cart-remove-btn" data-remove-cart="${item.key}">حذف</button>
            </div>
            <div class="cart-item-variant">رنگ: ${item.colorName} · سایز: ${item.size}</div>
            <div class="cart-item-bottom">
              <div class="qty-stepper">
                <button type="button" class="qty-btn" aria-label="کاهش تعداد" data-qty-minus="${item.key}">−</button>
                <span class="qty-val">${toPersianDigits(item.qty)}</span>
                <button type="button" class="qty-btn" aria-label="افزایش تعداد" data-qty-plus="${item.key}">+</button>
              </div>
              <span class="cart-item-price">${formatToman(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const subtotalEl = document.getElementById("cart-subtotal");
  const discountRow = document.getElementById("cart-discount-row");
  const savingsEl = document.getElementById("cart-savings");
  const couponRow = document.getElementById("cart-coupon-row");
  const couponLabel = document.getElementById("cart-coupon-label");
  const couponAmount = document.getElementById("cart-coupon-amount");
  const shippingEl = document.getElementById("cart-shipping");
  const totalEl = document.getElementById("cart-total");

  if (subtotalEl) subtotalEl.textContent = formatToman(subtotal);
  if (discountRow && savingsEl) {
    discountRow.hidden = savings === 0;
    savingsEl.textContent = formatToman(savings);
  }
  if (couponRow && couponLabel && couponAmount) {
    couponRow.hidden = couponDiscount === 0;
    if (activeCoupon) {
      couponLabel.textContent = activeCoupon.label;
      couponAmount.textContent = `− ${formatToman(couponDiscount)}`;
    }
  }
  if (shippingEl) shippingEl.textContent = shipping === 0 ? "رایگان" : formatToman(shipping);
  if (totalEl) totalEl.textContent = formatToman(grandTotal);
}

// ---------- Wishlist ----------
function toggleWishlist(productId) {
  const exists = state.wishlist.includes(productId);
  if (exists) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    showToast("از لیست علاقه‌مندی‌ها حذف شد.");
  } else {
    state.wishlist.push(productId);
    showToast("به لیست علاقه‌مندی‌ها اضافه شد.");
  }
  saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
  updateWishlistBadge();
  renderProducts();
}

function updateWishlistBadge() {
  const badge = document.getElementById("wishlist-count");
  if (badge) badge.textContent = toPersianDigits(state.wishlist.length);
}

function openWishlistModal() {
  const backdrop = document.getElementById("wishlist-modal-backdrop");
  const body = document.getElementById("wishlist-modal-body");
  if (!backdrop || !body) return;

  const favProducts = PRODUCTS.filter((p) => state.wishlist.includes(p.id));

  body.innerHTML = `
    <h2 id="wishlist-modal-title" style="margin:0 0 14px;font-size:19px;">علاقه‌مندی‌های شما</h2>
    ${
      favProducts.length === 0
        ? `<p style="color:var(--text-secondary);">هنوز محصولی به لیست علاقه‌مندی‌ها اضافه نکرده‌اید.</p>`
        : `<div style="display:flex;flex-direction:column;gap:12px;">
            ${favProducts
              .map(
                (p) => `
              <div class="order-history-item" style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
                <div>
                  <strong>${p.name}</strong>
                  <div style="color:var(--text-muted);font-size:12.5px;">${formatToman(p.price)}</div>
                </div>
                <div style="display:flex;gap:8px;">
                  <button type="button" class="btn btn-primary" style="min-height:34px;padding:6px 12px;font-size:12.5px;" data-open-detail="${p.id}">مشاهده</button>
                  <button type="button" class="btn btn-outline" style="min-height:34px;padding:6px 10px;font-size:12.5px;" data-wish-remove="${p.id}">حذف</button>
                </div>
              </div>
            `
              )
              .join("")}
          </div>`
    }
  `;

  backdrop.hidden = false;
}

// ---------- Product Detail Modal ----------
let modalState = { productId: null, colorIndex: 0, sizeIndex: 0, qty: 1 };

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const cardSel = state.selectedVariants[product.id] || { colorIndex: 0, sizeIndex: 0 };
  modalState = {
    productId: product.id,
    colorIndex: cardSel.colorIndex,
    sizeIndex: cardSel.sizeIndex,
    qty: 1,
  };

  renderProductModalContent();
  document.getElementById("product-modal-backdrop").hidden = false;
}

function renderProductModalContent() {
  const product = PRODUCTS.find((p) => p.id === modalState.productId);
  const body = document.getElementById("product-modal-body");
  if (!product || !body) return;

  const activeColor = product.colors[modalState.colorIndex] || product.colors[0];
  const discountPct = getDiscountPercent(product);
  const isFav = state.wishlist.includes(product.id);

  const mediaHtml = product.image
    ? `<img src="${product.image}" alt="${product.name}" referrerpolicy="no-referrer" />`
    : `<div class="product-svg-stage">${renderGarmentSVG(product.svgType, activeColor.hex)}</div>`;

  body.innerHTML = `
    <div class="modal-media">${mediaHtml}</div>
    <div class="modal-info">
      <div class="modal-cat">${product.category} ${discountPct > 0 ? `· ${toPersianDigits(discountPct)}٪ تخفیف` : ""}</div>
      <h2 class="modal-title" id="modal-product-title">${product.name}</h2>
      <div class="product-price-block">
        <span class="price-current ${product.originalPrice ? "price-sale" : ""}" style="font-size:19px;">
          ${formatToman(product.price)}
        </span>
        ${product.originalPrice ? `<span class="price-old">${formatToman(product.originalPrice)}</span>` : ""}
      </div>
      <p class="modal-desc">${product.description}</p>

      <div class="modal-specs">
        <div class="spec-item"><span>جنس پارچه</span><strong>${product.fabric}</strong></div>
        <div class="spec-item"><span>تن‌خور و فرم</span><strong>${product.fit}</strong></div>
        <div class="spec-item"><span>قد لباس / ابعاد</span><strong>${product.length}</strong></div>
        <div class="spec-item"><span>مبدا ارسال</span><strong>انبار تهران (پست و تیپاکس)</strong></div>
      </div>

      <div class="variant-row">
        <div class="swatch-group">
          <span class="swatch-label">رنگ انتخابی (${activeColor.name}):</span>
          ${product.colors
            .map(
              (c, idx) => `
            <button
              type="button"
              class="swatch-btn ${idx === modalState.colorIndex ? "active" : ""}"
              style="background-color:${c.hex};"
              title="${c.name}"
              aria-label="رنگ ${c.name}"
              data-modal-color="${idx}"
            ></button>
          `
            )
            .join("")}
        </div>
        <div class="size-group" style="margin-top:4px;">
          <span class="swatch-label">سایز:</span>
          ${product.sizes
            .map(
              (sz, idx) => `
            <button
              type="button"
              class="size-btn ${idx === modalState.sizeIndex ? "active" : ""}"
              data-modal-size="${idx}"
            >${sz}</button>
          `
            )
            .join("")}
        </div>
        <button type="button" class="size-guide-toggle" id="toggle-size-guide" aria-expanded="false">
          مشاهده جدول راهنمای سایزبندی (سانتی‌متر)
        </button>
        <div id="size-guide-panel" class="size-guide-panel" hidden>
          <table class="size-guide-table">
            <thead>
              <tr>
                <th>سایز</th>
                <th>دور سینه</th>
                <th>دور کمر</th>
                <th>دور باسن</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>۳۶</td><td>۸۴–۸۸</td><td>۶۶–۷۰</td><td>۹۰–۹۴</td></tr>
              <tr><td>۳۸</td><td>۸۸–۹۲</td><td>۷۰–۷۴</td><td>۹۴–۹۸</td></tr>
              <tr><td>۴۰</td><td>۹۲–۹۶</td><td>۷۴–۷۸</td><td>۹۸–۱۰۲</td></tr>
              <tr><td>۴۲</td><td>۹۶–۱۰۲</td><td>۷۸–۸۴</td><td>۱۰۲–۱۰۸</td></tr>
              <tr><td>۴۴</td><td>۱۰۲–۱۰۸</td><td>۸۴–۹۰</td><td>۱۰۸–۱۱۴</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div style="display:flex;align-items:center;gap:12px;margin-top:8px;">
        <div class="qty-stepper">
          <button type="button" class="qty-btn" id="modal-qty-minus" aria-label="کاهش تعداد">−</button>
          <span class="qty-val">${toPersianDigits(modalState.qty)}</span>
          <button type="button" class="qty-btn" id="modal-qty-plus" aria-label="افزایش تعداد">+</button>
        </div>
        <button type="button" class="btn btn-primary" style="flex:1;" id="modal-add-to-cart">
          افزودن به سبد خرید
        </button>
        <button type="button" class="btn btn-outline" id="modal-toggle-fav" aria-label="علاقه‌مندی">
          ${isFav ? "حذف از علاقه‌مندی" : "ذخیره"}
        </button>
      </div>
    </div>
  `;
}

// ---------- Account Modal ----------
function updateAccountButtonLabel() {
  const label = document.getElementById("account-btn-label");
  if (!label) return;
  label.textContent = state.user ? state.user.name : "حساب کاربری";
}

function openAccountModal(mode = "login") {
  const backdrop = document.getElementById("account-modal-backdrop");
  const body = document.getElementById("account-modal-body");
  if (!backdrop || !body) return;

  if (state.user) {
    body.innerHTML = `
      <div class="account-profile-card">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <h2 id="account-modal-title" style="margin:0;font-size:19px;">سلام، ${escapeHTML(state.user.name)}</h2>
          <button type="button" id="logout-btn" class="text-btn">خروج از حساب</button>
        </div>
        <div style="font-size:13.5px;color:var(--text-secondary);">شماره تماس: <span dir="ltr">${escapeHTML(state.user.phone)}</span></div>
        <h3 style="margin:8px 0 4px;font-size:15px;">سفارش‌های ثبت‌شده شما</h3>
        ${
          state.orders.length === 0
            ? `<p style="margin:0;font-size:13.5px;color:var(--text-muted);">هنوز سفارشی ثبت نکرده‌اید.</p>`
            : state.orders
                .map(
                  (o) => `
              <div class="order-history-item">
                <div style="display:flex;justify-content:space-between;font-weight:700;">
                  <span>کد پیگیری: ${escapeHTML(o.id)}</span>
                  <span>${formatToman(o.total)}</span>
                </div>
                <div style="color:var(--text-secondary);margin-top:4px;">${toPersianDigits(o.itemsCount)} کالا · وضعیت: در حال پردازش در انبار تهران</div>
              </div>
            `
                )
                .join("")
        }
      </div>
    `;
  } else {
    body.innerHTML = `
      <h2 id="account-modal-title" style="margin:0 0 12px;font-size:19px;">حساب کاربری <span dir="ltr">poshak persian</span></h2>
      <div class="account-tabs">
        <button type="button" class="account-tab ${mode === "login" ? "active" : ""}" data-auth-tab="login">ورود</button>
        <button type="button" class="account-tab ${mode === "register" ? "active" : ""}" data-auth-tab="register">ایجاد حساب کاربری</button>
      </div>
      <form id="auth-form" style="display:flex;flex-direction:column;gap:12px;">
        ${
          mode === "register"
            ? `<div class="form-field">
                <label for="auth-name">نام و نام خانوادگی</label>
                <input type="text" id="auth-name" required placeholder="مثال: نیلوفر کریمی" />
              </div>`
            : ""
        }
        <div class="form-field">
          <label for="auth-phone">شماره موبایل</label>
          <input type="tel" id="auth-phone" required pattern="(?:09|۰۹|٠٩)[0-9۰-۹٠-٩]{9}" title="شماره موبایل باید با ۰۹ شروع شود و ۱۱ رقم باشد." placeholder="09123456789" dir="ltr" />
        </div>
        <div class="form-field">
          <label for="auth-pass">رمز عبور</label>
          <input type="password" id="auth-pass" required minlength="6" placeholder="حداقل ۶ کاراکتر" dir="ltr" />
        </div>
        <button type="submit" class="btn btn-primary btn-full">
          ${mode === "login" ? "ورود به حساب" : "ثبت‌نام و ورود"}
        </button>
      </form>
    `;
  }

  backdrop.hidden = false;
}

// ---------- Drawer & Modal Open/Close ----------
function openCartDrawer() {
  const backdrop = document.getElementById("cart-drawer-backdrop");
  const container = document.getElementById("cart-items-container");
  const checkoutForm = document.getElementById("checkout-form");
  const successView = document.getElementById("order-success-view");

  if (checkoutForm) checkoutForm.hidden = true;
  if (successView) successView.hidden = true;
  if (container) container.hidden = false;

  renderCart();
  if (backdrop) backdrop.hidden = false;
}

function closeCartDrawer() {
  const backdrop = document.getElementById("cart-drawer-backdrop");
  if (backdrop) backdrop.hidden = true;
}

function closeAllOverlays() {
  ["mobile-drawer", "product-modal-backdrop", "account-modal-backdrop", "wishlist-modal-backdrop"].forEach((id) => {
    const overlay = document.getElementById(id);
    if (overlay) overlay.hidden = true;
  });
  document.getElementById("mobile-menu-btn")?.setAttribute("aria-expanded", "false");
  closeCartDrawer();
}

// ---------- Filter Helpers ----------
function setCategory(category) {
  state.category = category;
  renderCategories();
  renderProducts();
}

function setCollection(collection) {
  state.collection = collection;
  document.querySelectorAll(".tab-btn[data-collection]").forEach((btn) => {
    const active = btn.dataset.collection === collection;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  renderProducts();
}

function resetFilters() {
  state.category = "همه محصولات";
  state.collection = "all";
  state.search = "";
  state.sort = "featured";

  const headerSearch = document.getElementById("header-search-input");
  const mobileSearch = document.getElementById("mobile-search-input");
  const clearBtn = document.getElementById("header-search-clear");
  const sortSelect = document.getElementById("sort-select");

  if (headerSearch) headerSearch.value = "";
  if (mobileSearch) mobileSearch.value = "";
  if (clearBtn) clearBtn.hidden = true;
  if (sortSelect) sortSelect.value = "featured";

  renderCategories();
  setCollection("all");
}

// ---------- Event Delegation & Initialization ----------
function initEvents() {
  // Promo bar dismiss
  document.getElementById("close-promo-btn")?.addEventListener("click", () => {
    document.getElementById("promo-banner").hidden = true;
  });

  // Search inputs (desktop + mobile synced)
  const headerSearch = document.getElementById("header-search-input");
  const mobileSearch = document.getElementById("mobile-search-input");
  const clearBtn = document.getElementById("header-search-clear");

  function handleSearchInput(val) {
    state.search = val;
    if (headerSearch && headerSearch.value !== val) headerSearch.value = val;
    if (mobileSearch && mobileSearch.value !== val) mobileSearch.value = val;
    if (clearBtn) clearBtn.hidden = val.trim() === "";
    renderProducts();
  }

  headerSearch?.addEventListener("input", (e) => handleSearchInput(e.target.value));
  mobileSearch?.addEventListener("input", (e) => handleSearchInput(e.target.value));
  clearBtn?.addEventListener("click", () => handleSearchInput(""));

  document.getElementById("mobile-search-toggle")?.addEventListener("click", (e) => {
    const bar = document.getElementById("mobile-search-bar");
    const isHidden = bar.hidden;
    bar.hidden = !isHidden;
    e.currentTarget.setAttribute("aria-expanded", String(isHidden));
    if (isHidden) mobileSearch?.focus();
  });

  // Sort select
  document.getElementById("sort-select")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Reset buttons
  document.getElementById("reset-filters-btn")?.addEventListener("click", resetFilters);
  document.getElementById("empty-reset-btn")?.addEventListener("click", resetFilters);

  // Mobile Menu Drawer
  document.getElementById("mobile-menu-btn")?.addEventListener("click", (e) => {
    document.getElementById("mobile-drawer").hidden = false;
    e.currentTarget.setAttribute("aria-expanded", "true");
  });

  document.getElementById("mobile-drawer-close")?.addEventListener("click", () => {
    document.getElementById("mobile-drawer").hidden = true;
    document.getElementById("mobile-menu-btn")?.setAttribute("aria-expanded", "false");
  });

  // Cart Drawer buttons
  document.getElementById("cart-open-btn")?.addEventListener("click", openCartDrawer);
  document.getElementById("mobile-cart-open-btn")?.addEventListener("click", openCartDrawer);
  document.getElementById("cart-close-btn")?.addEventListener("click", closeCartDrawer);

  document.getElementById("proceed-checkout-btn")?.addEventListener("click", () => {
    document.getElementById("cart-items-container").hidden = true;
    document.getElementById("cart-footer").hidden = true;
    const form = document.getElementById("checkout-form");
    form.hidden = false;
    if (state.user) {
      const nameInput = document.getElementById("customer-name");
      const phoneInput = document.getElementById("customer-phone");
      if (nameInput && !nameInput.value) nameInput.value = state.user.name;
      if (phoneInput && !phoneInput.value) phoneInput.value = state.user.phone;
    }
  });

  document.getElementById("back-to-cart-btn")?.addEventListener("click", () => {
    document.getElementById("checkout-form").hidden = true;
    document.getElementById("cart-items-container").hidden = false;
    document.getElementById("cart-footer").hidden = false;
  });

  document.getElementById("coupon-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("coupon-input");
    const feedback = document.getElementById("coupon-feedback");
    if (!input || !feedback) return;

    const code = input.value.trim().toUpperCase();
    if (COUPONS[code]) {
      state.couponCode = code;
      feedback.textContent = `کد تخفیف ${code} با موفقیت اعمال شد.`;
      feedback.className = "coupon-feedback is-valid";
      feedback.hidden = false;
      renderCart();
      showToast("کد تخفیف روی سبد خرید اعمال شد.");
    } else {
      state.couponCode = null;
      feedback.textContent = "کد تخفیف معتبر نیست. کدهای فعال: PERSIAN10 و VIP20";
      feedback.className = "coupon-feedback is-error";
      feedback.hidden = false;
      renderCart();
    }
  });

  document.getElementById("checkout-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const activeCoupon = state.couponCode && COUPONS[state.couponCode] ? COUPONS[state.couponCode] : null;
    const couponDiscount = activeCoupon ? Math.round((subtotal * activeCoupon.percent) / 100) : 0;
    const discountedSubtotal = Math.max(0, subtotal - couponDiscount);
    const shipping = discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const orderId = `PM-${toPersianDigits(Math.floor(140500 + Math.random() * 89999))}`;

    state.orders.unshift({
      id: orderId,
      total: discountedSubtotal + shipping,
      itemsCount: state.cart.reduce((s, i) => s + i.qty, 0),
      date: "امروز",
    });
    saveJSON(STORAGE_KEYS.ORDERS, state.orders);

    state.cart = [];
    state.couponCode = null;
    saveJSON(STORAGE_KEYS.CART, state.cart);

    const feedback = document.getElementById("coupon-feedback");
    const couponInput = document.getElementById("coupon-input");
    if (feedback) feedback.hidden = true;
    if (couponInput) couponInput.value = "";

    document.getElementById("checkout-form").hidden = true;
    document.getElementById("order-success-number").textContent = `شماره پیگیری سفارش: ${orderId}`;
    document.getElementById("order-success-view").hidden = false;
    renderCart();
  });

  document.getElementById("order-done-btn")?.addEventListener("click", () => {
    closeCartDrawer();
  });

  // Account & Wishlist triggers
  document.getElementById("account-btn")?.addEventListener("click", () => openAccountModal("login"));
  document.getElementById("account-modal-close")?.addEventListener("click", () => {
    document.getElementById("account-modal-backdrop").hidden = true;
  });
  document.getElementById("wishlist-btn")?.addEventListener("click", openWishlistModal);
  document.getElementById("wishlist-modal-close")?.addEventListener("click", () => {
    document.getElementById("wishlist-modal-backdrop").hidden = true;
  });
  document.getElementById("modal-close-btn")?.addEventListener("click", () => {
    document.getElementById("product-modal-backdrop").hidden = true;
  });

  // Backdrop click closing
  ["mobile-drawer", "cart-drawer-backdrop", "product-modal-backdrop", "account-modal-backdrop", "wishlist-modal-backdrop"].forEach(
    (id) => {
      document.getElementById(id)?.addEventListener("click", (e) => {
        if (e.target.id === id) {
          closeAllOverlays();
        }
      });
    }
  );

  // Escape key closes overlays
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllOverlays();
  });

  // FAQ Accordion
  document.getElementById("faq-list")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-trigger");
    if (!btn) return;
    const item = btn.closest(".faq-item");
    const panel = item.querySelector(".faq-panel");
    const plus = btn.querySelector(".faq-plus");
    const expanded = btn.getAttribute("aria-expanded") === "true";

    btn.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
    if (plus) plus.textContent = expanded ? "+" : "−";
  });

  // Global Delegated Click Handler
  document.addEventListener("click", (e) => {
    const target = e.target;

    // Category tabs
    const catBtn = target.closest("[data-category]");
    if (catBtn) {
      setCategory(catBtn.dataset.category);
      return;
    }

    // Category jump (promo cards, footer, mobile drawer)
    const catJump = target.closest("[data-category-jump]");
    if (catJump) {
      setCategory(catJump.dataset.categoryJump);
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    }

    // Collection tabs
    const colBtn = target.closest("[data-collection]");
    if (colBtn) {
      setCollection(colBtn.dataset.collection);
      return;
    }

    // Collection jump (nav, hero, promo, footer)
    const colJump = target.closest("[data-collection-jump]");
    if (colJump) {
      state.category = "همه محصولات";
      renderCategories();
      setCollection(colJump.dataset.collectionJump);
      document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
    }

    // Close mobile drawer if link clicked
    if (target.closest("[data-mobile-close]")) {
      document.getElementById("mobile-drawer").hidden = true;
      document.getElementById("mobile-menu-btn")?.setAttribute("aria-expanded", "false");
    }

    // Card Color Swatch Selection
    const colorBtn = target.closest("[data-select-color]");
    if (colorBtn) {
      const pid = Number(colorBtn.dataset.selectColor);
      const cIdx = Number(colorBtn.dataset.colorIndex);
      state.selectedVariants[pid].colorIndex = cIdx;
      renderProducts();
      return;
    }

    // Card Size Selection
    const sizeBtn = target.closest("[data-select-size]");
    if (sizeBtn) {
      const pid = Number(sizeBtn.dataset.selectSize);
      const sIdx = Number(sizeBtn.dataset.sizeIndex);
      state.selectedVariants[pid].sizeIndex = sIdx;
      renderProducts();
      return;
    }

    // Card Add to Cart
    const addBtn = target.closest("[data-add-cart]");
    if (addBtn) {
      const pid = Number(addBtn.dataset.addCart);
      const sel = state.selectedVariants[pid] || { colorIndex: 0, sizeIndex: 0 };
      addToCart(pid, sel.colorIndex, sel.sizeIndex, 1);
      return;
    }

    // Open Product Detail Modal
    const detailBtn = target.closest("[data-open-detail]");
    if (detailBtn) {
      document.getElementById("wishlist-modal-backdrop").hidden = true;
      openProductModal(Number(detailBtn.dataset.openDetail));
      return;
    }

    // Toggle Favorite on Card
    const favBtn = target.closest("[data-toggle-fav]");
    if (favBtn) {
      toggleWishlist(Number(favBtn.dataset.toggleFav));
      return;
    }

    // Wishlist Modal Remove
    const wishRemove = target.closest("[data-wish-remove]");
    if (wishRemove) {
      toggleWishlist(Number(wishRemove.dataset.wishRemove));
      openWishlistModal();
      return;
    }

    // Cart Steppers & Remove
    const minusBtn = target.closest("[data-qty-minus]");
    if (minusBtn) {
      updateCartQty(minusBtn.dataset.qtyMinus, -1);
      return;
    }
    const plusBtn = target.closest("[data-qty-plus]");
    if (plusBtn) {
      updateCartQty(plusBtn.dataset.qtyPlus, 1);
      return;
    }
    const removeBtn = target.closest("[data-remove-cart]");
    if (removeBtn) {
      removeFromCart(removeBtn.dataset.removeCart);
      return;
    }

    // Product Detail Modal Controls
    const modalColor = target.closest("[data-modal-color]");
    if (modalColor) {
      modalState.colorIndex = Number(modalColor.dataset.modalColor);
      renderProductModalContent();
      return;
    }
    const modalSize = target.closest("[data-modal-size]");
    if (modalSize) {
      modalState.sizeIndex = Number(modalSize.dataset.modalSize);
      renderProductModalContent();
      return;
    }
    if (target.id === "modal-qty-minus") {
      modalState.qty = Math.max(1, modalState.qty - 1);
      renderProductModalContent();
      return;
    }
    if (target.id === "modal-qty-plus") {
      modalState.qty += 1;
      renderProductModalContent();
      return;
    }
    if (target.id === "modal-add-to-cart") {
      addToCart(modalState.productId, modalState.colorIndex, modalState.sizeIndex, modalState.qty);
      document.getElementById("product-modal-backdrop").hidden = true;
      openCartDrawer();
      return;
    }
    if (target.id === "modal-toggle-fav") {
      toggleWishlist(modalState.productId);
      renderProductModalContent();
      return;
    }
    if (target.id === "toggle-size-guide") {
      const panel = document.getElementById("size-guide-panel");
      if (panel) {
        const nextHidden = !panel.hidden;
        panel.hidden = nextHidden;
        target.setAttribute("aria-expanded", String(!nextHidden));
      }
      return;
    }

    // Auth Modal Tabs & Logout
    const authTab = target.closest("[data-auth-tab]");
    if (authTab) {
      openAccountModal(authTab.dataset.authTab);
      return;
    }
    if (target.id === "logout-btn") {
      state.user = null;
      saveJSON(STORAGE_KEYS.USER, null);
      updateAccountButtonLabel();
      openAccountModal("login");
      showToast("از حساب کاربری خارج شدید.");
      return;
    }
  });

  // Auth Form Submit (delegated)
  document.addEventListener("submit", (e) => {
    if (e.target.id === "auth-form") {
      e.preventDefault();
      const nameEl = document.getElementById("auth-name");
      const phoneEl = document.getElementById("auth-phone");
      const name = nameEl ? nameEl.value.trim() : "مشتری گرامی";
      const phone = phoneEl ? phoneEl.value.trim() : "";
      state.user = { name: name || "مشتری گرامی", phone };
      saveJSON(STORAGE_KEYS.USER, state.user);
      updateAccountButtonLabel();
      openAccountModal();
      showToast(`خوش آمدید، ${state.user.name}!`);
    }
  });
}

// ---------- Boot ----------
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts();
  renderCart();
  updateWishlistBadge();
  updateAccountButtonLabel();
  initEvents();

  const headerEl = document.getElementById("site-header");
  if (headerEl) {
    const onScroll = () => {
      headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
});
