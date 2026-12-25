import type { CaseStudy } from "@/types";

// Business-owner lines for cards and case studies.
// Only facts already in the case-study data. No invented revenue, traffic, or profit.
// `metric` stays undefined until a real client number is supplied.
export type BusinessStory = {
  outcome: string;
  impact: string;
  metric?: string;
};

export const businessStories: Record<string, BusinessStory> = {
  "pulse-with-care": {
    outcome: "Patients can find a checked local provider, and practitioners get a public profile they can trust.",
    impact:
      "Patients search by name, specialty and location, on a map or a list, instead of guessing who is nearby. Practitioners join only after the public site says they are license-checked and NPI-confirmed, so the directory is a place people can use to choose care.",
    // metric: undefined — add verified listings, searches, or practitioner sign-ups when PULSE shares them.
  },
  clinicsrx: {
    outcome: "A telehealth brand can take a patient from the marketing site through intake, the portal, and admin in one designed flow.",
    impact:
      "ClinicsRx has one Figma system for a US telehealth offer: a marketing site with the treatment catalog and required disclaimers, a 12-screen medical intake, an 8-screen patient portal, and a 7-screen admin dashboard. The business can show the product before it is built, on desktop and phone.",
    // metric: undefined — add intake completion or launch figures if the client later shares them.
  },
  "pena-holland": {
    outcome: "Customers can start a repair, book handover, and buy refurbished devices without phoning the workshop.",
    impact:
      "A visitor chooses the device and the fault, then books a workshop visit, pickup in Nijmegen or Arnhem, or PostNL shipping, with a postcode check first. The same site sells refurbished devices and accessories, and customers can check repair status from an account.",
    // metric: undefined — add repair bookings, shop orders, or call-volume change when Pena Holland shares them.
  },
  "i-need-hypno": {
    outcome: "People can book a video hypnotherapy session, or start with audio, without a clinic visit.",
    impact:
      "The site offers one-on-one sessions, a free session path, a guided audio library, a personal journal, and an account login, so the practice can take bookings and keep clients engaged online.",
    // metric: undefined — add session bookings or audio sign-ups when the client shares them.
  },
  "fliday-esim": {
    outcome: "Travellers can pick a destination, choose a data plan, and buy a digital SIM online.",
    impact:
      "The storefront turns a technical product into a short path: search where you are going, compare plans, check the phone can install the eSIM, and check out. Support and FAQ sit next to the sale.",
    // metric: undefined — add orders or destination conversion when Fliday shares them.
  },
  "super-media-bros-auction": {
    outcome: "Collectors can browse lots, bid, and buy from a shop, and sellers can see how consigning works.",
    impact:
      "The auction house has one site for toys, games, movies and collectibles: buyers move from a lot to a bid, an invoice, and delivery, and sellers can read fees and collections before they send stock in.",
    // metric: undefined — add lots sold, bidder sign-ups, or shop orders when Super Media Bros shares them.
  },
  "elevate-it": {
    outcome: "The agency has a public site that says what it builds and gives a straight path to start a project.",
    impact:
      "Elevate IT can show websites, web apps and custom software, with a portfolio, services, about, careers, a blog, and a start-a-project path, so a prospect can enquire without a sales deck.",
    // metric: undefined — add project enquiries from the site when those figures are tracked.
  },
  gulpy: {
    outcome: "A published Android arcade game with a simple loop players can pick up in one hand.",
    impact:
      "Gulpy is a timed hole-and-swallow game with city and island maps, on-screen score, and a round leaderboard, shipped as an Android title rather than a prototype.",
    // metric: undefined — add installs or ratings only if they are verified.
  },
  "lso-bar-exam-platform": {
    outcome: "Bar candidates can buy practice sets, sit timed attempts, and the team can run users and orders from an admin.",
    impact:
      "The platform supports Barrister and Solicitor prep, paid and free sets, OTP sign-in, Stripe checkout, cart persistence, attempt limits, and an admin for users, orders, and exam content, so the business can sell prep without a manual checkout.",
    // metric: undefined — add paid attempts or candidate sign-ups when the client shares them.
  },
  "kolega-informatyk": {
    outcome: "A data-recovery lab can take orders in three languages, quote the job, and let the client check status.",
    impact:
      "Someone with a failed disk can describe the case, receive a file list and a quote, then approve recovery. The same site covers repairs, a price list, guides, a PC builder, and a client status panel, in Polish, English and Ukrainian.",
    // metric: undefined — add recovery requests or quote-to-job figures when the lab shares them.
  },
  "myperfecthire-recruiting-platform": {
    outcome: "A flat-fee search firm can explain the offer and collect hiring leads from one marketing site.",
    impact:
      "The site presents a flat-fee executive search model, with a clear value proposition and a lead path, so companies can enquire without a traditional recruiter pitch. The 50–70% cost-savings line on the case study is the firm's own stated model, not a measured result of the website.",
    // metric: undefined — add inbound hiring enquiries when MyPerfectHire shares them.
  },
  "44pro-custom-ecommerce": {
    outcome: "Shoppers can personalise a product, sign in, and check out online.",
    impact:
      "The store lets a customer customise a product before purchase, authenticate by email OTP, pay with Stripe, and see order history, so the brand can sell custom goods without a manual order form.",
    // metric: undefined — add orders or custom-build conversion when 44pro shares them.
  },
  "i24pay-payment-automation": {
    outcome: "Bangladeshi businesses can verify bKash, Nagad and bank transfers and send payment links and invoices.",
    impact:
      "The live service presents automatic payment verification, payment links, invoices and subscription plans in taka, with plugins listed for WordPress, WooCommerce and WHMCS. The work on this case study was branding an existing payment script as i24Pay's own product.",
    // metric: undefined — add verified payments or merchant sign-ups when i24Pay shares them.
  },
  "one-newz-express": {
    outcome: "A Bangla news publisher has its own portal with sections, video, live TV, and advertising slots.",
    impact:
      "Readers get national, political, international, regional, sports and entertainment news in Bangla, plus video and a live TV block. The publisher can run ads on the homepage of a site on their own domain.",
    // metric: undefined — add readership or ad enquiries when the publisher shares them.
  },
  "amazonia-roofing": {
    outcome: "A roofing contractor can show the work and take quote requests from a phone-friendly site.",
    impact:
      "Visitors see services, finished roofs, and service-area pages, then send a quote request. The site is set up for local search so nearby homeowners can find the contractor.",
    // metric: undefined — add quote requests or calls from the site when Amazonia Roofing shares them.
  },
  "marblestone-property-management": {
    outcome: "Owners and tenants can handle listings, messages, maintenance and payments in one system.",
    impact:
      "The platform covers residential and commercial properties: listings, tenant communication, maintenance requests, leases and payments, instead of scattered tools.",
    // metric: undefined — add units managed or maintenance tickets closed when the client shares them.
  },
  "clemson-printing-lab-scheduler": {
    outcome: "Students and staff can reserve a printing-lab slot in advance instead of waiting in line.",
    impact:
      "The scheduler shows real-time availability, takes reservations, sends notifications, and gives admins one place to manage lab use.",
    // metric: undefined — add wait-time or utilisation figures only if the university shares them.
  },
  "mern-pos-system": {
    outcome: "A shop can ring up sales, track stock, and see the day's numbers without a paper till.",
    impact:
      "The POS covers sales, inventory, roles, barcode scanning, receipts, and daily reporting, so checkout and stock stay in one system.",
    // metric: undefined — add checkout time or stock-error figures when the retailer shares them.
  },
  "inter-cafe-social-platform": {
    outcome: "A community product can host posts, chat, a marketplace, and paid subscriptions in one place.",
    impact:
      "Members can message in real time, join communities, buy in the marketplace, and subscribe. Admins get analytics, moderation, and content organisation.",
    // metric: undefined — add members or paid subscriptions when those figures exist.
  },
  "eco-agriculture-platform": {
    outcome: "An organic farming business can explain its services and take enquiries from a phone in the field.",
    impact:
      "The site presents supplies, consulting, and educational content, with contact flows for farmers who mostly browse on mobile.",
    // metric: undefined — add enquiry counts when the client shares them. Do not reuse vague engagement claims.
  },
  "blox-fruit-hub": {
    outcome: "Players can buy in-game items and get them delivered without a long checkout.",
    impact:
      "The store is built around a product grid, a short purchase path, and digital delivery, with payment on the site.",
    // metric: undefined — add orders when the client shares them.
  },
  "powerup-device-rental": {
    outcome: "People can understand the power-bank rental, download the app, and partners can see how to join.",
    impact:
      "The mobile-first site explains the rental, pushes app download, and has a partner section, so the network can grow users and station hosts from one page.",
    // metric: undefined — add app downloads attributed to the site when PowerUp shares them.
  },
  "restaurant-menu-platform": {
    outcome: "Guests can read the menu and send a reservation without calling the restaurant.",
    impact:
      "The site shows the menu dynamically, takes validated reservation forms, and lets staff update dishes from a CMS.",
    // metric: undefined — add reservation counts when the restaurant shares them.
  },
  "corporate-agency-website": {
    outcome: "A B2B firm can show credibility and collect leads from a site the team can edit.",
    impact:
      "The site presents the firm, its work, and validated lead forms, with a CMS so marketing can update pages without a developer.",
    // metric: undefined — add qualified leads when the client shares them.
  },
};

const fallbackImpact =
  "The case study records what was built and what went live. A measured business result is added here only when the client shares a real figure.";

export function storyFor(study: CaseStudy): BusinessStory {
  const stored = businessStories[study.id];
  return {
    outcome: study.outcome ?? stored?.outcome ?? study.description,
    impact: study.impact ?? stored?.impact ?? fallbackImpact,
    metric: study.metric ?? stored?.metric,
  };
}

export function outcomeFor(study: CaseStudy) {
  return storyFor(study).outcome;
}

export function impactFor(study: CaseStudy) {
  return storyFor(study).impact;
}

export function metricFor(study: CaseStudy) {
  return storyFor(study).metric;
}
