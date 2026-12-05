/**
 * Tierop Digital portfolio.
 *
 * status:
 *  - "live"     → a real, launched client website.
 *  - "playable" → our own product that people can play today.
 *  - "concept"  → an in-house concept build (design + prototype) that shows
 *                 how we approach a brief. These are clearly labelled on the site.
 *
 * Lifestyle photography is served from Unsplash (free licence, hotlinking allowed).
 * Swap any `photo-…` id below to change an image.
 */

export type PortfolioCategory = "Shopify" | "Websites" | "Web apps" | "AI" | "Games" | "Brand & video";
export type PortfolioStatus = "live" | "playable" | "concept";
export type PortfolioImage = { src: string; alt: string };
export type PortfolioProject = {
  slug: string;
  name: string;
  tagline: string;
  category: PortfolioCategory;
  industry: string;
  location: string;
  year: string;
  status: PortfolioStatus;
  accent: string;
  cover: PortfolioImage;
  gallery: PortfolioImage[];
  /** Device mockup of a real launched website, stored in /public/assets. */
  mockup?: string;
  summary: string;
  challenge: string;
  approach: string;
  highlights: string[];
  services: string[];
  stack: string[];
  url?: string;
  urlLabel?: string;
};

/** Public VIVERSE link for UMT Life. Replace with the direct world link when it changes. */
export const UMT_SIMULATOR_URL = "https://worlds.viverse.com/search?keyword=UMT%20Life%20Campus%20Simulator";

const photo = (id: string, alt: string): PortfolioImage => ({ src: `https://images.unsplash.com/${id}`, alt });

/** Sized, compressed Unsplash URL. Local assets pass through unchanged. */
export function imageUrl(src: string, width = 1200) {
  return src.startsWith("https://images.unsplash.com/") ? `${src}?auto=format&fit=crop&w=${width}&q=78` : src;
}
export function imageSrcSet(src: string, widths = [640, 1000, 1600]) {
  return src.startsWith("https://images.unsplash.com/") ? widths.map(width => `${imageUrl(src, width)} ${width}w`).join(", ") : undefined;
}

export const portfolioCategories = ["All work", "Shopify", "Websites", "Web apps", "AI", "Games", "Brand & video"] as const;
export type PortfolioFilter = typeof portfolioCategories[number];

export const statusLabel: Record<PortfolioStatus, string> = { live: "Live website", playable: "Playable now", concept: "Concept build" };

export const portfolio: PortfolioProject[] = [
  {
    slug: "umt-life-campus-simulator", name: "UMT Life — Campus Simulator", tagline: "An entire university campus, rebuilt as a game you can walk through.",
    category: "Games", industry: "Education & gaming", location: "Lahore, Pakistan", year: "2026", status: "playable", accent: "#00e5d0",
    cover: photo("photo-1542751371-adc38448a05e", "A player in a gaming chair exploring a 3D world on a large screen"),
    gallery: [
      photo("photo-1522202176988-66273c2fd55f", "University students laughing together around a table"),
      photo("photo-1600861194942-f883de0dfe96", "Hands holding a game controller"),
    ],
    summary: "UMT Life is our own 3D campus simulator of the University of Management & Technology in Lahore. Built in Godot and published on HTC VIVERSE, it lets students, applicants and alumni explore the campus straight from a browser.",
    challenge: "A campus tour usually means a brochure and a handful of photos. We wanted prospective students to feel the place: the walk from the Main Academic Block to UMT Greens, the library walkway, the buildings people actually meet in.",
    approach: "We modelled the campus as an explorable open world, tuned the controls for keyboard and gamepad, and shipped two builds: a Windows edition with online play and a lightweight web edition published to VIVERSE, so it opens in a browser with no install.",
    highlights: ["Explorable 3D recreation of the UMT campus", "Browser edition published on HTC VIVERSE", "Windows build with online multiplayer", "Built in public as a daily video series"],
    services: ["Game design", "3D environment", "Gameplay programming", "Web publishing"], stack: ["Godot", "GDScript", "VIVERSE", "Blender"],
    url: UMT_SIMULATOR_URL, urlLabel: "Play on VIVERSE",
  },
  {
    slug: "r-racer", name: "R Racer Ltd", tagline: "A performance-car brand with a showroom-grade web presence.",
    category: "Websites", industry: "Automotive", location: "Vehicle sales & rental", year: "Live", status: "live", accent: "#ed453a",
    cover: photo("photo-1764013290175-2b76e9a00b2e", "A collection of luxury cars under showroom lights"),
    gallery: [photo("photo-1708019931177-a611ff821f10", "A black sports car parked in front of a garage")], mockup: "/assets/r-racer-1448.webp",
    summary: "A website introducing R Racer Ltd and its vehicle buying and rental experiences, with an interface that feels as considered as the cars.",
    challenge: "Buyers and renters arrive with different intentions. Both needed a fast route to the right vehicles and a confident first impression of the brand.",
    approach: "Clear paths for buying and renting, generous photography, and a dark, high-contrast interface that keeps attention on the vehicles and the inquiry.",
    highlights: ["Separate journeys for buying and rental", "Photography-led vehicle presentation", "Responsive across phone, tablet and desktop"],
    services: ["Web design", "Website development"], stack: [],
    url: "https://rracerltd.com", urlLabel: "Visit live website",
  },
  {
    slug: "pearl-lemon-properties", name: "Pearl Lemon Properties", tagline: "Property investment, presented with clarity and calm.",
    category: "Websites", industry: "Property", location: "Property investment", year: "Live", status: "live", accent: "#f2cf13",
    cover: photo("photo-1758523671285-9ff3f4e0ff38", "A couple happily moving into their new home"),
    gallery: [photo("photo-1505843513577-22bb7d21e455", "A modern home lit up at dusk")], mockup: "/assets/pearl-lemon-1448.webp",
    summary: "A property sourcing website presenting investment services and a direct inquiry experience for buyers and investors.",
    challenge: "Investment services can feel abstract. Visitors needed to understand the offer quickly and trust the team enough to start a conversation.",
    approach: "Service-first page structure, plain-English explanations and a short inquiry path that is always one tap away.",
    highlights: ["Investor-focused service structure", "Short, always-visible inquiry path", "Trust-building content hierarchy"],
    services: ["Web design", "Website development", "Content structure"], stack: [],
    url: "https://pearllemonproperties.com/", urlLabel: "Visit live website",
  },
  {
    slug: "solds", name: "Solds", tagline: "Selling a home in Scotland, made refreshingly simple.",
    category: "Websites", industry: "Property", location: "Scotland, UK", year: "Live", status: "live", accent: "#f33b3c",
    cover: photo("photo-1758523670991-ee93bc48d81d", "A couple carrying moving boxes into a new home"),
    gallery: [photo("photo-1613490493576-7fde63acd811", "A bright contemporary house exterior")], mockup: "/assets/solds-1448.webp",
    summary: "A property website presenting a house-selling service in Scotland, with clear paths for homeowners to request an offer.",
    challenge: "Homeowners in a hurry need reassurance and a fast way to act — without wading through jargon.",
    approach: "A focused offer page, step-by-step explanation of the process and prominent calls to request an offer on every screen.",
    highlights: ["Offer request on every key screen", "Step-by-step selling process", "Mobile-first layout"],
    services: ["Web design", "Website development"], stack: [],
    url: "https://solds.co.uk/", urlLabel: "Visit live website",
  },
  {
    slug: "rahat-medical", name: "Rahat Abdul Ghaffar Medical Complex", tagline: "A hospital website that puts patients first.",
    category: "Websites", industry: "Healthcare", location: "Medical complex", year: "Live", status: "live", accent: "#ff8b23",
    cover: photo("photo-1631217868264-e5b90bb7e133", "A smiling doctor speaking with a patient in a clinic"),
    gallery: [photo("photo-1576091160550-2173dba999ef", "A clinician working on a laptop beside a stethoscope")], mockup: "/assets/rahat-medical-1448.webp",
    summary: "A hospital website introducing the medical complex, its departments and appointment information.",
    challenge: "Patients and families need to find a department, a doctor or a phone number quickly — often under stress.",
    approach: "Department-led navigation, prominent contact details and a calm visual system designed for readability.",
    highlights: ["Department-led navigation", "Appointment and contact details up front", "Readable, calm visual system"],
    services: ["Web design", "Website development"], stack: [],
    url: "https://rahatabdulghaffarmc.com/", urlLabel: "Visit live website",
  },
  {
    slug: "maison-velour", name: "Maison Velour", tagline: "A ready-to-wear label with a storefront as editorial as its lookbook.",
    category: "Shopify", industry: "Luxury fashion", location: "Paris, France", year: "2026", status: "concept", accent: "#d8b48a",
    cover: photo("photo-1613909671501-f9678ffc1d33", "A model in a white dress and sunglasses"),
    gallery: [photo("photo-1617690032954-692168050cac", "A model in a green and red dress wearing a red knit cap"), photo("photo-1609658041630-b36ca9263f74", "A model in a yellow long-sleeve top and denim")],
    summary: "A Shopify flagship for a Parisian ready-to-wear label: shoppable lookbooks, a size guide that actually helps, and a checkout built for international orders.",
    challenge: "Premium fashion lives or dies on imagery, yet most themes push product grids first. The brief: feel like a magazine, sell like a store.",
    approach: "Full-bleed editorial chapters with shoppable hotspots, a fit-finder in the product page, and multi-currency checkout with duties shown up front.",
    highlights: ["Shoppable lookbook chapters", "Fit-finder on every product page", "Multi-currency, duties-inclusive checkout", "Custom Liquid sections the team can rearrange"],
    services: ["Shopify development", "Art direction", "UI & UX design"], stack: ["Shopify", "Liquid", "Shopify Markets", "Klaviyo"],
  },
  {
    slug: "lune-and-lather", name: "Lune & Lather", tagline: "Clean skincare, sold with clean design.",
    category: "Shopify", industry: "Beauty & skincare", location: "Copenhagen, Denmark", year: "2026", status: "concept", accent: "#f0c4b8",
    cover: photo("photo-1531746020798-e6953c6e8e04", "A woman with glowing skin in front of a soft pink wall"),
    gallery: [photo("photo-1620916297397-a4a5402a3c6c", "A hand holding a dark glass serum bottle"), photo("photo-1608068811588-3a67006b7489", "A swatch of white cosmetic cream")],
    summary: "A Scandinavian skincare brand's Shopify store with a routine builder, ingredient glossary and subscribe-and-save on every essential.",
    challenge: "Shoppers wanted to know what goes on their skin and in which order. The old store listed products; it never explained them.",
    approach: "A three-question routine builder, ingredient pages linked from every product and replenishment subscriptions in a single tap.",
    highlights: ["Three-step routine builder", "Ingredient glossary linked to products", "Subscribe & save on essentials", "Bundles with automatic discounts"],
    services: ["Shopify development", "UX writing", "Conversion design"], stack: ["Shopify", "Liquid", "Recharge", "Judge.me"],
  },
  {
    slug: "aurelle-fine-jewellery", name: "Aurelle Fine Jewellery", tagline: "Heirloom-quality pieces, presented with quiet confidence.",
    category: "Shopify", industry: "Fine jewellery", location: "London, UK", year: "2025", status: "concept", accent: "#e3c27a",
    cover: photo("photo-1611652022419-a9419f74343d", "A woman in an off-shoulder top wearing a silver necklace"),
    gallery: [photo("photo-1617038220319-276d3cfab638", "Gold twisted hoop earrings on white stones"), photo("photo-1599458349289-18f0ee82e6ed", "A hand wearing gold rings")],
    summary: "A fine-jewellery storefront with 360° product views, ring-size consultation booking and engraving options built into the product page.",
    challenge: "High-ticket jewellery needs trust before checkout: close-up detail, sizing certainty and a human to ask.",
    approach: "Macro galleries, an engraving preview, and a one-click booking flow for a virtual sizing consultation.",
    highlights: ["Macro product galleries with zoom", "Live engraving preview", "Virtual consultation booking", "Gift wrapping and messages at checkout"],
    services: ["Shopify development", "Product photography direction", "UI design"], stack: ["Shopify", "Liquid", "Calendly", "Shopify Payments"],
  },
  {
    slug: "northbound-outdoor", name: "Northbound Outdoor Co.", tagline: "Technical outerwear for people who chase weather.",
    category: "Shopify", industry: "Outdoor apparel", location: "Denver, USA", year: "2025", status: "concept", accent: "#ff8a3d",
    cover: photo("photo-1602471615287-d733c59b79c4", "A hiker in a blue jacket and yellow cap on a mountain"),
    gallery: [photo("photo-1543274747-e969ff86c466", "A hiker facing a snow-covered mountain"), photo("photo-1567955465163-c355df3b74bf", "A man in an orange and blue rain jacket")],
    summary: "An adventure-apparel store where every jacket is filtered by the conditions you will face: rain, wind, cold or all three.",
    challenge: "Technical specs confuse casual buyers and bore experts. The store had to serve both without dumbing anything down.",
    approach: "A conditions-based filter, comparison tables for the enthusiasts and field-tested stories from real trips on every product.",
    highlights: ["Shop by conditions, not categories", "Side-by-side spec comparison", "Field-story content on product pages", "Repair and warranty portal"],
    services: ["Shopify development", "Information architecture", "Content design"], stack: ["Shopify", "Search & Discovery", "Liquid", "GA4"],
  },
  {
    slug: "ember-and-oak-coffee", name: "Ember & Oak Roasters", tagline: "Specialty coffee, delivered on your schedule.",
    category: "Websites", industry: "Food & beverage", location: "Melbourne, Australia", year: "2026", status: "concept", accent: "#c98a52",
    cover: photo("photo-1507914372368-b2b085b925a1", "A smiling barista holding a portafilter in a coffee shop"),
    gallery: [photo("photo-1532713107108-dfb5d8d2fc42", "A barista pouring latte art"), photo("photo-1553292218-4892c2e7e1ae", "Portafilters filled with fresh coffee")],
    summary: "A Webflow site and subscription experience for an independent roastery: origin stories, brew guides and flexible delivery plans.",
    challenge: "The roastery's best customers were regulars in the café. The website needed to bring that warmth to people who had never visited.",
    approach: "Origin-led storytelling, a brew guide for each bean and a subscription flow that lets customers skip, swap or pause in seconds.",
    highlights: ["Webflow CMS for origins and brew guides", "Flexible subscription management", "Café locator with opening hours", "Wholesale inquiry portal"],
    services: ["Webflow development", "Brand storytelling", "UI design"], stack: ["Webflow", "Webflow CMS", "Stripe", "Memberstack"],
  },
  {
    slug: "ironclad-athletic-club", name: "Ironclad Athletic Club", tagline: "A members' app that feels like your coach is in your pocket.",
    category: "Web apps", industry: "Fitness", location: "Austin, USA", year: "2026", status: "concept", accent: "#7cf0a8",
    cover: photo("photo-1517836357463-d25dfeac3438", "An athlete preparing to lift a barbell"),
    gallery: [photo("photo-1599058917212-d750089bc07e", "A man training with battle ropes outdoors"), photo("photo-1548690312-e3b507d8c110", "A woman training with a heavy rope")],
    summary: "A membership platform for a premium gym group: class booking, personal programmes, progress tracking and payments in one place.",
    challenge: "Members were juggling three apps and a spreadsheet. Coaches had no single view of who was training and how.",
    approach: "One web app for members and coaches with live class capacity, programme builders, check-ins and recurring billing.",
    highlights: ["Live class booking with waitlists", "Coach programme builder", "Progress tracking dashboards", "Recurring memberships and payments"],
    services: ["Web application development", "Product design", "Payments integration"], stack: ["Next.js", "Supabase", "Stripe", "Tailwind CSS"],
  },
  {
    slug: "harlow-interiors", name: "Harlow Interiors", tagline: "An interior studio portfolio as considered as its rooms.",
    category: "Websites", industry: "Interior design", location: "Toronto, Canada", year: "2025", status: "concept", accent: "#b8a48c",
    cover: photo("photo-1600210491892-03d54c0aaf87", "A white chair beside a fireplace in a calm living room"),
    gallery: [photo("photo-1564078516393-cf04bd966897", "A grey chaise beside a tall window"), photo("photo-1581784878214-8d5596b98a01", "Spherical pendant lights before a dark wood wall")],
    summary: "A Webflow portfolio for a residential interior studio: room-by-room case studies, a material library and a discovery-call booking flow.",
    challenge: "The studio's work was beautiful but buried in Instagram. Qualified leads needed a reason — and a route — to book.",
    approach: "Immersive project pages, a filterable material library and a short qualifying form before the discovery call.",
    highlights: ["Room-by-room case studies", "Filterable material library", "Qualified discovery-call booking", "CMS the studio updates itself"],
    services: ["Webflow development", "Art direction", "Lead qualification"], stack: ["Webflow", "Webflow CMS", "Calendly", "Zapier"],
  },
  {
    slug: "brightline-dental", name: "Brightline Dental Studio", tagline: "Online booking that makes the dentist feel less daunting.",
    category: "Websites", industry: "Healthcare", location: "Manchester, UK", year: "2026", status: "concept", accent: "#7fd4ff",
    cover: photo("photo-1629909613654-28e377c37b09", "A bright, modern dental treatment room"),
    gallery: [photo("photo-1606811971618-4486d14f3f99", "A dental check-up in progress"), photo("photo-1588776814546-1ffcf47267a5", "A dentist reviewing x-ray scans")],
    summary: "A private dental clinic website with transparent treatment pricing, finance options and real-time appointment booking.",
    challenge: "Nervous patients delay booking. The site had to answer questions about cost and comfort before they even reached the phone.",
    approach: "Treatment pages with clear prices, a gentle tone of voice, finance calculators and online booking synced to the clinic's diary.",
    highlights: ["Real-time online booking", "Transparent treatment pricing", "Finance calculator", "Accessible, calm design"],
    services: ["Web design", "Website development", "Booking integration"], stack: ["Next.js", "Headless CMS", "Booking API", "Schema markup"],
  },
  {
    slug: "meridian-wealth", name: "Meridian Wealth", tagline: "A client portal that turns portfolios into plain answers.",
    category: "Web apps", industry: "Financial services", location: "New York, USA", year: "2025", status: "concept", accent: "#8fb8ff",
    cover: photo("photo-1542744173-8e7e53415bb0", "An advisor presenting to colleagues around a table with laptops"),
    gallery: [photo("photo-1454165804606-c3d57bc86b40", "A person reviewing documents beside a laptop"), photo("photo-1486406146926-c627a92ad1ab", "Glass high-rise buildings from below")],
    summary: "A secure client portal for an advisory firm: portfolio dashboards, document vault, meeting scheduling and advisor messaging.",
    challenge: "Clients emailed for statements and waited days for simple answers. Advisors lost hours to admin.",
    approach: "Role-based dashboards with readable charts, an encrypted document vault and self-serve scheduling with the client's advisor.",
    highlights: ["Readable portfolio dashboards", "Encrypted document vault", "Advisor messaging and scheduling", "Role-based access control"],
    services: ["Web application development", "Dashboard design", "Security review"], stack: ["React", "Node.js", "PostgreSQL", "Recharts"],
  },
  {
    slug: "osteria-nove", name: "Osteria Nove", tagline: "Modern Italian dining, with a table one tap away.",
    category: "Websites", industry: "Hospitality", location: "Chicago, USA", year: "2026", status: "concept", accent: "#e0705a",
    cover: photo("photo-1564844536308-50b114a1d946", "A chef finishing a plate with fresh herbs"),
    gallery: [photo("photo-1663530761401-15eefb544889", "A chef pouring sauce over a plated steak"), photo("photo-1621494268492-d01b98eba7e4", "Guests dining at a dark table")],
    summary: "A restaurant website with seasonal menus, private-dining inquiries, gift cards and live reservations.",
    challenge: "Most bookings came through third-party apps that took a fee and kept the guest data.",
    approach: "Direct reservations on the restaurant's own site, a menu the chef updates in minutes, and a private-dining flow for events.",
    highlights: ["Direct reservations", "Chef-editable seasonal menus", "Private dining inquiries", "Digital gift cards"],
    services: ["Web design", "Website development", "Reservations integration"], stack: ["Webflow", "OpenTable", "Stripe", "Google Business"],
  },
  {
    slug: "coastline-estates", name: "Coastline Estates", tagline: "Luxury property search with the feel of a private viewing.",
    category: "Web apps", industry: "Luxury real estate", location: "Miami, USA", year: "2026", status: "concept", accent: "#5fd3c4",
    cover: photo("photo-1512917774080-9991f1c4c750", "A white modern villa beside a swimming pool"),
    gallery: [photo("photo-1613977257363-707ba9348227", "A white villa with pool and outdoor lounge"), photo("photo-1600596542815-ffad4c1539a9", "A contemporary home under a clear sky")],
    summary: "A property platform for a luxury brokerage: map search, saved collections, virtual tours and private-viewing requests.",
    challenge: "High-net-worth buyers expect discretion and speed; generic portals offered neither.",
    approach: "Map-first search, cinematic listing pages with 3D tours, and a concierge request flow routed to the right agent.",
    highlights: ["Map-first property search", "3D virtual tours", "Saved collections and alerts", "Private viewing requests"],
    services: ["Web application development", "UI & UX design", "CRM integration"], stack: ["Next.js", "Mapbox", "Supabase", "HubSpot"],
  },
  {
    slug: "the-arden-concierge", name: "The Arden — AI Concierge", tagline: "A boutique hotel's concierge, available every hour of the night.",
    category: "AI", industry: "Hospitality", location: "Edinburgh, UK", year: "2026", status: "concept", accent: "#e8c58f",
    cover: photo("photo-1621293954908-907159247fc8", "A modern hotel lobby with designer furniture and wood walls"),
    gallery: [photo("photo-1590381105924-c72589b9ef3f", "A wood-panelled hotel room with lamps"), photo("photo-1558959357-685f9c7ace7b", "A guest tapping a tablet")],
    summary: "An AI concierge for a boutique hotel that answers guest questions, books the spa and restaurant, and hands off to staff when it should.",
    challenge: "Front-desk teams answered the same questions hundreds of times a week — often at 2am.",
    approach: "A retrieval-grounded assistant trained on the hotel's own information, connected to bookings and escalating to staff with full context.",
    highlights: ["Answers grounded in hotel knowledge", "Spa and restaurant bookings in chat", "Smart handoff to the front desk", "Multilingual guest support"],
    services: ["AI chatbot development", "LLM & RAG", "Workflow automation"], stack: ["OpenAI", "RAG pipeline", "WhatsApp API", "n8n"],
  },
  {
    slug: "pulsegrid-analytics", name: "PulseGrid", tagline: "AI reporting that writes the Monday meeting for you.",
    category: "AI", industry: "B2B SaaS", location: "Berlin, Germany", year: "2025", status: "concept", accent: "#b392ff",
    cover: photo("photo-1572021335469-31706a17aaef", "Four colleagues smiling around a laptop"),
    gallery: [photo("photo-1517245386807-bb43f82c33c4", "A person gesturing during a meeting with a laptop"), photo("photo-1553877522-43269d4ea984", "A man working on a laptop")],
    summary: "An analytics workspace that connects sales, marketing and finance data, then drafts a plain-English weekly summary for the team.",
    challenge: "Teams spent half a day every week assembling numbers from six tools before anyone could discuss them.",
    approach: "Automated data connectors, a single dashboard and an AI summary that highlights what changed and why it matters.",
    highlights: ["Connectors for CRM, ads and finance tools", "Unified KPI dashboard", "AI-written weekly summaries", "Slack and email delivery"],
    services: ["AI automation", "Web application development", "Data integration"], stack: ["Next.js", "Python", "OpenAI", "PostgreSQL"],
  },
  {
    slug: "scholarly-learning", name: "Scholarly", tagline: "An online academy where courses feel like a conversation.",
    category: "Web apps", industry: "Education", location: "Boston, USA", year: "2026", status: "concept", accent: "#ffd166",
    cover: photo("photo-1758270705290-62b6294dd044", "Students gathered around a laptop"),
    gallery: [photo("photo-1491975474562-1f4e30bc9468", "A student working on a laptop at a wooden table"), photo("photo-1515378960530-7c0da6231fb1", "A person studying in front of a laptop")],
    summary: "A learning platform with video courses, cohort discussions, quizzes, certificates and an AI study assistant.",
    challenge: "Self-paced courses had low completion. Learners felt alone after the first week.",
    approach: "Cohort-based schedules, discussion threads on every lesson, progress nudges and an AI tutor grounded in course material.",
    highlights: ["Video courses with chapters", "Cohort discussions and live sessions", "Quizzes and certificates", "AI study assistant"],
    services: ["Web application development", "LMS design", "AI integration"], stack: ["MERN stack", "Mux video", "Stripe", "OpenAI"],
  },
  {
    slug: "velo-watch-campaign", name: "Velo — Launch Film", tagline: "A launch campaign shot for the scroll, cut for the big screen.",
    category: "Brand & video", industry: "Consumer tech", location: "Stockholm, Sweden", year: "2026", status: "concept", accent: "#ff5c8a",
    cover: photo("photo-1434493789847-2f02dc6ca35d", "A runner wearing a smartwatch with a white sport band"),
    gallery: [photo("photo-1508685096489-7aacd43bd3b1", "A person wearing a smartwatch"), photo("photo-1485846234645-a62644f84728", "A clapperboard on set")],
    summary: "A brand identity refresh and launch campaign for a smartwatch: hero film, vertical cut-downs, AI-generated scenes and a social toolkit.",
    challenge: "The product launch needed a dozen formats in a week, all feeling like one story.",
    approach: "One hero film edited into reels, shorts and stories, AI-assisted b-roll for impossible locations, and a reusable brand kit.",
    highlights: ["60-second hero film", "Reels, shorts and story cut-downs", "AI-generated scene extensions", "Brand kit and social templates"],
    services: ["Video editing", "AI video", "Brand identity", "Social content"], stack: ["Premiere Pro", "After Effects", "AI video tools", "Figma"],
  },
];

export const featuredProject = portfolio[0];

export function getProject(slug: string) { return portfolio.find(project => project.slug === slug); }
