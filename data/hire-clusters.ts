/** Buying-intent landing pages. Copy stays inside what the site already shows. */

export type HireFaq = { q: string; a: string };

export type HireCluster = {
  slug: string;
  /** Short name used in navigation and sibling links. */
  name: string;
  title: string;
  h1: string;
  description: string;
  /** Phrases for internal links. The H1 is not repeated on every link. */
  anchors: string[];
  intro: string[];
  builds: string[];
  studyIds: string[];
  serviceIds: string[];
  answerSlugs: string[];
  /** Words used to attach live blog posts. */
  postNeedles: string[];
  faqs: HireFaq[];
};

const price =
  "This site does not publish a rate card. A new project is quoted per project after a free call. Fiverr and Upwork hold the payment until you approve the delivery. Toptal engagements go through Toptal. A direct project is split into milestones so you pay for finished work.";

const steps =
  "The homepage describes four steps: a short call, a written plan and fixed quote, a build you can click or install, then launch and handover. You own the code and the accounts.";

export const hireClusters: HireCluster[] = [
  {
    slug: "nextjs-developer",
    name: "Next.js",
    title: "Next.js developer for hire",
    h1: "Next.js developer for hire",
    description:
      "Hasib builds Next.js websites and web apps, from a marketing site to a shop, booking flow, or exam platform. Quoted per project after a free call.",
    anchors: [
      "Next.js projects",
      "sites built in Next.js",
      "the Next.js write-up",
      "web apps on Next.js",
      "this Next.js page",
      "a Next.js build",
    ],
    intro: [
      "Hasib designs and builds websites and web apps in Next.js, React, and TypeScript. The same person scopes the job, writes the interface, and ships the deployment.",
      "A new project is quoted per project after a free call. This site does not publish a rate card.",
    ],
    builds: [
      "Marketing sites and product sites, including the Elevate IT agency site.",
      "Shops and service flows. Pena Holland (penaholland.nl) is a repair studio with a wizard, pickup, a shop, and a cart. Fliday (fliday.com) is a travel eSIM store. Super Media Bros (supermediabros.co.uk) is an auction site with a shop.",
      "Accounts, payments, and an admin side when the product needs them. The LSO bar-exam case study describes OTP sign-in, paid practice sets, and Stripe. Kolega Informatyk (kolegainformatyk.pl) is a data-recovery lab in Polish, English, and Ukrainian. PULSE (pulsewithcare.com) is a verified healthcare practitioner directory with map and list search.",
      "A headless WordPress and Next.js pairing is in the portfolio as a concept demonstration, not a named client launch.",
    ],
    studyIds: [
      "pulse-with-care",
      "pena-holland",
      "kolega-informatyk",
      "fliday-esim",
      "super-media-bros-auction",
      "elevate-it",
      "i-need-hypno",
      "myperfecthire-recruiting-platform",
      "lso-bar-exam-platform",
      "inter-cafe-social-platform",
      "eco-agriculture-platform",
      "blox-fruit-hub",
      "deephash-cloud-mining",
      "restaurant-menu-platform",
      "corporate-agency-website",
      "hatildoo-landing-page",
      "wp-headless-next-concept",
    ],
    serviceIds: ["web-development", "frontend-development", "backend-development"],
    answerSlugs: [
      "can-hasib-build-a-nextjs-site",
      "can-hasib-migrate-wordpress-to-nextjs",
      "what-is-the-process",
      "how-much-does-hasib-charge",
      "does-hasib-work-with-us-clients",
      "does-hasib-work-with-uk-clients",
      "does-hasib-work-with-eu-clients",
    ],
    postNeedles: ["next.js", "nextjs"],
    faqs: [
      {
        q: "Can I hire Hasib to build a Next.js site?",
        a: "Yes. He builds Next.js sites and web apps and is the person who does the work. Start on Fiverr, Upwork, or Toptal, or email him.",
      },
      {
        q: "Do you migrate a WordPress site to Next.js?",
        a: "He can. The portfolio includes a headless WordPress and Next.js concept, labeled as a concept rather than a named migration. A real migration is scoped on a call, then quoted.",
      },
      {
        q: "How much does a Next.js developer cost?",
        a: price,
      },
      {
        q: "How does the project run?",
        a: steps,
      },
    ],
  },
  {
    slug: "flutter-developer",
    name: "Flutter",
    title: "Flutter developer for hire",
    h1: "Flutter developer for hire",
    description:
      "Hasib builds Flutter apps for iOS and Android, plus the API behind them. Phone screens in the portfolio that are concepts are labeled as concepts.",
    anchors: [
      "Flutter app work",
      "a Flutter build",
      "phone apps in Flutter",
      "the Flutter page",
      "cross-platform app work",
      "iOS and Android in Flutter",
    ],
    intro: [
      "Hasib builds mobile apps in Flutter and Dart, one codebase for iOS and Android, and the API when the app needs one. You do not have to choose the framework. Say what the app has to do and which phones it should run on.",
      "The Flutter phone screens in the portfolio are concept demonstrations, not named App Store launches. They show the kind of interface: delivery, fitness, chat, booking, and visits.",
    ],
    builds: [
      "A first version you can install: the main task, sign-in if it is needed, and the screens that have to work before anything else.",
      "A phone UI designed for a phone, not a website shrunk down. Interface work is done in Figma when the screens need to be settled first.",
      "The backend in the same project when the app needs accounts, bookings, or payments. Stripe is the payment tool named on the site.",
    ],
    studyIds: [
      "food-delivery-app-concept",
      "fitness-tracker-mobile-concept",
      "chat-messenger-app-concept",
      "booking-app-concept",
      "healthcare-app-concept",
    ],
    serviceIds: ["mobile-apps", "ui-ux-design", "backend-development"],
    answerSlugs: [
      "can-hasib-build-a-flutter-app",
      "who-can-build-my-app-for-me",
      "what-is-the-process",
      "how-much-does-hasib-charge",
      "what-are-concept-projects",
      "what-if-i-only-have-an-idea",
      "how-do-i-pay-a-developer-safely",
      "who-owns-the-website-when-it-is-done",
      "can-i-hire-hasib-on-fiverr",
      "does-hasib-design-in-figma",
    ],
    postNeedles: ["flutter"],
    faqs: [
      {
        q: "Can I hire Hasib as a Flutter developer?",
        a: "Yes. Mobile apps in Flutter are one of the services on this site. Hire him on Fiverr, Upwork, or Toptal, or write directly.",
      },
      {
        q: "Are the Flutter screens in the portfolio live apps?",
        a: "No. Those entries are concept demonstrations. The client field says Concept build. They are not named store launches.",
      },
      {
        q: "How much does a Flutter app cost?",
        a: price,
      },
      {
        q: "Do I need to know Dart?",
        a: "No. Describe what the app has to do. He asks the remaining questions and writes the scope before building.",
      },
    ],
  },
  {
    slug: "wordpress-developer",
    name: "WordPress",
    title: "WordPress developer for a small business",
    h1: "WordPress developer for a small business",
    description:
      "Hasib builds WordPress sites a business can edit, including Elementor. Amazonia Roofing is the live example. Concept layouts are labeled as concepts.",
    anchors: [
      "WordPress work",
      "a WordPress site you can edit",
      "the WordPress page",
      "Elementor builds",
      "small-business WordPress sites",
      "this WordPress write-up",
    ],
    intro: [
      "Hasib builds WordPress sites when the business wants to edit the pages itself. The live example is Amazonia Roofing (amazoniaroofing.com), built with WordPress and Elementor Pro: services, a gallery of finished roofs, and a quote form.",
      "Other WordPress entries in the portfolio — custom themes, Elementor layouts, Divi, booking and lessons plugins — are concept demonstrations. The brands on those boards are not named clients.",
    ],
    builds: [
      "A small-business site: the pages you need, a way to ask for a quote or a booking, and a layout that works on a phone.",
      "Elementor Pro when you want to change sections without a developer. Divi appears only as a concept layout.",
      "A speed and search pass, or a move toward Next.js, scoped after a look at the current site. The headless WordPress and Next.js piece is a concept, not a named migration.",
    ],
    studyIds: [
      "amazonia-roofing",
      "wp-custom-theme-concept",
      "wp-booking-plugin-concept",
      "wp-elementor-restaurant-concept",
      "wp-elementor-realestate-concept",
      "wp-elementor-agency-concept",
      "wp-divi-business-concept",
      "wp-lms-plugin-concept",
      "wp-speed-seo-concept",
      "wp-headless-next-concept",
    ],
    serviceIds: ["web-development", "website-maintenance"],
    answerSlugs: [
      "can-hasib-build-a-wordpress-site",
      "can-hasib-build-with-elementor",
      "can-hasib-redesign-an-existing-site",
      "does-hasib-do-maintenance",
      "how-much-does-hasib-charge",
    ],
    postNeedles: ["wordpress", "elementor"],
    faqs: [
      {
        q: "Can a small business hire Hasib for WordPress?",
        a: "Yes. He builds WordPress sites the business can edit. Amazonia Roofing is the live Elementor example on this site.",
      },
      {
        q: "Do you work in Elementor?",
        a: "Yes. Amazonia Roofing uses Elementor Pro. Other Elementor layouts in the portfolio are concepts.",
      },
      {
        q: "How much does a WordPress site cost?",
        a: price,
      },
      {
        q: "Can you take over a site someone else built?",
        a: "Yes. He starts with a short review and says what is worth keeping. That is already on the homepage FAQ.",
      },
    ],
  },
  {
    slug: "react-native-developer",
    name: "React Native",
    title: "React Native developer for a startup",
    h1: "React Native developer for a startup",
    description:
      "Hasib builds React Native apps for iOS and Android. The phone screens in the portfolio are concept demonstrations, not named store launches.",
    anchors: [
      "React Native app work",
      "a React Native build",
      "the React Native page",
      "startup app work",
      "iOS and Android from one codebase",
      "phone apps in React Native",
    ],
    intro: [
      "Hasib builds React Native apps when one TypeScript codebase should run on iOS and Android. A startup can start from an idea. He writes the scope and a price before the build.",
      "The React Native screens in the portfolio — a wallet, a shop, and a driver app — are concept demonstrations. They are not named client launches.",
    ],
    builds: [
      "A first release small enough to install and review: the core task, then the extras.",
      "The API in the same project when the app needs accounts or payments. Stripe is the payment tool named on the site.",
      "Flutter is the other phone stack on this site, if that fits the job better. He will say which one he would use.",
    ],
    studyIds: ["wallet-app-concept", "shop-app-concept", "delivery-driver-app-concept"],
    serviceIds: ["mobile-apps", "backend-development", "ui-ux-design"],
    answerSlugs: [
      "can-hasib-build-a-react-native-app",
      "who-can-build-my-app-for-me",
      "what-if-i-only-have-an-idea",
      "how-much-does-hasib-charge",
      "what-are-concept-projects",
      "what-is-the-process",
      "how-do-i-pay-a-developer-safely",
      "who-owns-the-code",
      "can-i-hire-hasib-on-upwork",
      "does-hasib-design-in-figma",
    ],
    postNeedles: ["react native"],
    faqs: [
      {
        q: "Can a startup hire Hasib for React Native?",
        a: "Yes. React Native is one of the mobile stacks on this site. You can hire him on Fiverr, Upwork, or Toptal, or email him.",
      },
      {
        q: "Will he publish the app to the stores?",
        a: "Store submission can be part of the scope. It is written into the plan before the build. The portfolio does not show a named React Native app already in a store.",
      },
      {
        q: "How much does a React Native app cost?",
        a: price,
      },
      {
        q: "What if I only have an idea?",
        a: "That is enough to start. He turns it into a written scope and a quote before anyone builds it.",
      },
    ],
  },
  {
    slug: "woocommerce-developer",
    name: "WooCommerce",
    title: "WooCommerce developer",
    h1: "WooCommerce developer",
    description:
      "Hasib can build a WooCommerce shop on WordPress. The WooCommerce pieces in the portfolio are concept demonstrations, not named store launches.",
    anchors: [
      "WooCommerce work",
      "a WooCommerce shop",
      "the WooCommerce page",
      "WordPress shop work",
      "this store write-up",
      "catalogue and checkout work",
    ],
    intro: [
      "Hasib builds on WordPress, and WooCommerce is part of that. A shop concept in the portfolio shows products, checkout, Stripe, and PayPal. A membership concept uses WooCommerce for the join flow. Both are labeled Concept build. They are not named stores that are live.",
      "If the shop should be a custom Next.js site instead, that is a different page. Pena Holland, Fliday, and Super Media Bros are live shops built in Next.js, not WooCommerce.",
    ],
    builds: [
      "A WordPress shop the team can edit: products, cart, checkout, and the payment method agreed in the scope.",
      "An honest recommendation when WooCommerce is the wrong tool. A simple catalogue might stay in Elementor. A custom product builder might be a web app.",
      "Handover so the accounts and the store sit in your name.",
    ],
    studyIds: ["wp-woocommerce-store-concept", "wp-membership-plugin-concept", "amazonia-roofing"],
    serviceIds: ["ecommerce", "web-development"],
    answerSlugs: [
      "can-hasib-build-a-woocommerce-store",
      "can-hasib-build-an-online-store",
      "can-hasib-build-a-wordpress-site",
      "how-much-does-hasib-charge",
      "what-are-concept-projects",
      "does-hasib-use-stripe",
      "who-owns-the-code",
      "can-i-hire-hasib-on-fiverr",
      "how-do-i-pay-a-developer-safely",
      "does-hasib-do-handover",
      "can-hasib-build-a-pos",
    ],
    postNeedles: ["woocommerce", "wordpress"],
    faqs: [
      {
        q: "Can I hire Hasib for WooCommerce?",
        a: "Yes. WooCommerce is named on this site. The shop and membership pieces in the portfolio are concepts, so look at those as demonstrations, not as live client stores.",
      },
      {
        q: "Do you build Shopify stores?",
        a: "Shopify is not a skill listed on this site, and there is no Shopify case study. For a shop, the live examples are Next.js stores, and WooCommerce is the WordPress option.",
      },
      {
        q: "How much does a WooCommerce store cost?",
        a: price,
      },
      {
        q: "Who owns the store?",
        a: "You do. The repository, hosting, and third-party accounts are set up in your name or transferred at handover.",
      },
    ],
  },
  {
    slug: "game-developer",
    name: "Games",
    title: "Godot game developer for hire",
    h1: "Godot game developer for hire",
    description:
      "Hasib builds mobile games in Godot and Unity. Gulpy is the self-published Android game in the portfolio. Unity is a skill; there is no separate Unity case study.",
    anchors: [
      "game work",
      "the Godot game",
      "mobile games",
      "this game page",
      "a small game build",
      "Godot and Unity work",
    ],
    intro: [
      "Hasib designs and builds mobile games in Godot with GDScript, and in Unity with C#. Gulpy: Eat the City! is a self-published Android game: a hole that grows across a city and an island, with timed rounds and a leaderboard.",
      "Unity is named on the site as a skill. The portfolio does not include a separate Unity case study. A Unity job is still scoped and quoted the same way.",
    ],
    builds: [
      "A playable loop you can install: the controls, the round, and the screen a player understands with one hand.",
      "Godot and GDScript for a 2D arcade game like Gulpy. Unity and C# when that engine is the one the project needs.",
      "The art direction and the interface as part of the same job, not a handoff to someone else.",
    ],
    studyIds: ["gulpy"],
    serviceIds: ["game-development", "ui-ux-design"],
    answerSlugs: [
      "can-hasib-build-a-godot-game",
      "can-hasib-build-a-unity-game",
      "what-does-hasib-build",
      "how-much-does-hasib-charge",
      "what-is-the-process",
      "who-can-build-my-app-for-me",
      "what-if-i-only-have-an-idea",
      "does-hasib-design-in-figma",
      "who-owns-the-code",
      "how-do-i-pay-a-developer-safely",
      "can-i-hire-hasib-on-fiverr",
      "can-i-hire-hasib-on-upwork",
      "can-i-hire-hasib-on-toptal",
    ],
    postNeedles: ["godot", "gulpy", "unity"],
    faqs: [
      {
        q: "Can I hire Hasib to build a Godot game?",
        a: "Yes. Gulpy is a Godot and GDScript game he designed, built, and published on Android.",
      },
      {
        q: "Does he use Unity?",
        a: "Unity and C# are named on the site. There is no separate Unity case study. A Unity project is quoted per project after a free call.",
      },
      {
        q: "How much does a mobile game cost?",
        a: price,
      },
      {
        q: "Is Gulpy a client project?",
        a: "It is self-published. The case study lists the client as Self-published, not as a studio commission.",
      },
    ],
  },
  {
    slug: "full-stack-developer",
    name: "Full-stack",
    title: "Full-stack web developer for hire",
    h1: "Full-stack web developer for hire",
    description:
      "Hasib builds the interface, the API, and the deployment. He works with clients in the US, UK, Netherlands, and Poland from Bangladesh. Quoted per project after a free call.",
    anchors: [
      "full-stack web work",
      "the hiring guide",
      "a developer for the whole build",
      "this full-stack page",
      "web development work",
      "sites and web apps",
    ],
    intro: [
      "Hasib is a full-stack developer in Bangladesh (GMT+6). He builds the interface, the API, the database, and the deployment, and he is the person you talk to.",
      "He keeps overlap with US, UK, and European working days. Reviews pasted on this site include the United States and the United Kingdom. Two live sites are in the Netherlands (penaholland.nl) and Poland (kolegainformatyk.pl). PULSE (pulsewithcare.com) is a live US healthcare directory.",
      "People also ask what a website developer costs. This site does not publish a rate card or an hourly price. A new project is quoted per project after a free call.",
    ],
    builds: [
      "The product a business runs: booking, membership, a shop, an exam platform, or an internal tool.",
      "Sign-in, roles, Stripe when payments are in scope, and an admin area the team can use.",
      "Handover of the code and the accounts, then bug fixes for an agreed period after launch.",
    ],
    studyIds: [
      "pulse-with-care",
      "pena-holland",
      "kolega-informatyk",
      "fliday-esim",
      "super-media-bros-auction",
      "lso-bar-exam-platform",
      "elevate-it",
      "i-need-hypno",
      "myperfecthire-recruiting-platform",
      "amazonia-roofing",
      "marblestone-property-management",
      "44pro-custom-ecommerce",
      "gulpy",
    ],
    serviceIds: ["web-development", "frontend-development", "backend-development", "website-maintenance"],
    answerSlugs: [
      "what-does-hasib-build",
      "how-much-does-hasib-charge",
      "does-hasib-work-with-us-clients",
      "does-hasib-work-with-uk-clients",
      "does-hasib-work-with-eu-clients",
      "where-is-hasib-based",
      "how-does-hiring-hasib-work",
      "how-do-i-pay-a-developer-safely",
    ],
    postNeedles: ["project", "stack", "next.js"],
    faqs: [
      {
        q: "Can I hire a freelance web developer for a UK, US, Dutch, or Polish project?",
        a: "Yes. Hasib works remotely from Bangladesh with overlap for US, UK, and European hours. Live sites in the portfolio include the Netherlands and Poland, and the review section includes the United States and the United Kingdom.",
      },
      {
        q: "How much does a website developer cost?",
        a: price,
      },
      {
        q: "Is it safe to pay a freelance developer?",
        a: "Hire him on Fiverr or Upwork and that platform holds the payment until you approve the delivery. Toptal engagements go through Toptal. Direct work is split into milestones.",
      },
      {
        q: "Who does the work?",
        a: "Hasib does. He is an independent developer and the founder of Elevate IT. The person you talk to is the person building it.",
      },
    ],
  },
  {
    slug: "ecommerce-developer",
    name: "Ecommerce",
    title: "Ecommerce developer for hire",
    h1: "Ecommerce developer for hire",
    description:
      "Hasib builds online shops. Live examples include Pena Holland, Fliday, and Super Media Bros. WooCommerce in the portfolio is a concept, and Shopify is not listed.",
    anchors: [
      "shop and checkout work",
      "ecommerce projects",
      "the store page",
      "online shop builds",
      "a shop with a cart",
      "this ecommerce write-up",
    ],
    intro: [
      "Hasib builds shops and checkout flows. Live examples: Pena Holland, a repair studio with a shop and cart; Fliday, a travel eSIM store; Super Media Bros, an auction site with a shop.",
      "WooCommerce appears as a concept shop, not a named live store. Shopify is not a skill on this site.",
    ],
    builds: [
      "A catalogue, a cart, and a way to pay that is named in the scope. Stripe is the payment tool named for custom apps. Pena Holland's own site names iDEAL, Wero, Visa, Mastercard, and Klarna.",
      "A point-of-sale case study (a MERN POS for a retail business) with no public URL.",
      "The admin side so the team can manage products and orders.",
    ],
    studyIds: [
      "pena-holland",
      "fliday-esim",
      "super-media-bros-auction",
      "44pro-custom-ecommerce",
      "fashion-ecommerce-store",
      "blox-fruit-hub",
      "hatildoo-landing-page",
      "mern-pos-system",
      "wp-woocommerce-store-concept",
    ],
    serviceIds: ["ecommerce", "web-development"],
    answerSlugs: [
      "can-hasib-build-an-online-store",
      "can-hasib-build-a-woocommerce-store",
      "does-hasib-use-stripe",
      "can-hasib-build-a-pos",
      "how-much-does-hasib-charge",
    ],
    postNeedles: ["shop", "store", "stripe"],
    faqs: [
      {
        q: "Can Hasib build an online store?",
        a: "Yes. Live shops on this site include Pena Holland, Fliday, and Super Media Bros. They are Next.js builds, not Shopify.",
      },
      {
        q: "Do you use Stripe?",
        a: "Stripe is named for custom apps, including the LSO bar-exam platform. Pena Holland's case study names iDEAL, Wero, Visa, Mastercard, and Klarna, not Stripe.",
      },
      {
        q: "How much does an online store cost?",
        a: price,
      },
      {
        q: "Can the team edit products after launch?",
        a: "When an admin is in the scope, yes. That is part of the written plan before the build starts.",
      },
    ],
  },
  {
    slug: "ui-ux-designer",
    name: "UI/UX",
    title: "UI/UX designer for hire",
    h1: "UI/UX designer for hire",
    description:
      "Hasib designs interfaces in Figma for websites, apps, and games, and he builds what he designs. Concept boards use invented brands.",
    anchors: [
      "interface design",
      "Figma work",
      "the design page",
      "UI and UX work",
      "screens drawn to be built",
      "this design write-up",
    ],
    intro: [
      "Hasib designs in Figma and builds what he designs, so the screens stay realistic. He starts with the main task, sketches the flow, then designs type, grid, and a mobile layout.",
      "The ClinicsRx case study is a named Figma brand and product UI system. The UI/UX gallery on the homepage uses invented brands. Those boards are not clients. Case studies that are concepts say Concept build.",
    ],
    builds: [
      "Key screens before the build, so you can react to a flow instead of a finished product.",
      "Marketing pages, app screens, and game interfaces. Gulpy's phone UI is part of the shipped game.",
      "A design that matches the stack he will actually build in, rather than a file nobody can implement.",
    ],
    studyIds: [
      "clinicsrx",
      "airnexus-b2b-landing-page",
      "powerup-device-rental",
      "hatildoo-landing-page",
      "dynamic-restaurant-website",
      "modern-real-estate-website",
      "dynamic-car-dealer-website",
      "gulpy",
    ],
    serviceIds: ["ui-ux-design", "web-development", "mobile-apps"],
    answerSlugs: [
      "does-hasib-design-in-figma",
      "what-are-concept-projects",
      "what-should-i-prepare-before-hiring-a-developer",
      "how-much-does-hasib-charge",
      "what-is-the-process",
      "who-owns-the-code",
      "how-do-i-pay-a-developer-safely",
      "can-i-hire-hasib-on-fiverr",
      "what-if-i-only-have-an-idea",
    ],
    postNeedles: ["figma", "design"],
    faqs: [
      {
        q: "Can I hire Hasib for UI/UX only?",
        a: "Yes. UI/UX design in Figma is a service on this site. He also builds the screens, if you want one person to do both.",
      },
      {
        q: "Are the design-gallery brands real clients?",
        a: "No. The site says those brands are invented. Client work is labeled as client work, and concepts say Concept build.",
      },
      {
        q: "How much does interface design cost?",
        a: price,
      },
      {
        q: "What should I send before the call?",
        a: "What the product is for, who it is for, and any sites you like. You do not need a finished wireframe.",
      },
    ],
  },
  {
    slug: "website-maintenance",
    name: "Maintenance",
    title: "Website maintenance",
    h1: "Website maintenance",
    description:
      "After launch, Hasib fixes bugs for an agreed period, then offers monthly maintenance or per-task help. He also takes over existing sites after a short review.",
    anchors: [
      "maintenance after launch",
      "taking over an existing site",
      "the maintenance page",
      "fixes and updates",
      "care for a live site",
      "this maintenance write-up",
    ],
    intro: [
      "After launch, bugs found in an agreed window are fixed at no extra cost. After that, Hasib offers monthly maintenance or per-task help. That is the homepage FAQ, not a new promise.",
      "He also takes over sites someone else built. The work starts with a short review and an honest note about what is worth keeping.",
    ],
    builds: [
      "Fixes after launch, then a monthly or per-task arrangement if you want him to stay.",
      "A review of an existing WordPress or Next.js site before any rewrite.",
      "Handover notes so a later developer, or your own team, can see how the site is put together.",
    ],
    studyIds: ["amazonia-roofing", "pena-holland", "kolega-informatyk", "elevate-it", "wp-speed-seo-concept"],
    serviceIds: ["website-maintenance", "web-development"],
    answerSlugs: [
      "does-hasib-do-maintenance",
      "does-hasib-do-handover",
      "can-hasib-redesign-an-existing-site",
      "who-owns-the-code",
      "how-much-does-hasib-charge",
      "what-is-the-process",
      "how-do-i-pay-a-developer-safely",
      "can-i-email-or-whatsapp-hasib",
      "can-hasib-build-a-wordpress-site",
      "can-hasib-build-a-nextjs-site",
    ],
    postNeedles: ["handover", "maintenance", "launch"],
    faqs: [
      {
        q: "What happens after the site launches?",
        a: "Bugs in an agreed period are fixed at no extra cost. After that, monthly maintenance or per-task help is available.",
      },
      {
        q: "Can you maintain a site you did not build?",
        a: "Yes. He starts with a short review. The homepage FAQ already says a lot of the work is taking over codebases built by someone else.",
      },
      {
        q: "How much does maintenance cost?",
        a: price,
      },
      {
        q: "Who owns the code?",
        a: "You do. The repository, hosting, and third-party accounts are in your name or transferred at handover.",
      },
    ],
  },
];

export function hireCluster(slug: string) {
  return hireClusters.find((item) => item.slug === slug);
}
