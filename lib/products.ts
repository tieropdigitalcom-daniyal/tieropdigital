/** Physical products sold by Tierop Digital. Prices are in Pakistani rupees. */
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

export const ORDER_PHONE = "0312 7204408";
export const ORDER_PHONE_INTL = "+923127204408";
export const STORE = { name: "Qaim Garden Pesticide Shop", address: "Opposite Degree College", city: "Toba Tek Singh", region: "Punjab", country: "Pakistan" };
export const DELIVERY = "within one week";

const dir = "/assets/products/no-fly";

export const products: Product[] = [
  {
    slug: "no-fly",
    name: "NO-FLY Fruit Fly Sticky Glue Spray",
    shortName: "NO-FLY",
    brand: "Meta Crop Sciences",
    origin: "Imported from Taiwan",
    tagline: "Say no to fruit flies — without spraying a single drop on your fruit.",
    description: "NO-FLY is an imported sticky glue spray from Taiwan that traps fruit flies and melon flies before they reach your crop. Spray it on a trap such as a plastic bottle, hang it in your orchard or field, and the flies stick to it — your fruit and vegetables stay clean. Pakistan's first product of its kind, and one bottle is enough for a full acre.",
    price: 7000,
    regularPrice: 8000,
    sku: "META-NOFLY",
    images: [
      { src: `${dir}/no-fly-product.webp`, alt: "NO-FLY fruit fly sticky glue spray can by Meta Crop Sciences", width: 1000, height: 1490 },
      { src: `${dir}/no-fly-poster.webp`, alt: "NO-FLY spray surrounded by mango, guava, citrus and cucumber", width: 1000, height: 1243 },
      { src: `${dir}/result-trap-1.webp`, alt: "Bottle trap coated with NO-FLY covered in trapped fruit flies", width: 1000, height: 1333 },
      { src: `${dir}/no-fly-stock.webp`, alt: "New stock of NO-FLY cans unboxed and ready to ship", width: 1000, height: 1243 },
    ],
    results: [
      { src: `${dir}/result-trap-1.webp`, alt: "A NO-FLY bottle trap from a citrus orchard covered with hundreds of fruit flies", width: 1000, height: 1333 },
      { src: `${dir}/result-trap-2.webp`, alt: "A NO-FLY bottle trap hanging in an orange tree full of trapped fruit flies", width: 1000, height: 1333 },
    ],
    ads: [
      { src: `${dir}/no-fly-ad-offer.webp`, alt: "NO-FLY offer: Rs 7,000 instead of Rs 8,000, one bottle for one acre", width: 1080, height: 1350 },
      { src: `${dir}/no-fly-ad-results.webp`, alt: "NO-FLY real results: thousands of flies caught on one trap", width: 1080, height: 1350 },
      { src: `${dir}/no-fly-ad-shop.webp`, alt: "NO-FLY in stock in Toba Tek Singh with Easypaisa payment QR", width: 1080, height: 1350 },
    ],
    ogImage: `${dir}/no-fly-og.jpg`,
    keyPoints: ["One bottle covers a full acre", "Traps fruit fly & melon fly", "No pesticide sprayed on your fruit", "For mango, guava, citrus, melons & vegetables", "Imported from Taiwan"],
    benefits: [
      { title: "No spray on your crop", text: "The glue goes on the trap, not on the fruit. Your harvest stays clean, residue-free and market-ready." },
      { title: "One bottle, one acre", text: "A single can is enough to protect a full acre of orchard or vegetables — far cheaper than repeated sprays." },
      { title: "Fruit fly & melon fly", text: "Made for the two pests that ruin mango, guava, citrus, bitter gourd, cucumber and melon in Pakistan." },
      { title: "Results you can see", text: "Every trapped fly stays stuck on the bottle, so you can see exactly how many pests never reached your fruit." },
    ],
    steps: [
      { title: "Prepare a trap", text: "Take a clean plastic bottle or similar trap. Read the label before use." },
      { title: "Spray NO-FLY", text: "Coat the outside of the trap evenly with the sticky glue spray." },
      { title: "Hang in the field", text: "Hang the traps in your trees or across the field. Fruit flies land and stay stuck." },
    ],
    faqs: [
      { question: "What is the price of NO-FLY in Pakistan?", answer: "The regular price is Rs 8,000. The current offer price is Rs 7,000 per bottle." },
      { question: "How much area does one bottle cover?", answer: "One bottle of NO-FLY is enough for a full acre." },
      { question: "Do I need to spray anything on my fruit?", answer: "No. NO-FLY is sprayed on a trap, such as a plastic bottle, which you hang in the orchard. Nothing is sprayed on your fruit or vegetables." },
      { question: "Which crops is it for?", answer: "All kinds of fruits and vegetables that are damaged by fruit fly and melon fly — for example mango, guava, citrus, melon, cucumber and gourds." },
      { question: "How do I order?", answer: "Call or WhatsApp 0312 7204408, or pay with the Easypaisa QR code on this page and send your payment screenshot with your name and address to 0312 7204408 on WhatsApp. Your order is delivered within one week." },
      { question: "Where can I buy it in person?", answer: "NO-FLY is available at Qaim Garden Pesticide Shop, opposite Degree College, Toba Tek Singh." },
    ],
    urdu: {
      title: "فروٹ فلائی سے نجات — بغیر اسپرے کے",
      text: "نو فلائی (NO-FLY) تائیوان سے درآمد شدہ چپکنے والا گلو اسپرے ہے جو پھل کی مکھی (فروٹ فلائی) اور میلن فلائی کو پکڑ لیتا ہے۔ اسے پلاسٹک کی بوتل پر اسپرے کر کے باغ یا کھیت میں لٹکا دیں — مکھیاں اس پر چپک جاتی ہیں اور آپ کے پھل اور سبزیاں محفوظ رہتی ہیں۔ ایک بوتل پورے ایکڑ کے لیے کافی ہے۔ قیمت 8,000 روپے، آفر میں صرف 7,000 روپے۔ آرڈر کے لیے کال یا واٹس ایپ کریں: 03127204408۔ دستیاب: قائم گارڈن پیسٹی سائیڈ شاپ، بالمقابل ڈگری کالج، ٹوبہ ٹیک سنگھ۔",
    },
    keywords: ["fruit fly trap Pakistan", "fruit fly spray Pakistan", "NO-FLY spray", "Meta Crop Sciences NO-FLY", "melon fly control", "fruit fly sticky glue", "mango fruit fly control", "guava fruit fly", "citrus fruit fly", "Toba Tek Singh pesticide shop", "phal ki makhi ka ilaj", "fruit fly ka ilaj"],
  },
];

export function getProduct(slug: string) { return products.find(product => product.slug === slug); }
export const formatPKR = (value: number) => `Rs ${value.toLocaleString("en-PK")}`;
export const orderMessage = (product: Product) => `Assalam o Alaikum, I want to order ${product.shortName} (${formatPKR(product.price)}). My name: \nMy address: \nQuantity: 1`;
