/** Physical products sold by Tierop Digital under the Pestee brand. Prices are in Pakistani rupees. */
export type ProductImage = { src: string; alt: string; width: number; height: number };
export type Product = {
  slug: string;
  name: string;
  shortName: string;
  brand: string;
  origin: string;
  tagline: string;
  description: string;
  price: number;
  regularPrice: number;
  sku: string;
  images: ProductImage[];
  results: ProductImage[];
  ads: ProductImage[];
  ogImage: string;
  keyPoints: string[];
  details: Record<"ur" | "en", ProductDetails>;
  faqGroups: { title: string; titleUr: string; items: FaqItem[] }[];
  reviews: { name: string; place: string; crop: string; text: string }[];
  keywords: string[];
};
export type ProductDetails = { label: string; title: string; intro: string; pointsTitle: string; points: string[]; stepsTitle: string; steps: string[]; storeTitle: string; store: string };
export type FaqItem = { q: string; qUr: string; a: string; aUr: string };

export type OrderPhone = { display: string; intl: string };
export const ORDER_PHONES: OrderPhone[] = [
  { display: "0371 7065208", intl: "+923717065208" },
  { display: "0308 6591208", intl: "+923086591208" },
];
export const ORDER_PHONE = ORDER_PHONES.map(phone => phone.display).join(" / ");
/** WhatsApp orders go to the Tierop Digital number; calls go to the shop numbers above. */
export const ORDER_WHATSAPP_URL = "https://wa.me/923127204408";
export const BRAND = { name: "Pestee Crop Science", logo: "/assets/products/no-fly/pestee-logo.webp", logoWidth: 634, logoHeight: 312 };
export const STORE = { name: "Qaim Garden", address: "Jhang Road, opposite Degree College", city: "Toba Tek Singh", region: "Punjab", country: "Pakistan" };
export const DELIVERY = "within one week";

/** Order terms, shown in English and Urdu at the end of every product page. */
export const TERMS: { en: string; ur: string }[] = [
  { en: "Full payment in advance. The order is dispatched only after payment.", ur: "مکمل ادائیگی ایڈوانس ہو گی۔ ادائیگی کے بعد ہی آرڈر روانہ ہو گا۔" },
  { en: "No exchange and no return.", ur: "مال نہ تبدیل ہو گا اور نہ واپس ہو گا۔" },
  { en: "No refund. A refund is given only if the product shows no results.", ur: "کوئی ریفنڈ نہیں۔ ریفنڈ صرف اس صورت میں ہو گا جب پراڈکٹ کا رزلٹ نہ آئے۔" },
  { en: "Results can be checked only after the first 2 weeks of use.", ur: "رزلٹ استعمال کے پہلے 2 ہفتے بعد ہی چیک کیا جا سکتا ہے۔" },
  { en: "A refund claim must be made within one month of the order date.", ur: "ریفنڈ کا دعویٰ آرڈر کی تاریخ سے ایک مہینے کے اندر کرنا ہو گا۔" },
  { en: "A false or misleading claim will be rejected, no refund will be given and legal action may be taken.", ur: "جھوٹا یا غلط دعویٰ ثابت ہونے پر ریفنڈ نہیں ملے گا اور قانونی کارروائی کی جا سکتی ہے۔" },
];

const dir = "/assets/products/no-fly";

export const products: Product[] = [
  {
    slug: "no-fly",
    name: "NO-FLY Fruit Fly Sticky Glue Spray",
    shortName: "NO-FLY",
    brand: BRAND.name,
    origin: "Imported",
    tagline: "Stops fruit fly without spraying a single drop on your fruit.",
    description: "NO-FLY by Pestee Crop Science is a sticky glue spray for fruit fly and melon fly. Spray it on a bottle trap, hang it in the orchard or field and the flies stick to it. Nothing touches your fruit. One bottle covers a full acre.",
    price: 6000,
    regularPrice: 8000,
    sku: "PESTEE-NOFLY",
    images: [
      { src: `${dir}/no-fly-hd-v2.webp`, alt: "NO-FLY fruit fly sticky glue spray by Pestee Crop Science", width: 1600, height: 2000 },
      { src: `${dir}/no-fly-poster.webp`, alt: "NO-FLY spray with mango, guava, citrus and cucumber", width: 1000, height: 1243 },
    ],
    results: [
      { src: `${dir}/result-hd-1.webp`, alt: "NO-FLY bottle trap from a citrus orchard covered with fruit flies", width: 1500, height: 2000 },
      { src: `${dir}/result-hd-2.webp`, alt: "NO-FLY bottle trap hanging in an orange tree full of trapped fruit flies", width: 1500, height: 2000 },
      { src: `${dir}/result-hd-3.webp`, alt: "Close-up of fruit flies stuck on a NO-FLY trap", width: 1500, height: 2000 },
    ],
    ads: [],
    ogImage: `${dir}/no-fly-og-v2.jpg`,
    keyPoints: ["1 bottle = 1 acre", "Traps fruit fly and melon fly", "Zero spray on your fruit"],
    details: {
      ur: {
        label: "اردو",
        title: "نو فلائی کیا ہے؟",
        intro: "پیسٹی کراپ سائنس کا نو فلائی (NO-FLY) ایک چپکنے والا گلو اسپرے ہے جو پھل کی مکھی (فروٹ فلائی) اور میلن فلائی کو پکڑتا ہے۔ یہ اسپرے پھل پر نہیں بلکہ بوتل پر کیا جاتا ہے، اس لیے آپ کا پھل بالکل صاف رہتا ہے۔",
        pointsTitle: "فائدے",
        points: [
          "ایک بوتل پورے ایک ایکڑ کے لیے کافی ہے۔",
          "پھل اور سبزی پر ایک قطرہ بھی اسپرے نہیں ہوتا۔",
          "آم، امرود، کینو، مالٹا، خربوزہ، کھیرا، کریلا اور ہر وہ فصل جسے فروٹ فلائی نقصان دیتی ہے۔",
          "پکڑی گئی مکھیاں بوتل پر صاف نظر آتی ہیں، رزلٹ آپ خود دیکھ سکتے ہیں۔",
        ],
        stepsTitle: "استعمال کا طریقہ",
        steps: [
          "پلاسٹک کی ایک صاف خالی بوتل لیں۔",
          "بوتل کے باہر نو فلائی اچھی طرح اسپرے کریں۔",
          "بوتل کو درخت یا کھیت میں لٹکا دیں۔ مکھیاں آ کر اس پر چپک جائیں گی۔",
        ],
        storeTitle: "کہاں سے ملے گا؟",
        store: "قائم گارڈن، جھنگ روڈ، بالمقابل ڈگری کالج، ٹوبہ ٹیک سنگھ۔ ہوم ڈیلیوری ایک ہفتے کے اندر۔",
      },
      en: {
        label: "English",
        title: "What is NO-FLY?",
        intro: "NO-FLY by Pestee Crop Science is a sticky glue spray that traps fruit fly and melon fly. You spray it on a bottle, not on your crop, so your fruit stays completely clean.",
        pointsTitle: "Benefits",
        points: [
          "One bottle covers one full acre.",
          "Not a single drop is sprayed on your fruit or vegetables.",
          "For mango, guava, kinnow, malta, melon, cucumber, bitter gourd and every crop hit by fruit fly.",
          "Trapped flies stay visible on the bottle, so you see the result yourself.",
        ],
        stepsTitle: "How to use",
        steps: [
          "Take a clean, empty plastic bottle.",
          "Spray NO-FLY evenly on the outside of the bottle.",
          "Hang the bottle in the tree or field. Flies land on it and stay stuck.",
        ],
        storeTitle: "Where to buy",
        store: "Qaim Garden, Jhang Road, opposite Degree College, Toba Tek Singh. Home delivery within one week.",
      },
    },
    faqGroups: [
      { title: "Price and order", titleUr: "قیمت اور آرڈر", items: [
        { q: "What is the price?", qUr: "قیمت کیا ہے؟", a: "Rs 6,000 per bottle on offer. Regular price Rs 8,000.", aUr: "آفر میں 6,000 روپے فی بوتل۔ اصل قیمت 8,000 روپے۔" },
        { q: "How do I order?", qUr: "آرڈر کیسے کریں؟", a: "Tap Order Now for WhatsApp, or call 0371 7065208 or 0308 6591208.", aUr: "آرڈر ناؤ دبا کر واٹس ایپ کریں یا 0371-7065208 اور 0308-6591208 پر کال کریں۔" },
        { q: "How long does delivery take?", qUr: "ڈیلیوری کتنے دن میں ہو گی؟", a: "Within one week. Payment is in advance.", aUr: "ایک ہفتے کے اندر۔ ادائیگی ایڈوانس ہو گی۔" },
      ] },
      { title: "Using NO-FLY", titleUr: "استعمال", items: [
        { q: "How much area does one bottle cover?", qUr: "ایک بوتل کتنے رقبے کے لیے ہے؟", a: "One full acre.", aUr: "پورا ایک ایکڑ۔" },
        { q: "Is anything sprayed on the fruit?", qUr: "کیا پھل پر اسپرے کرنا ہے؟", a: "No. NO-FLY goes only on the bottle trap.", aUr: "نہیں۔ نو فلائی صرف بوتل پر اسپرے ہوتا ہے۔" },
        { q: "Which crops is it for?", qUr: "کن فصلوں کے لیے ہے؟", a: "Any fruit or vegetable damaged by fruit fly or melon fly.", aUr: "ہر وہ پھل اور سبزی جسے فروٹ فلائی یا میلن فلائی نقصان دیتی ہے۔" },
      ] },
      { title: "Results and refund", titleUr: "رزلٹ اور ریفنڈ", items: [
        { q: "When will I see results?", qUr: "رزلٹ کب نظر آئے گا؟", a: "Flies start sticking right away. Judge the full result after the first 2 weeks.", aUr: "مکھیاں فوراً چپکنا شروع ہو جاتی ہیں۔ پورا رزلٹ پہلے 2 ہفتے بعد چیک کریں۔" },
        { q: "Can I get a refund?", qUr: "کیا ریفنڈ ملے گا؟", a: "Only if there are no results, claimed within one month of ordering. See the terms below.", aUr: "صرف اس صورت میں جب رزلٹ نہ آئے، اور آرڈر کے ایک مہینے کے اندر۔ نیچے شرائط دیکھیں۔" },
      ] },
    ],
    /** Add real customer reviews here (with their permission). The section stays hidden while this is empty. */
    reviews: [],
    keywords: ["fruit fly trap Pakistan", "fruit fly spray Pakistan", "NO-FLY spray", "Pestee NO-FLY", "Pestee Crop Science", "melon fly control", "fruit fly sticky glue", "mango fruit fly control", "guava fruit fly", "citrus fruit fly", "Toba Tek Singh pesticide shop", "phal ki makhi ka ilaj", "fruit fly ka ilaj"],
  },
];

export function getProduct(slug: string) { return products.find(product => product.slug === slug); }
export const formatPKR = (value: number) => `Rs ${value.toLocaleString("en-PK")}`;
export const orderMessage = (product: Product) => `Assalam o Alaikum, mujhe ${product.shortName} order karna hai (${formatPKR(product.price)}).\nNaam: \nPata: \nTadaad: 1`;
