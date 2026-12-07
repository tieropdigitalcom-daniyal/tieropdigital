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
  benefits: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  urdu: { title: string; text: string };
  keywords: string[];
};

export type OrderPhone = { display: string; intl: string };
export const ORDER_PHONES: OrderPhone[] = [
  { display: "0371 7065208", intl: "+923717065208" },
  { display: "0308 6591208", intl: "+923086591208" },
];
export const ORDER_PHONE = ORDER_PHONES.map(phone => phone.display).join(" / ");
export const ORDER_WHATSAPP_URL = "https://wa.me/923086591208";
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
      { src: `${dir}/no-fly-poster.webp`, alt: "NO-FLY spray surrounded by mango, guava, citrus and cucumber", width: 1000, height: 1243 },
      { src: `${dir}/result-trap-1.webp`, alt: "Bottle trap coated with NO-FLY covered in trapped fruit flies", width: 1000, height: 1333 },
    ],
    results: [
      { src: `${dir}/result-trap-1.webp`, alt: "A NO-FLY bottle trap from a citrus orchard covered with hundreds of fruit flies", width: 1000, height: 1333 },
      { src: `${dir}/result-trap-2.webp`, alt: "A NO-FLY bottle trap hanging in an orange tree full of trapped fruit flies", width: 1000, height: 1333 },
    ],
    ads: [
      { src: `${dir}/no-fly-ad-offer.webp`, alt: "NO-FLY offer: Rs 6,000 instead of Rs 8,000, one bottle for one acre", width: 1080, height: 1350 },
      { src: `${dir}/no-fly-ad-results.webp`, alt: "NO-FLY real results: thousands of flies caught on one trap", width: 1080, height: 1350 },
    ],
    ogImage: `${dir}/no-fly-og-v2.jpg`,
    keyPoints: ["1 bottle = 1 acre", "Traps fruit fly and melon fly", "Zero spray on your fruit", "Mango, guava, citrus, melons, vegetables"],
    benefits: [
      { title: "Zero spray on fruit", text: "The glue goes on the trap, never on the crop. Clean, residue free harvest." },
      { title: "1 bottle, 1 acre", text: "One can protects a full acre. Cheaper than spraying again and again." },
      { title: "Made for fruit fly", text: "Targets fruit fly and melon fly, the pests that ruin mango, guava, citrus and gourds." },
      { title: "Proof you can see", text: "Every fly stays stuck on the trap. You count the pests that never reached your fruit." },
    ],
    steps: [
      { title: "Take a bottle", text: "Any clean plastic bottle works as a trap." },
      { title: "Spray NO-FLY", text: "Coat the outside of the bottle evenly." },
      { title: "Hang it", text: "Hang traps in the trees or across the field. Flies land and stay stuck." },
    ],
    faqs: [
      { question: "What is the price of NO-FLY?", answer: "Rs 6,000 per bottle on offer. Regular price Rs 8,000." },
      { question: "How much area does one bottle cover?", answer: "One full acre." },
      { question: "Is anything sprayed on the fruit?", answer: "No. NO-FLY goes only on the trap." },
      { question: "When can I see results?", answer: "Flies start sticking right away. Judge the full result after the first 2 weeks." },
    ],
    urdu: {
      title: "فروٹ فلائی کا جدید اور منفرد حل",
      text: "پیسٹی کراپ سائنس کا نو فلائی (NO-FLY) پھل کی مکھی اور میلن فلائی کو پکڑنے والا گلو اسپرے ہے۔ اسے پلاسٹک کی بوتل پر اسپرے کریں اور باغ یا کھیت میں لٹکا دیں۔ مکھیاں اس پر چپک جاتی ہیں اور آپ کے پھل پر ایک قطرہ بھی اسپرے نہیں ہوتا۔ ایک بوتل پورے ایکڑ کے لیے کافی ہے۔ قیمت 8,000 روپے، آفر میں صرف 6,000 روپے۔ آرڈر کے لیے کال کریں: 0371-7065208 یا 0308-6591208۔ دستیاب: قائم گارڈن، جھنگ روڈ، بالمقابل ڈگری کالج، ٹوبہ ٹیک سنگھ۔",
    },
    keywords: ["fruit fly trap Pakistan", "fruit fly spray Pakistan", "NO-FLY spray", "Pestee NO-FLY", "Pestee Crop Science", "melon fly control", "fruit fly sticky glue", "mango fruit fly control", "guava fruit fly", "citrus fruit fly", "Toba Tek Singh pesticide shop", "phal ki makhi ka ilaj", "fruit fly ka ilaj"],
  },
];

export function getProduct(slug: string) { return products.find(product => product.slug === slug); }
export const formatPKR = (value: number) => `Rs ${value.toLocaleString("en-PK")}`;
export const orderMessage = (product: Product) => `Assalam o Alaikum, I want to order ${product.shortName} (${formatPKR(product.price)}). My name: \nMy address: \nQuantity: 1`;
