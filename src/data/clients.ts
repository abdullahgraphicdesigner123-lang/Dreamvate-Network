export type Category = "Branding" | "Social Media" | "Ads" | "Web";

export interface Client {
  slug: string;
  name: string;
  category: Category;
  /** Short mono tag used in the showcase gallery */
  tag: string;
  /** Industry label used in testimonials */
  industry: string;
  /** Initials rendered on gradient avatars / placeholders */
  initials: string;
  /** Gradient stops for the industry-toned placeholder */
  palette: [string, string];
  /** Optional real work image */
  image?: string;
  /** Grid span in the bento portfolio: 'tall' | 'wide' | null */
  span?: "tall" | "wide";
}

/**
 * Real client assets follow the naming convention:
 *   public/images/clients/<slug>-01.jpg, <slug>-02.jpg, ...
 * Any client without an uploaded image automatically falls back to an
 * abstract industry-toned gradient placeholder (never a broken image).
 */
export const CLIENTS: Client[] = [
  {
    slug: "butt-biryani",
    name: "Butt Biryani",
    category: "Social Media",
    tag: "SOCIAL MEDIA",
    industry: "Restaurant & Food Brand",
    initials: "BB",
    palette: ["#1c3f9e", "#4c93f7"],
    image: "/images/clients/butt-biryani-01.jpg",
    span: "tall",
  },
  {
    slug: "ozevo",
    name: "OZEVO",
    category: "Branding",
    tag: "BRANDING",
    industry: "E-Commerce Brand",
    initials: "OZ",
    palette: ["#0d2a6b", "#7fa8e8"],
    image: "/images/clients/ozevo-01.jpg",
  },
  {
    slug: "khalsa-products",
    name: "Khalsa Products",
    category: "Branding",
    tag: "BRANDING",
    industry: "Home & Kitchen Goods",
    initials: "KP",
    palette: ["#132a63", "#a8c6f5"],
    image: "/images/clients/khalsa-products-01.jpg",
  },
  {
    slug: "realeaf",
    name: "Realeaf",
    category: "Social Media",
    tag: "SOCIAL POST",
    industry: "Wellness Brand",
    initials: "RL",
    palette: ["#0f3a8c", "#c9ddff"],
    image: "/images/clients/realeaf-01.jpg",
    span: "wide",
  },
  {
    slug: "nice-scents",
    name: "Nice Scents",
    category: "Branding",
    tag: "BRANDING",
    industry: "Fragrance Brand",
    initials: "NS",
    palette: ["#1b3d8f", "#6f9fe8"],
    image: "/images/clients/nice-scents-01.jpg",
  },
  {
    slug: "answer4u",
    name: "Answer4U",
    category: "Web",
    tag: "WEB DESIGN",
    industry: "Call Center & BPO",
    initials: "A4",
    palette: ["#0e2457", "#8db4f0"],
    image: "/images/clients/answer4u-01.jpg",
  },
  {
    slug: "musaddiq-munir",
    name: "Musaddiq Munir",
    category: "Social Media",
    tag: "SOCIAL POST",
    industry: "Personal Brand",
    initials: "MM",
    palette: ["#16285e", "#b7cdf3"],
    span: "wide",
  },
  {
    slug: "sonu-dengrouse",
    name: "Sonu Dengrouse",
    category: "Social Media",
    tag: "SOCIAL POST",
    industry: "Fashion & Apparel",
    initials: "SD",
    palette: ["#0b2a72", "#5b93e6"],
  },
  {
    slug: "reader-group",
    name: "Reader Group",
    category: "Ads",
    tag: "AD CAMPAIGN",
    industry: "Education & Publishing",
    initials: "RG",
    palette: ["#142f6f", "#84aee9"],
  },
  {
    slug: "wasa",
    name: "WASA",
    category: "Branding",
    tag: "BRANDING",
    industry: "Public Services",
    initials: "WA",
    palette: ["#0c214f", "#9dc0ef"],
    span: "wide",
  },
  {
    slug: "lead-and-grow",
    name: "Lead & Grow",
    category: "Web",
    tag: "WEB DESIGN",
    industry: "Consulting Firm",
    initials: "LG",
    palette: ["#1a3678", "#6d9de4"],
  },
  {
    slug: "advertify",
    name: "Advertify",
    category: "Ads",
    tag: "AD CAMPAIGN",
    industry: "Marketing Platform",
    initials: "AV",
    palette: ["#10357e", "#7fa8e8"],
    image: "/images/clients/advertify-01.jpg",
  },
  {
    slug: "d-genz-healthcare",
    name: "D. Genz Healthcare",
    category: "Web",
    tag: "WEB DESIGN",
    industry: "Healthcare & Clinic",
    initials: "DG",
    palette: ["#0d2a6b", "#a3c4f2"],
    image: "/images/clients/d-genz-healthcare-01.jpg",
    span: "wide",
  },
];

export const CATEGORY_FILTERS: Array<"All" | Category> = [
  "All",
  "Branding",
  "Social Media",
  "Ads",
  "Web",
];

/* ------------------------------------------------------------------ */
/*  TESTIMONIAL QUOTES ARE SAMPLE COPY — replace with real client      */
/*  feedback before launch.                                            */
/* ------------------------------------------------------------------ */
export const TESTIMONIALS: Array<{
  client: Client;
  quote: string;
  row: 1 | 2 | 3;
}> = [
  { client: CLIENTS[0], quote: "Dreamvate turned our pages into orders. Engagement tripled in the first two months.", row: 1 },
  { client: CLIENTS[1], quote: "A brand identity that finally looks as premium as the product itself.", row: 1 },
  { client: CLIENTS[2], quote: "Packaging and creatives that stand out on the shelf — and on the feed.", row: 1 },
  { client: CLIENTS[3], quote: "Consistent content that actually sounds like us, and keeps bringing in new customers.", row: 1 },
  { client: CLIENTS[4], quote: "Our launches sell out faster with their creative direction.", row: 1 },
  { client: CLIENTS[5], quote: "A clean, fast website that makes booking calls effortless.", row: 2 },
  { client: CLIENTS[6], quote: "My page finally looks like the quality of work I actually do.", row: 2 },
  { client: CLIENTS[7], quote: "Every post feels intentional. Followers quietly became buyers.", row: 2 },
  { client: CLIENTS[8], quote: "Our ad campaigns finally deliver measurable enrollment growth.", row: 2 },
  { client: CLIENTS[9], quote: "Professional communication design for the public — clear and credible.", row: 3 },
  { client: CLIENTS[10], quote: "Their web work turns visitors into consultation requests.", row: 3 },
  { client: CLIENTS[11], quote: "Sharp, on-time ad creatives that keep our funnel full.", row: 3 },
  { client: CLIENTS[12], quote: "Patients book online now. Our clinic finally has a digital presence that builds trust.", row: 3 },
];

export const SERVICES = [
  {
    num: "01",
    title: "Digital Marketing",
    desc: "Performance-driven campaigns across Meta and Google engineered for real conversion, not just reach.",
  },
  {
    num: "02",
    title: "Graphic Designing",
    desc: "Logos, social creatives, and visual assets crafted to make every brand touchpoint feel intentional.",
  },
  {
    num: "03",
    title: "Shopify Design & Development",
    desc: "Conversion-ready Shopify stores built for speed, clarity, and seamless checkout.",
  },
  {
    num: "04",
    title: "Website Designing & Development",
    desc: "Fast, modern websites and interfaces that turn visitors into clients.",
  },
  {
    num: "05",
    title: "Video Editing",
    desc: "Reels, promos, and motion content edited to stop the scroll and hold attention.",
  },
  {
    num: "06",
    title: "Social Media Management",
    desc: "Content calendars, community growth, and platform strategy that compounds over time.",
  },
];

export const PROCESS = [
  {
    num: "01",
    title: "Discover",
    desc: "We dig into your goals, audience, and competitors — so every decision that follows is grounded in strategy, not guesswork.",
    learn: "Start with a discovery call",
  },
  {
    num: "02",
    title: "Design",
    desc: "Brand systems, creatives, and interfaces crafted to convert — every pixel aligned with where you want the business to go.",
    learn: "See our design process",
  },
  {
    num: "03",
    title: "Deliver",
    desc: "Fast turnaround on every asset, campaign, and launch. Clear timelines, clean handoffs, zero chaos.",
    learn: "Explore our work",
  },
  {
    num: "04",
    title: "Grow",
    desc: "We track, optimize, and compound results month over month — so growth becomes your new normal.",
    learn: "Talk about growth",
  },
];

/* Pricing figures below are PLACEHOLDERS — Abdullah sets actual rates before launch. */
export const PRICING = [
  {
    name: "Starter",
    for: "for local businesses & solo clinics getting started",
    price: "$299",
    period: "/mo",
    note: "Starting at",
    popular: false,
    features: [
      "Social media management (12 posts/mo)",
      "Basic ad management",
      "Monthly performance report",
      "Email support",
    ],
  },
  {
    name: "Growth",
    for: "for e-commerce brands & scaling clinics",
    price: "$699",
    period: "/mo",
    note: "Starting at",
    popular: true,
    features: [
      "Everything in Starter",
      "Meta & Google Ads management",
      "Content creation & video editing",
      "Bi-weekly strategy calls",
      "Priority WhatsApp support",
    ],
  },
  {
    name: "Premium",
    for: "for established businesses ready to scale fully",
    price: "Custom",
    period: "Quote",
    note: "",
    popular: false,
    features: [
      "Everything in Growth",
      "Full website / Shopify development",
      "Dedicated creative team",
      "Monthly strategy sessions",
      "Brand identity system",
    ],
  },
];

export const FAQS = [
  {
    q: "How long does it take to see results?",
    a: "Most clients see initial engagement and traffic movement within 2–4 weeks; meaningful lead growth typically builds over 60–90 days as campaigns and content compound.",
  },
  {
    q: "Do you work with businesses outside Pakistan?",
    a: "Yes — Dreamvate works with clients internationally across time zones, with async updates and scheduled calls.",
  },
  {
    q: "What's included when we start a project?",
    a: "A discovery call, a tailored scope based on your goals (branding, ads, content, web, or a mix), and a clear delivery timeline before any work begins.",
  },
  {
    q: "Do you require long-term contracts?",
    a: "No — plans are typically monthly, with the option to scale up or down as your needs change.",
  },
  {
    q: "Can you handle both our ads and our content creation?",
    a: "Yes — that's the core of Dreamvate's model: one team handling strategy, creative, and execution together, so nothing gets lost between vendors.",
  },
  {
    q: "How do we get started?",
    a: "Reach out via WhatsApp or email, and we'll schedule a short discovery call to understand your goals before proposing a plan.",
  },
];

export const CONTACT = {
  email: "dreamvatenetwork@gmail.com",
  whatsappNumber: "923200334403",
  whatsappDisplay: "+92 320 0334403",
  whatsappLink: "https://wa.me/923200334403?text=" + encodeURIComponent("Hi Dreamvate! I'd like to discuss a project."),
  mailtoLink: "mailto:dreamvatenetwork@gmail.com",
};
