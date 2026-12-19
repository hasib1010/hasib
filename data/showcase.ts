import { caseStudies } from "@/data/case-studies";
import type { CaseStudy } from "@/types";

// Presentation details for the portfolio: a stage colour drawn from each
// product's own brand, and the short pitch used on the homepage.
// `live` and `fullPage` are only set for sites confirmed to be live; the
// full-page capture powers the hover-to-scroll preview.
const presentation: Record<
  string,
  { stage: string; pitch?: string; live?: string; fullPage?: string }
> = {
  "lso-bar-exam-platform": {
    stage: "#6d1a22",
    pitch:
      "Exam prep platform for Ontario bar candidates: OTP sign-in, paid practice sets, timed attempts, Stripe checkout and a full admin workspace.",
  },
  "super-media-bros-auction": {
    stage: "#7b2cbf",
    live: "https://supermediabros.co.uk",
    fullPage: "/work/full/smb.webp",
    pitch:
      "An auction site for toys, games, movies and collectibles, with a shop alongside the auctions.",
  },
  "fliday-esim": {
    stage: "#e8692e",
    live: "https://fliday.com",
    fullPage: "/work/full/fliday.webp",
    pitch:
      "A travel eSIM store. Pick a destination, choose a data plan, and check out for a digital SIM.",
  },
  "myperfecthire-recruiting-platform": {
    stage: "#4b0a6b",
    live: "https://www.myperfecthire.com",
    fullPage: "/work/full/perfect.webp",
    pitch:
      "Marketing site and lead funnel for a flat-fee executive search firm, including an ROI calculator and content hub.",
  },
  "inter-cafe-social-platform": {
    stage: "#1c2456",
    pitch:
      "Community platform with real-time chat, groups, a built-in marketplace and paid subscriptions, on Next.js and Django Channels.",
  },
  "44pro-custom-ecommerce": {
    stage: "#1f8a5b",
    pitch:
      "Custom baseball glove store with a product builder, stock catalogue and team ordering for a brand serving 500,000+ players.",
  },
  // i24pay.com and onewzx.com currently answer 503, so they are not linked.
  // The full-page captures stay so the case studies can still show the work.
  "i24pay-payment-automation": {
    stage: "#3d2fc9",
    fullPage: "/work/full/i24pay.webp",
  },
  "one-newz-express": {
    stage: "#0f4c6e",
    fullPage: "/work/full/onewzx.webp",
  },
  "marblestone-property-management": { stage: "#7d97bd" },
  "i-need-hypno": {
    stage: "#1f6f68",
    live: "https://ineedhypno.com",
    fullPage: "/work/full/hypno.webp",
    pitch:
      "A website for booking one-on-one online hypnotherapy, with a guided audio library, a journal and a free session.",
  },
  gulpy: {
    stage: "#f08a24",
    pitch:
      "An Android hole-and-swallow arcade game. Grow a hole across a city and an island, and race the round's leaderboard.",
  },
  clinicsrx: {
    stage: "#1d5c53",
    fullPage: "/work/full/clinicsrx.webp",
    pitch:
      "US telehealth brand identity and end-to-end product UI in Figma: marketing site, medical intake, patient portal and admin dashboard.",
  },
  "elevate-it": {
    stage: "#160b28",
    live: "https://www.elevateit.agency",
    fullPage: "/work/full/elevate.webp",
    pitch:
      "The site for Elevate IT, the software agency I own. It introduces websites, web apps and custom software, with a portfolio and a way to start a project.",
  },
  "pena-holland": {
    stage: "#16120e",
    live: "https://penaholland.nl",
    fullPage: "/work/full/pena.webp",
    pitch:
      "A repair studio in Nijmegen. Start a repair, book pickup or shipping, and buy refurbished devices and accessories.",
  },
  "kolega-informatyk": {
    stage: "#0c1b33",
    live: "https://kolegainformatyk.pl/pl",
    fullPage: "/work/full/kolega.webp",
    pitch:
      "A data-recovery lab in Gdańsk. Service pages, an order form, a client status panel and a PC builder, in three languages.",
  },
  "pulse-with-care": {
    stage: "#0f1c35",
    live: "https://pulsewithcare.com/",
    fullPage: "/work/full/pulse.webp",
    pitch:
      "A verified healthcare directory. Search practitioners on a map or list, filter by specialty, and join as a patient or a provider.",
  },
  "eco-agriculture-platform": { stage: "#3f7d3a" },
  "deephash-cloud-mining": { stage: "#1d2b4a" },
  "airnexus-b2b-landing-page": { stage: "#d4672b" },
  "clemson-printing-lab-scheduler": { stage: "#f56600" },
  "amazonia-roofing": { 
    stage: "#c8102e",
    live: "https://amazoniaroofing.com",
    pitch: "A WordPress website for a roofing contractor, built with Elementor to showcase services and drive customer inquiries."
  },
  "wp-custom-theme-concept": { stage: "#1f4b6e" },
  "wp-booking-plugin-concept": { stage: "#0b6e4f" },
  "wp-membership-plugin-concept": { stage: "#3d348b" },
  "wp-lms-plugin-concept": { stage: "#0f6e8c" },
  "wp-elementor-restaurant-concept": { stage: "#8c3a2f" },
  "wp-elementor-realestate-concept": { stage: "#1e3a34" },
  "wp-elementor-agency-concept": { stage: "#241c3a" },
  "wp-divi-business-concept": { stage: "#243044" },
  "wp-woocommerce-store-concept": { stage: "#5c3d7a" },
  "wp-headless-next-concept": { stage: "#111827" },
  "wp-speed-seo-concept": { stage: "#14532d" },
  "fitness-tracker-mobile-concept": { stage: "#0e7490" },
  "food-delivery-app-concept": { stage: "#c2410c" },
  "wallet-app-concept": { stage: "#1e1b4b" },
  "delivery-driver-app-concept": { stage: "#166534" },
  "chat-messenger-app-concept": { stage: "#1d4ed8" },
  "shop-app-concept": { stage: "#9a3412" },
  "booking-app-concept": { stage: "#0f766e" },
  "healthcare-app-concept": { stage: "#1e3a5f" },
  "python-fastapi-backend-concept": { stage: "#009688" },
  "django-ai-platform-concept": { stage: "#0c4b33" },
  "python-automation-suite-concept": { stage: "#306998" },
  "java-spring-boot-api-concept": { stage: "#6db33f" },
  "java-ecommerce-backend-concept": { stage: "#f89820" },
};

const featuredOrder = [
  "pulse-with-care",
  "clinicsrx",
  "pena-holland",
  "i-need-hypno",
  "fliday-esim",
  "super-media-bros-auction",
  "elevate-it",
  "gulpy",
];

export const stageFor = (id: string) => presentation[id]?.stage ?? "#2a3550";
export const liveFor = (id: string) => presentation[id]?.live;
export const fullPageFor = (id: string) => presentation[id]?.fullPage;
export const pitchFor = (study: CaseStudy) =>
  presentation[study.id]?.pitch ?? study.description;

export function featuredFrom(studies: CaseStudy[]) {
  return featuredOrder
    .map((id) => studies.find((study) => study.id === id))
    .filter((study): study is CaseStudy => Boolean(study));
}

export function moreFrom(studies: CaseStudy[]) {
  const picked = new Set([...featuredOrder, ...moreOrder]);
  return [
    ...moreOrder
      .map((id) => studies.find((study) => study.id === id))
      .filter((study): study is CaseStudy => Boolean(study)),
    ...studies.filter((study) => !picked.has(study.id)),
  ];
}

export const featuredWork = featuredFrom(caseStudies);

export function portfolioFrom(studies: CaseStudy[]) {
  return [...featuredFrom(studies), ...moreFrom(studies)];
}

// Strongest visuals first; everything else follows in data order.
// Device-repair and computer-service sites sit below the stronger live work.
const moreOrder = [
  "lso-bar-exam-platform",
  "myperfecthire-recruiting-platform",
  "44pro-custom-ecommerce",
  "i24pay-payment-automation",
  "one-newz-express",
  "marblestone-property-management",
  "eco-agriculture-platform",
  "deephash-cloud-mining",
  "airnexus-b2b-landing-page",
  "kolega-informatyk",
  "inter-cafe-social-platform",
];

const relatedIds: Record<string, string[]> = {
  "web-development": ["pulse-with-care", "elevate-it", "i-need-hypno"],
  "ui-ux-design": ["clinicsrx", "i-need-hypno", "hatildoo-landing-page"],
  "mobile-apps": [
    "fitness-tracker-mobile-concept",
    "delivery-driver-app-concept",
    "chat-messenger-app-concept",
  ],
  "game-development": ["gulpy"],
  "frontend-development": [
    "airnexus-b2b-landing-page",
    "corporate-agency-website",
    "dynamic-restaurant-website",
  ],
  "backend-development": [
    "inter-cafe-social-platform",
    "python-fastapi-backend-concept",
    "java-spring-boot-api-concept",
  ],
  "ecommerce": ["pena-holland", "fliday-esim", "super-media-bros-auction"],
  "website-maintenance": [
    "marblestone-property-management",
    "clemson-printing-lab-scheduler",
    "eco-agriculture-platform",
  ],
};

export function relatedWorkFor(serviceId: string, studies: CaseStudy[] = caseStudies) {
  const ids = relatedIds[serviceId] ?? [];
  return ids
    .map((id) => studies.find((study) => study.id === id))
    .filter((study): study is CaseStudy => Boolean(study));
}

export const moreWork = moreFrom(caseStudies);

// Product name for display: the part of the title before ": ", which reads
// better than generic client labels like "Personal Project".
export function nameFor(study: CaseStudy) {
  const [prefix, rest] = study.title.split(/:\s|\s-\s/);
  if (rest) return prefix.trim();
  const genericClient = /client|business|project|platform|agency|concept/i.test(study.client);
  return genericClient ? study.title : study.client;
}

// One set of filters for the homepage and the case-study index.
export const WORK_GROUPS = [
  "Web Apps",
  "CMS",
  "Mobile Apps",
  "E-commerce",
  "Backend/API",
  "Game Dev",
  "UI/UX",
] as const;

// Old portfolio links used ?group=WordPress before the category was renamed.
export function resolveWorkGroup(group?: string) {
  if (!group) return undefined;
  if (group === "WordPress") return "CMS";
  return group;
}

// Keep WordPress/Squarespace/Webflow implementation labels intact while showing CMS
// as the portfolio category, including any older stored "WordPress · …" values.
export function categoryLabel(category: string) {
  return category.replace(/^WordPress\b/, "CMS");
}

export function groupFor(study: CaseStudy): (typeof WORK_GROUPS)[number] {
  const text = `${study.category} ${study.title}`.toLowerCase();
  if (/wordpress|squarespace|webflow|elementor|divi|woocommerce|\bcms\b/.test(text)) return "CMS";
  if (/godot|unity|mobile game/.test(text)) return "Game Dev";
  if (/mobile app|flutter|react native/.test(text)) return "Mobile Apps";
  if (/e-?commerce|auction|marketplace|\bpos\b|retail/.test(text)) return "E-commerce";
  if (/python|django|fastapi|java|spring|nestjs|backend/.test(text)) return "Backend/API";
  if (/ui\/ux|ui-ux|figma/.test(text)) return "UI/UX";
  return "Web Apps";
}

export function workFrame(study: CaseStudy): "browser" | "phone" {
  if (study.layout === "phone" || study.layout === "game" || groupFor(study) === "Mobile Apps") {
    return "phone";
  }
  return "browser";
}
