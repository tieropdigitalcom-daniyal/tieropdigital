/** Starting prices in US dollars. Every project still gets a free call and a written quote first. */
export type PricePlan = { id: string; name: string; from?: string; summary: string; points: string[]; need: string; cta: string; accent: string; featured?: boolean };

export const pricePlans: PricePlan[] = [
  {
    id: "website", name: "Website", from: "$100", accent: "#00e5d0", featured: true,
    summary: "A clean, professional website for your business that works on every phone and laptop.",
    points: ["Mobile friendly design", "Final price depends on pages and features", "Written plan and quote before work starts"],
    need: "A new website", cta: "Start my website",
  },
  {
    id: "game", name: "Game development package", from: "$1,500", accent: "#3ddc84",
    summary: "A playable game or 3D world, built the way we built UMT Life, our campus simulator.",
    points: ["PC or browser game", "Final price depends on size and features", "Written plan and quote before work starts"],
    need: "Game or 3D world", cta: "Plan my game",
  },
  {
    id: "custom", name: "Everything else", accent: "#8fb8ff",
    summary: "Web apps, online stores, AI, branding, video and more. Tell us your budget and we will suggest what fits it.",
    points: ["You set the budget", "We reply within 24 hours", "Free call first, no obligation"],
    need: "Something else", cta: "Share my budget",
  },
];

/** Services priced to the client's budget. */
export const budgetServices = ["Custom web apps", "Shopify and online stores", "AI and automation", "AI chatbots", "WordPress websites", "Graphic design and branding", "Video editing and AI video", "SEO and growth", "Upwork profile optimization"];

/** Budget choices offered in the "Share your idea" form. */
export const budgetOptions = ["Under $100", "$100 to $500", "$500 to $1,500", "$1,500 to $5,000", "Over $5,000", "Not sure yet"];
