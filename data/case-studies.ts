import { CaseStudy } from '@/types';

export const caseStudies: CaseStudy[] = [
    {
        id: "pulse-with-care",
        title: "PULSE: Verified healthcare directory",
        client: "PULSE",
        category: "Healthcare · Practitioner directory",
        role: "Web development",
        description:
            "A verified healthcare practitioner directory. Patients search by name, specialty and location, and practitioners join a community where every provider is license-checked and NPI-confirmed before going live.",
        challenge:
            "Patients need a clear way to find a local provider they can trust, and practitioners need a public profile that shows they have been checked before they appear in search.",
        solution:
            "I built the site at pulsewithcare.com as a Next.js app. The homepage leads with Healthcare united in one place and two paths: Find a Provider for patients, and Join the Community for practitioners. The practitioner directory can be searched by name or specialty, filtered by group and location, and viewed on a map or as a list. Categories cover Primary Care, Specialties, Surgeons, Women's & Children's Health, Brain & Mental Health, Bones, Muscles & Rehab, Skin & Beauty, Dental, Vision & Hearing, and Allied Health Professionals. The public site states that every provider is license-checked and NPI-confirmed before going live. Patient copy covers finding verified practitioners, health records, a care-team dashboard, and seeing who is accepting new patients. Practitioner copy covers a verified profile, patient connections, profile analytics, check-ins, publishing research, and a professional community. Navigation includes Directory, About, Insights and Membership, with separate sign-in and join paths.",
        results: [
            "Live at pulsewithcare.com",
            "Map and list directory with search by name, specialty, group and location",
            "Specialty categories from primary care through allied health",
            "Separate patient and practitioner paths, including Find a Provider and Join the Community",
            "License and NPI checks described on the public site before a provider goes live",
        ],
        technologies: ["Next.js", "React", "Tailwind CSS"],
        image: "/work/live/pulse.webp",
        gallery: ["/work/pulse/mobile.webp"],
        link: "https://pulsewithcare.com/",
        featured: true,
    },
    {
        id: "clinicsrx",
        title: "ClinicsRx: Telehealth brand and product UI",
        client: "ClinicsRx",
        category: "UI/UX · Telehealth",
        role: "Brand identity and product UI design",
        layout: "design",
        description:
            "US telehealth brand identity and end-to-end product UI design in Figma. The system covers foundations, a marketing website, medical intake, a patient portal and an admin dashboard, at desktop 1440px and mobile 390px.",
        challenge:
            "ClinicsRx needed one Figma system for a US telehealth brand built on the MD Integrations (MDI) API: a marketing site with a treatment catalog and the required medical, compounding and 911 disclaimers, plus the intake, patient portal and admin screens.",
        solution:
            "I designed the Spruce & Mist identity with the Open Circle logo mark, WCAG AA colour and type, and eight ClinicsRx-branded product illustrations. The three-page Figma file holds the foundations and component system, the marketing website (W1–W6) with catalog, open navigation and disclaimers, and the application flows: a 12-screen medical intake (I1–I12), an 8-screen patient portal (P1–P8) and a 7-screen admin dashboard (A1–A7), with MDI API annotations and empty, loading and error states.",
        results: [
            "Spruce & Mist brand identity and Open Circle logo mark",
            "Foundations, tokens, typography and reusable UI components",
            "Marketing website W1–W6 at desktop 1440px and mobile 390px",
            "Medical intake I1–I12, patient portal P1–P8 and admin A1–A7",
            "WCAG AA accessibility and eight branded product illustrations",
            "Empty, loading and error states, with MDI API annotations",
        ],
        technologies: ["Figma", "UI/UX design", "Design systems", "WCAG AA"],
        image: "/work/clinicsrx/homepage.webp",
        gallery: [
            "/work/clinicsrx/foundations.webp",
            "/work/clinicsrx/marketing.webp",
            "/work/clinicsrx/app-ui.webp",
        ],
        link: "https://www.figma.com/design/JK8CgE6l9KqQHSPQjp79jG",
        featured: true,
    },
    {
        id: "gulpy",
        title: "Gulpy: Eat the City!",
        client: "Self-published",
        category: "Mobile game",
        role: "Game design and development",
        layout: "game",
        description:
            "An Android hole-and-swallow arcade game. Steer a growing hole through a city and an island, swallow what is smaller than you, and climb the round's leaderboard.",
        challenge:
            "A phone game has to be readable in one hand and worth another round. The loop is simple: move, eat, grow, and stay ahead of the other holes before the timer ends.",
        solution:
            "I designed and built Gulpy as a top-down arcade game. Each round is a timed run across a map. The hole grows as it swallows the scenery, the score pops on screen, and a leaderboard tracks the round. Two of the maps are a city block and a tropical island.",
        results: [
            "Published Android arcade game",
            "City and island maps",
            "Timed rounds with a level and an on-screen leaderboard",
            "Score feedback as the hole swallows the map, including a fever state",
        ],
        technologies: ["Godot", "GDScript", "Android"],
        image: "/work/gulpy/feature.webp",
        gallery: ["/work/gulpy/city.webp", "/work/gulpy/island.webp"],
        featured: true,
    },
    {
        id: "elevate-it",
        title: "Elevate IT: Software agency",
        client: "Elevate IT",
        category: "Agency website",
        role: "Founder",
        description:
            "The website for Elevate IT, the software agency I own. It introduces websites, web applications and custom software, with a portfolio, a blog and a way to start a project.",
        challenge:
            "The agency needed a public site that says what Elevate IT builds, shows the work, and gives someone a straight path to start a project.",
        solution:
            "I run Elevate IT and the site at elevateit.agency. The current design is a dark marketing site: a hero, a portfolio of product work, services, about, careers, a blog, and a start-a-project path. The pages are built with Next.js.",
        results: [
            "Public site for the agency I own",
            "Portfolio, services, about, careers and a blog",
            "A direct path to start a project",
        ],
        technologies: ["Next.js"],
        image: "/work/live/elevate.webp",
        gallery: ["/work/elevate/mobile.webp"],
        featured: true,
    },
    {
        id: "pena-holland",
        title: "Pena Holland: Device repair and shop",
        client: "Pena Holland",
        category: "E-commerce · Device repair",
        role: "Web development",
        description:
            "The website for Pena Holland, a device-repair studio in Nijmegen. Visitors start a repair, book a handover, and can buy refurbished devices and accessories.",
        challenge:
            "The studio needed one site where someone can choose a device, see the repair, book a workshop visit, pickup or shipment, and also buy from the shop.",
        solution:
            "I built the site at penaholland.nl as a Next.js app. The homepage starts a repair for smartphones, tablets, laptops and consoles, then a repair wizard takes the device and the fault. A visitor can book a workshop visit, pickup and delivery in Nijmegen and Arnhem, or PostNL shipping, and check a postcode before booking. The shop lists refurbished devices and accessories, with a cart. There is an account, a repair-status page and a business login. The shop names iDEAL, Wero, Visa, Mastercard and Klarna as ways to pay.",
        results: [
            "Live at penaholland.nl",
            "Repair flow for phones, tablets, laptops and consoles",
            "Workshop visits, local pickup and PostNL shipping, with a postcode check",
            "Shop and cart for refurbished devices and accessories",
            "Repair status, an account and a business login",
        ],
        technologies: ["Next.js", "React", "Tailwind CSS"],
        image: "/work/live/pena.webp",
        gallery: ["/work/pena/mobile.webp"],
        link: "https://penaholland.nl",
        featured: true,
    },
    {
        id: "kolega-informatyk",
        title: "Kolega Informatyk: Data recovery lab",
        client: "Kolega Informatyk",
        category: "Web app · Computer service",
        role: "Web development",
        description:
            "The website for Kolega Informatyk, a computer workshop and data-recovery lab in Gdańsk. It explains the recovery process, takes a request, and includes a PC builder.",
        challenge:
            "The lab needed a site that covers recovery and repair in enough detail for someone to start an order, and that reads in Polish, English and Ukrainian.",
        solution:
            "I built the site at kolegainformatyk.pl as a Next.js app. The Polish homepage leads with data recovery and repairs, a symptom picker, and a three-step process: describe the case, receive a file list and a quote, then approve the recovery. Service pages cover disks, SSDs, RAID, phones, drones, laptops, MacBooks and consoles. There is a price list, guides, a blog, and a page about the lab. A PC configurator asks what the computer is for, then shows a compatible build and its price. Order status sits on a separate client panel. The same site is published in Polish, English and Ukrainian.",
        results: [
            "Live at kolegainformatyk.pl",
            "Recovery and repair pages, a price list, guides and a blog",
            "A symptom picker and an order form, with status on a client panel",
            "A PC configurator that shows a compatible build and its price",
            "Polish, English and Ukrainian versions",
        ],
        technologies: ["Next.js", "React", "Tailwind CSS"],
        image: "/work/live/kolega.webp",
        gallery: ["/work/kolega/mobile.webp"],
        link: "https://kolegainformatyk.pl/pl",
        featured: true,
    },
    {
        "id": "inter-cafe-social-platform",
        "title": "Inter Cafe: Full-Stack Social Media Platform",
        "client": "Personal Project",
        "category": "Social Media Platform",
        "description": "A comprehensive social media platform with real-time messaging, community features, integrated marketplace, and advanced admin analytics. Built with modern web technologies for scalability and performance.",
        "challenge": "Building a feature-rich social media platform that combines content sharing, real-time communication, e-commerce, and administrative capabilities. The challenge was to create a seamless user experience while maintaining high performance, implementing secure payment processing, and providing comprehensive analytics for platform management.",
        "solution": "We developed a full-stack application using Next.js 15 with React 19 for the frontend, providing server-side rendering, static site generation, and optimized performance. The backend leverages Django REST Framework with Django Channels for WebSocket support, enabling real-time chat functionality. We integrated Stripe for subscription management and payment processing, implemented a comprehensive admin dashboard with analytics, and built a marketplace feature within the platform. The architecture supports infinite scrolling, content moderation, community management, and interest-based categorization.",
        "results": [
          "Real-time messaging with WebSocket support",
          "Comprehensive admin analytics dashboard with multiple chart visualizations",
          "Integrated marketplace with Stripe payment processing",
          "Subscription-based monetization model with post credits system",
          "SEO-optimized with SSG/ISR for improved search visibility",
          "Content moderation system with post approval workflow",
          "Community-based content organization",
          "Mobile-responsive design with modern UI/UX"
        ],
        "technologies": [
          "Next.js 15",
          "React 19",
          "TypeScript",
          "Django REST Framework",
          "Django Channels",
          "Redis",
          "PostgreSQL",
          "Stripe",
          "Tailwind CSS",
          "Redux Toolkit",
          "React Query",
          "Chart.js",
          "WebSocket",
          "JWT Authentication"
        ],
        "image": "/work/inter-cafe.webp",
        "featured": true,
        // "keyFeatures": [
        //   "User Authentication & Social Login (Google, Apple)",
        //   "Posts Management (Text, Media, Links) with Rich Text Editor",
        //   "Real-time Chat with WebSocket",
        //   "Community/Group Features",
        //   "Marketplace with Product Listings",
        //   "Subscription Plans & Payment Processing",
        //   "Admin Dashboard with Analytics",
        //   "Content Moderation & Reporting",
        //   "Interest Categories & Tagging",
        //   "Follow/Unfollow System",
        //   "Notifications",
        //   "Infinite Scroll & Pagination",
        //   "SEO Optimization (SSG/ISR)"
        // ],
        "testimonial": {
          "quote": "A well-architected social media platform that demonstrates modern full-stack development practices with real-time features, payment integration, and comprehensive admin capabilities.",
          "author": "Development Team",
          "role": "Full-Stack Developers"
        }
      },
      
      {
        id: 'fliday-esim',
        title: 'Fliday: Travel eSIM store',
        client: 'Fliday',
        category: 'Travel / Telecom',
        role: 'Website development',
        description: 'A travel eSIM website. Visitors pick a destination, compare data plans, and check out for a digital SIM instead of buying a plastic card.',
        challenge: 'The site has to make a technical product feel simple: choose where you are going, see a plan, and know the phone can install it.',
        solution: 'I built the Fliday website as a storefront for prepaid travel data. The homepage leads with a destination search, then plan browsing, a short setup explanation, a compatibility check, support, and an FAQ.',
        results: [
            'Destination search and plan browsing',
            'Checkout path for a digital eSIM',
            'Compatibility, support and FAQ pages',
            'Live at fliday.com',
        ],
        technologies: [
            'Next.js',
            'React',
            'Node.js',
            'Express.js',
            'MongoDB'
        ],
        image: '/work/live/fliday.webp',
        featured: true,
    }
    ,
    {
        "id": "super-media-bros-auction",
        "title": "Super Media Bros: Auction site",
        "client": "Super Media Bros",
        "category": "E-Commerce / Auction Platform",
        "description": "The website for Super Media Bros, an auction house for toys, games, movies and pop-culture collectibles, with a shop next to the auctions.",
        "challenge": "Collectors need a place to browse lots, bid, and buy from a store, and sellers need to know how consigning works before they send anything in.",
        "solution": "I built the Super Media Bros site. The live homepage explains the auction side and the store, then walks a buyer from browsing a lot to bidding, paying an invoice, and receiving the item. Seller notes cover fees and collections.",
        "results": [
          "Auction site for media, toys, games and collectibles",
          "A store for sets, games and related stock",
          "Buyer steps for browsing, bidding, payment and delivery",
          "Live at supermediabros.co.uk"
        ],
        "technologies": [
          "Next.js 16",
          "React 19",
          "TypeScript",
          "Prisma ORM",
          "PostgreSQL",
          "Stripe",
          "Pusher (Real-time)",
          "Cloudinary",
          "Redis/Upstash",
          "QStash",
          "Nodemailer",
          "PDFKit",
          "Tailwind CSS",
          "React Query",
          "Zod",
          "Vercel"
        ],
        // "keyFeatures": [
        //   "Real-time bidding with live updates",
        //   "Proxy bidding system with automatic increments",
        //   "Seller consignment management",
        //   "Automated invoice generation",
        //   "Settlement calculation and payout tracking",
        //   "Admin CMS dashboard",
        //   "Email notification system",
        //   "PDF document generation",
        //   "User authentication & verification",
        //   "Newsletter management",
        //   "Payment processing with Stripe",
        //   "Image upload and management",
        //   "Rate limiting and queue management"
        // ],
        "image": "/work/live/smb.webp",
        "role": "Website development",
        "featured": true
      },
      {
        id: 'i-need-hypno',
        title: 'I Need Hypno: Online Hypnotherapy Platform',
        client: 'I Need Hypno',
        category: 'Healthcare / Mental Wellness',
        description: 'A website for booking one-on-one online hypnotherapy, with a guided audio library, a journal and a free session.',
        challenge: 'People looking for hypnotherapy needed a calm way to book a video session, or to start with audio, without a clinic visit.',
        solution: 'I built the I Need Hypno website. It offers one-on-one sessions with certified hypnotherapists, a free session, a library of guided audio, a personal journal, and an account login.',
        results: [
            'Booking for one-on-one video sessions',
            'A free session path',
            'Guided audio library and a personal journal',
            'Live at ineedhypno.com'
        ],
        technologies: [
            'React',
            'Next.js',
            'Node.js',
        ],
        image: '/work/live/hypno.webp',
        role: 'Website development',
        featured: true,
    },
    
    {
        id: 'marblestone-property-management',
        title: 'Marblestone Real Estate: Property Management Platform',
        client: 'Marblestone Real Estate LLC',
        category: 'Real Estate / Property Management',
        description: 'A full-featured property management platform built with the MERN stack that enables property owners and tenants to efficiently manage residential and commercial properties through a single digital system.',
        challenge: 'Property managers needed a centralized solution to handle property listings, tenant communication, maintenance requests, and financial tracking without relying on fragmented tools.',
        solution: 'Developed a scalable MERN-based application with a dynamic React front end, secure Node.js and Express backend, and MongoDB for managing properties, leases, payments, and maintenance workflows.',
        results: [
            'Centralized management for residential and commercial properties',
            'Improved tenant-landlord communication',
            'Efficient maintenance request tracking',
            'Secure and scalable data handling'
        ],
        technologies: [
            'MongoDB',
            'Express.js',
            'React',
            'Node.js'
        ],
        image: '/work/marbelstone.webp',
        featured: false,
        testimonial: {
            quote: 'A robust and scalable property management solution that streamlines operations for property owners while delivering a smooth and intuitive experience for tenants.',
            author: 'Marblestone Team',
            role: 'Property Management'
        }
    },
    
    {
        id: '44pro-custom-ecommerce',
        title: '44pro: Custom Product E-commerce Platform',
        client: '44pro',
        category: 'E-commerce',
        description: 'A customizable e-commerce platform that allows users to personalize products before purchase, featuring secure authentication, seamless checkout, and responsive design.',
        challenge: 'Standard e-commerce platforms lacked flexible product personalization and secure yet simple user authentication while maintaining a smooth purchasing experience.',
        solution: 'Built a MERN stack e-commerce application with a real-time product customization interface, OTP-based email authentication, Stripe payment integration, and a responsive user-friendly design.',
        results: [
            'Enhanced customer engagement through product personalization',
            'Secure email-based OTP authentication',
            'Smooth and reliable checkout with Stripe payments',
            'Improved order transparency with order history tracking'
        ],
        technologies: [
            'MongoDB',
            'Express.js',
            'React',
            'Node.js',
            'Stripe'
        ],
        image: '/work/44pro.webp',
        featured: false,
        testimonial: {
            quote: 'A modern and flexible e-commerce solution that combines product customization, secure authentication, and smooth payment processing into a seamless shopping experience.',
            author: '44pro Team',
            role: 'E-commerce Product'
        }
    },
    {
      id: 'myperfecthire-recruiting-platform',
      title: 'MyPerfectHire: Executive Search & Recruiting Platform',
      client: 'MyPerfectHire.com',
      category: 'Recruiting / Talent Acquisition',
      description: 'A flat-fee executive search and recruiting platform designed to help companies hire top-tier talent without traditional recruiter markups, focusing on proactive headhunting and long-term placement success.',
      challenge: 'Traditional recruiting firms often rely on percentage-based commissions, generic job board candidates, and internal quotas, leading to higher costs and longer hiring cycles.',
      solution: 'Developed a modern, conversion-focused recruiting platform with a clean UI, clear value proposition, and optimized user experience to communicate trust, transparency, and hiring efficiency.',
      results: [
          '50-70% cost savings compared to traditional recruiters',
          'Clear and transparent flat-fee hiring model',
          'Improved lead conversion through optimized UX',
          'Professional, credibility-driven design'
      ],
      technologies: [
          'React.js',
          'Next.js',
          'Tailwind CSS',
          'Redux'
      ],
      image: '/work/perfect.webp',
      featured: false,
      testimonial: {
          quote: 'A strategic recruiting platform that combines modern UI, clear messaging, and a strong value proposition to help companies hire top talent efficiently.',
          author: 'MyPerfectHire Team',
          role: 'Talent Acquisition'
      }
  },{
    id: 'fashion-ecommerce-store',
    title: 'Full Stack Fashion E-commerce Store',
    client: 'Fashion Retail Platform',
    category: 'E-commerce / Fashion',
    description: 'A modern full-stack fashion e-commerce platform that delivers a seamless and stylish online shopping experience with dynamic product browsing and secure checkout.',
    challenge: 'Fashion retailers needed a scalable online store that could handle product listings, user authentication, payments, and order management while maintaining a smooth and responsive user experience.',
    solution: 'Built a MERN stack e-commerce application featuring a dynamic React front end, secure Node.js and Express backend, and MongoDB for managing products, users, and transactions. The platform supports filtering, detailed product views, and reliable order processing.',
    results: [
        'Smooth and responsive shopping experience',
        'Secure authentication and payment processing',
        'Efficient order and transaction management',
        'Scalable architecture for future growth'
    ],
    technologies: [
        'MongoDB',
        'Express.js',
        'React',
        'Node.js'
    ],
    image: '/work/fasion.webp',
    featured: false,
    testimonial: {
        quote: 'A well-built fashion e-commerce platform that combines modern design, secure transactions, and a scalable full-stack architecture.',
        author: 'Project Review',
        role: 'E-commerce Development'
    }
},
{
  id: 'eco-agriculture-platform',
  title: 'Eco-Friendly Agriculture & Organic Farming Platform',
  client: 'Organic Agriculture Business',
  category: 'Agriculture / Sustainability',
  description: 'A modern, high-performance web platform for an eco-friendly agriculture business focused on organic farming supplies, sustainable crop management consulting, and educational content.',
  challenge: 'The client needed a fast, SEO-friendly, and mobile-optimized website to showcase services, educate farmers on sustainable practices, and increase inquiries while ensuring smooth performance even on mobile devices used in the field.',
  solution: 'Developed a full-stack application using Next.js App Router with server-side rendering for performance and SEO, Node.js and Express for backend logic, PostgreSQL for structured content storage, and Framer Motion for engaging yet subtle animations.',
  results: [
      'Significantly higher user engagement after launch',
      'Increased lead generation through optimized contact flows',
      'Improved visibility via SEO-optimized pages',
      'Smooth mobile experience for on-field access'
  ],
  technologies: [
      'Next.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Framer Motion'
  ],
  image: '/work/eco.webp',
  featured: false,
  testimonial: {
      quote: 'A beautifully designed and high-performing platform that clearly communicates our mission for sustainable farming while driving real engagement and inquiries.',
      author: 'Client Team',
      role: 'Sustainable Agriculture'
  }
},
{
  id: 'clemson-printing-lab-scheduler',
  title: 'Clemson University Printing Lab Scheduler',
  client: 'Clemson University',
  category: 'Education / Resource Management',
  description: 'An online scheduling system designed to streamline access to Clemson University’s printing labs, enabling students, faculty, and staff to reserve time slots efficiently and reduce wait times.',
  challenge: 'The university needed a centralized, easy-to-use platform to manage high-demand printing resources while ensuring fair access, real-time availability, and minimal administrative overhead.',
  solution: 'Developed a web-based scheduling system with secure university authentication, real-time slot availability, automated notifications, and an admin control panel to manage lab usage and enforce policies.',
  results: [
      'Reduced wait times through advance reservations',
      'Improved utilization of printing lab resources',
      'Simplified administration with centralized controls',
      'Enhanced user experience across all devices'
  ],
  technologies: [
      'Web-Based Scheduling System',
      'User Authentication',
      'Real-Time Data Management',
      'Notification Services'
  ],
  image: '/work/lab.webp',
  featured: false,
  testimonial: {
      quote: 'A reliable and efficient scheduling solution that significantly improved access to our printing labs while reducing administrative complexity.',
      author: 'Clemson University Staff',
      role: 'Printing Lab Administration'
  }
},
{
  id: 'mern-pos-system',
  title: 'Retail Point of Sale (POS) System',
  client: 'Retail Business',
  category: 'Retail / POS',
  description: 'A robust, full-featured Point of Sale (POS) system designed to streamline sales, inventory, and customer management for retail businesses using a modern MERN stack architecture.',
  challenge: 'The client needed to replace manual sales tracking and fragmented inventory management with a secure, real-time system that supports multiple user roles and daily operational reporting.',
  solution: 'Developed a MERN stack POS application with a responsive React frontend, role-based authentication, real-time inventory tracking, sales reporting, barcode scanning, and receipt printing. The backend uses RESTful APIs with Express and Node.js, deployed using Docker and MongoDB Atlas.',
  results: [
      'Automated daily sales and inventory operations',
      'Reduced manual errors and improved data accuracy',
      'Faster checkout with barcode scanning and receipt printing',
      'Improved business efficiency through real-time reporting'
  ],
  technologies: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Redux',
      'Material-UI',
      'Docker',
      'MongoDB Atlas'
  ],
  image: '/work/retail.webp',
  featured: false,
  testimonial: {
      quote: 'A powerful and reliable POS system that significantly improved our daily operations, inventory accuracy, and sales reporting.',
      author: 'Client Team',
      role: 'Retail Operations'
  }
},
{
  id: 'blox-fruit-hub',
  title: 'Blox Fruit Hub: Gaming E-Commerce Platform',
  client: 'Blox Fruit Hub',
  category: 'Gaming / E-commerce',
  description: 'A modern and dynamic gaming e-commerce website designed for selling Roblox in-game items, focusing on fast purchasing, instant delivery, and a highly engaging user experience.',
  challenge: 'Gamers expect instant access to digital items, fast checkout, and a visually immersive interface while maintaining secure and reliable payment processing.',
  solution: 'Designed and developed a dark-themed e-commerce platform with animated visuals, an optimized product grid, and a streamlined checkout flow to ensure fast purchases and immediate digital delivery.',
  results: [
      'Faster purchase flow for in-game items',
      'Improved user engagement with gaming-focused UI',
      'Secure and reliable payment experience',
      'Enhanced conversion through optimized product layout'
  ],
  technologies: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Payment Gateway'
  ],
  image: '/work/blox.webp',
  featured: false,
  testimonial: {
      quote: 'A visually striking and performance-focused gaming store that delivers a smooth purchasing experience for digital items.',
      author: 'Blox Fruit Hub Team',
      role: 'Gaming E-commerce'
  }
},
{
  id: 'powerup-device-rental',
  title: 'PowerUp: Smart Device Rental Website',
  client: 'PowerUp',
  category: 'IoT / Rental / Smart Devices',
  description: 'A clean and modern website designed for PowerUp, a smart power bank rental network based in Cracow, focused on convenience, sustainability, and fast charging solutions.',
  challenge: 'The brand needed a mobile-first website that clearly communicates its value proposition, drives app downloads, supports station partners, and builds user trust through a polished and intuitive interface.',
  solution: 'Designed a sleek, responsive website with strong visual hierarchy, clear app download CTAs, interactive FAQs, and a dedicated partner section. The design emphasizes usability, eco-friendly messaging, and brand consistency.',
  results: [
      'Improved user clarity around rental process',
      'Increased app download engagement',
      'Enhanced brand trust through clean UI',
      'Mobile-first experience optimized for on-the-go users'
  ],
  technologies: [
      'UI/UX Design',
      'Responsive Web Design',
      'Interactive Components',
      'Modern Web Animations'
  ],
  image: '/work/powerup.webp',
  featured: false,
  testimonial: {
      quote: 'A thoughtfully designed website that clearly communicates our mission while making it easy for users and partners to engage with the PowerUp network.',
      author: 'PowerUp Team',
      role: 'Smart Mobility'
  }
},
{
  id: 'deephash-cloud-mining',
  title: 'DeepHash: AI-Powered Cloud Mining Platform',
  client: 'DeepHash',
  category: 'Blockchain / Cloud Mining',
  description: 'A professional AI-powered cloud mining website designed to showcase smart hashpower solutions and eco-friendly global mining farms with a focus on performance, clarity, and trust.',
  challenge: 'Cloud mining platforms must clearly communicate complex concepts like hashpower plans, earnings projections, and sustainability while maintaining user trust and high performance.',
  solution: 'Designed and developed a modern, responsive platform featuring interactive mining plan selection, live earnings tracking, and a clean UI/UX optimized for clarity, speed, and scalability.',
  results: [
      'Improved user understanding of mining plans',
      'Higher engagement through interactive plan selection',
      'Clear presentation of live earnings data',
      'Optimized performance across all devices'
  ],
  technologies: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Data Visualization'
  ],
  image: '/work/deephash.webp',
  featured: false,
  testimonial: {
      quote: 'A sleek and professional platform that clearly communicates our AI-driven mining solutions while delivering an engaging and high-performance user experience.',
      author: 'DeepHash Team',
      role: 'Blockchain & AI Mining'
  }
},
{
  id: 'airnexus-b2b-landing-page',
  title: 'High-Converting B2B Tech Landing Page',
  client: 'AirNexus',
  category: 'B2B / AI / UI-UX Design',
  description: 'A high-converting B2B landing page designed to establish AirNexus as a premium AI-driven technology brand while simplifying complex solutions and driving app downloads and inquiries.',
  challenge: 'AirNexus needed a landing page that could clearly communicate advanced AI technology in a way that felt accessible, futuristic, and trustworthy to B2B decision-makers.',
  solution: 'Designed a futuristic dark-mode UI/UX with electric purple and blue accents, glowing 3D abstract visuals, and a clear content hierarchy. Strong headlines, icon-driven sections, and strategically placed CTAs were used to maximize clarity and conversions.',
  results: [
      'Clear brand positioning in the AI and B2B space',
      'Improved user understanding of complex offerings',
      'Conversion-focused layout with strong CTA visibility',
      'Premium, modern visual identity ready for development'
  ],
  technologies: [
      'Figma',
      'UI/UX Design',
      'Wireframing',
      'High-Fidelity Prototyping'
  ],
  image: '/work/airnexus.webp',
  featured: false,
  testimonial: {
      quote: 'A visually striking and conversion-focused landing page that clearly communicates our innovation and positions AirNexus as a premium AI brand.',
      author: 'AirNexus Team',
      role: 'Product & Marketing'
  }
},{
  id: 'restaurant-menu-platform',
  title: 'Restaurant & Menu Platform: Full Stack Build',
  client: 'Food Service Client',
  category: 'Restaurant / Hospitality',
  description: 'A sophisticated full-stack restaurant and menu platform designed to showcase the menu dynamically, facilitate reservations, and enhance customer engagement with a premium online presence.',
  challenge: 'The client needed a visually rich, responsive website that could dynamically display menus, handle reservations, and provide an engaging online experience without compromising performance.',
  solution: 'Developed a full-stack application using React/Next.js for a fast, responsive front end, Node.js/Express for backend API routes, and PostgreSQL/MongoDB for managing menus, specials, and reservations. Implemented a dynamic CMS for easy menu updates and secure reservation forms with back-end validation.',
  results: [
      'Dynamic menu system with easy content updates',
      'Secure, validated reservation forms',
      'High-performance, responsive website design',
      'Visually engaging dark-theme layout highlighting food photography'
  ],
  technologies: [
      'React.js / Next.js',
      'Node.js',
      'Express.js',
      'PostgreSQL / MongoDB',
      'Full-Stack Development',
      'CMS Integration'
  ],
  image: '/work/restaurant.webp',
  featured: false,
  testimonial: {
      quote: 'A visually stunning and fully functional platform that elevated our online presence while simplifying menu management and reservations.',
      author: 'Client Team',
      role: 'Restaurant Operations'
  }
},
{
  id: 'corporate-agency-website',
  title: 'Corporate Agency Website: Full Stack Development',
  client: 'Corporate Agency',
  category: 'B2B / Agency / Corporate',
  description: 'A high-performance, secure full-stack corporate website developed to establish a premium brand identity, showcase client successes, and improve lead conversion for high-value B2B audiences.',
  challenge: 'The client needed to transform a static website into a dynamic digital hub that clearly communicates credibility, displays team expertise, and generates leads efficiently.',
  solution: 'Built a modern full-stack platform using React/Next.js for SEO-friendly, responsive front-end architecture with Tailwind CSS. Node.js/Express handled secure backend operations, and PostgreSQL/MongoDB managed persistent data. Integrated a dynamic CMS for content updates and secure lead generation forms with CRM integration.',
  results: [
      'Enhanced brand credibility and professional market positioning',
      'Improved lead generation through validated, secure forms',
      'Dynamic CMS enabling instant content updates',
      'Top-tier performance and responsive design across devices'
  ],
  technologies: [
      'React.js / Next.js',
      'Node.js',
      'Express.js',
      'Tailwind CSS',
      'PostgreSQL / MongoDB',
      'CMS Integration'
  ],
  image: '/work/corporate.webp',
  featured: false,
  testimonial: {
      quote: 'A modern, fast, and secure platform that transformed our digital presence and significantly improved our lead conversion and client engagement.',
      author: 'Client Team',
      role: 'Corporate Marketing & Operations'
  }
},
{
  id: 'dynamic-restaurant-website',
  title: 'Dynamic Restaurant Website & Menu Design',
  client: 'Restaurant Client',
  category: 'Restaurant / Hospitality / UI-UX',
  description: 'A visually engaging restaurant website designed to showcase culinary offerings, highlight promotions, and enhance customer interaction with an intuitive and inviting online experience.',
  challenge: 'The client needed a platform that clearly presents menu categories, promotes top-selling dishes, and engages users through content and offers, while maintaining an appealing and professional design.',
  solution: 'Developed a dynamic website with a vibrant hero section, organized menu categories, promotional highlights, and engaging content such as blogs and special offers. The design uses a warm color palette, intuitive navigation, and professional aesthetics to enhance user experience and interaction.',
  results: [
      'Improved visibility of menu offerings and promotions',
      'Increased customer engagement through blogs and special offers',
      'Enhanced online presence with professional and appealing design',
      'User-friendly navigation across all devices'
  ],
  technologies: [
      'React.js / Next.js',
      'UI/UX Design',
      'Responsive Web Design',
      'Interactive Content Sections'
  ],
  image: '/work/dresturant.webp',
  featured: false,
  testimonial: {
      quote: 'A beautifully designed restaurant platform that effectively showcases our menu and engages our customers online.',
      author: 'Client Team',
      role: 'Restaurant Management'
  }
},
{
  id: 'modern-real-estate-website',
  title: 'Modern Real Estate Website Design',
  client: 'Real Estate Client',
  category: 'Real Estate / UI-UX',
  description: 'A contemporary and highly functional real estate website designed to simplify the home-buying journey, connect buyers with ideal properties, and provide a premium online experience.',
  challenge: 'The client needed a platform that showcases properties effectively, guides users through an intuitive search and discovery process, and builds trust with professional and engaging content.',
  solution: 'Designed a sleek, modern interface with captivating hero sections, curated property highlights, and user-centric search. Integrated dynamic content areas for recent articles and market insights, while emphasizing high-quality visuals and a seamless browsing experience.',
  results: [
      'Enhanced property discovery with intuitive browsing and search',
      'Improved user engagement through dynamic content and market insights',
      'Built credibility with trust-focused sections highlighting expertise',
      'Delivered a premium, visually appealing interface across all devices'
  ],
  technologies: [
      'React.js / Next.js',
      'Tailwind CSS',
      'UI/UX Design',
      'Responsive Web Design',
      'Dynamic Content Integration'
  ],
  image: '/work/realstate.webp',
  featured: false,
  testimonial: {
      quote: 'An elegant and highly functional real estate platform that simplifies property discovery and enhances our online presence.',
      author: 'Client Team',
      role: 'Real Estate Marketing'
  }
},
{
  id: 'dynamic-car-dealer-website',
  title: 'Dynamic Car Dealer Website',
  client: 'Car Dealership Client',
  category: 'Automotive / UI-UX / E-commerce',
  description: 'A sleek and robust car dealer website designed to enhance the online vehicle shopping experience, streamline operations, and engage customers from browsing to purchase.',
  challenge: 'The client needed a platform that simplifies vehicle discovery, highlights key inventory, builds trust through transparent pricing and testimonials, and provides interactive tools to assist buyers in decision-making.',
  solution: 'Developed a dynamic website featuring intuitive vehicle browsing (by type or gallery), prominent inventory highlights with key specs and pricing, trust-building sections including financing offers and customer testimonials, interactive tools like a loan calculator, and subscription features for ongoing engagement.',
  results: [
      'Simplified vehicle discovery and tailored browsing experiences',
      'Enhanced customer trust through transparent pricing and testimonials',
      'Increased engagement with interactive tools like loan calculators',
      'Modern, visually appealing design with smooth navigation'
  ],
  technologies: [
      'React.js / Next.js',
      'Tailwind CSS',
      'UI/UX Design',
      'Responsive Web Design',
      'Interactive Components'
  ],
  image: '/work/carrent.webp',
  featured: false,
  testimonial: {
      quote: 'A visually appealing and highly functional platform that improved our online vehicle shopping experience while building trust with customers.',
      author: 'Client Team',
      role: 'Automotive Sales & Marketing'
  }
},
{
  id: 'hatildoo-landing-page',
  title: 'Elegant Home Living Landing Experience',
  client: 'HATILDOO',
  category: 'E-commerce / Furniture / UI-UX',
  description: 'A minimalist and high-impact landing page for HATILDOO, an online furniture store, designed to guide users smoothly from interest to purchase with elegance and clarity.',
  challenge: 'The client wanted a visually striking yet clean landing page that highlights best-selling products, new arrivals, and curated collections while driving conversions through clear calls-to-action.',
  solution: 'Designed a clean and sophisticated landing page featuring a striking hero section, clear promotional messaging, curated product highlights including best-selling items and new arrivals, collection spotlights, and trust-building footer elements. Focused on visual hierarchy and intuitive navigation to enhance user experience and boost conversions.',
  results: [
      'Increased product discovery and visibility of key items',
      'Enhanced user engagement with curated collections',
      'Improved conversion through clear promotional messaging',
      'Professional, calm, and persuasive UI for a premium feel'
  ],
  technologies: [
      'React.js / Next.js',
      'Tailwind CSS',
      'UI/UX Design',
      'Responsive Web Design',
      'Visual Merchandising'
  ],
  image: '/work/hatildo.webp',
  featured: false,
  testimonial: {
      quote: 'A beautifully designed landing page that effectively showcases our furniture collections and converts visitors into confident buyers.',
      author: 'HATILDOO Team',
      role: 'E-commerce & Marketing'
  }
},
{
  "id": "lso-bar-exam-platform",
  "title": "LSO Bar Exam: Professional Exam Preparation Platform",
  "client": "LSO Bar Exam Team",
  "category": "E-Learning / Exam Preparation Platform",
  "description": "A comprehensive online exam preparation platform for the Law Society of Ontario (LSO) Bar Exam. Features secure OTP-based authentication, paid and free exam practice sets, real-time exam attempt tracking, automated payment processing, and comprehensive admin dashboard. The platform provides Barrister and Solicitor exam preparation with multiple question sets, detailed explanations, and progress monitoring.",
  "challenge": "The client needed a secure, scalable exam preparation platform that could handle multiple exam types (Barrister/Solicitor), manage paid and free exam access, track user attempts and progress, process payments securely, and provide comprehensive admin oversight. Key requirements included secure authentication without traditional passwords, exam attempt limitations, cart persistence across sessions, automated email notifications for orders and payments, and a robust admin CMS for managing users, orders, and exam content.",
  "solution": "Built a modern Next.js platform with OTP-based authentication using Redis for secure session management, implemented comprehensive exam management system supporting Barrister and Solicitor exams with Set A and Set B variations, created intelligent cart system with backend persistence that syncs across devices and sessions, integrated Stripe for secure payment processing with webhook handling, developed automated email notification system for order confirmations and payment alerts, implemented exam attempt tracking with attempt limits, built comprehensive admin dashboard for user management, order processing, and exam administration, and created responsive UI with mobile-first design for seamless exam taking experience.",
  "results": [
    "Secure OTP-based authentication with Redis session management",
    "Automated payment processing with Stripe integration",
    "Cart persistence across logout/login sessions",
    "Comprehensive email notification system (order confirmations, admin alerts, payment failures)",
    "Exam attempt tracking with automatic limitation enforcement",
    "Full-featured admin dashboard with user, order, and exam management",
    "Multi-exam type support (Barrister/Solicitor, Set A/B, Paid/Free)",
    "Real-time exam progress tracking and results storage"
  ],
  "technologies": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Prisma ORM",
    "PostgreSQL",
    "Stripe",
    "Redis/Upstash",
    "Nodemailer",
    "Redux Toolkit",
    "Tailwind CSS",
    "Zod",
    "bcryptjs",
    "React Query",
    "Vercel"
  ],

  "image": "/work/lsobar.webp",
  "featured": true,
  "testimonial": {
    "quote": "The platform provides a seamless exam preparation experience. The OTP authentication is secure and user-friendly, and the cart persistence across sessions works perfectly. The admin dashboard makes managing users and orders effortless.",
    "author": "LSO Bar Exam Team",
    "role": "Project Owner"
  }
},
// Script-based projects: built on an existing script and customised for the
// client, not written from scratch. Keep the role and wording honest.
{
  id: 'i24pay-payment-automation',
  title: 'i24Pay: Payment Automation Platform',
  client: 'i24Pay',
  category: 'Fintech / Payment Automation',
  role: 'Design customization',
  description: 'A live payment-automation service for Bangladeshi businesses: automatic bKash, Nagad and bank-transfer verification, payment links, invoices and subscription plans, with plugins for WordPress, WooCommerce and WHMCS.',
  challenge: 'The client had a payment-automation script and needed it to look and feel like their own branded product.',
  solution: 'I customised the design of an existing Laravel script around the i24Pay brand (logo, colour scheme and homepage layout) so the service presents as i24Pay’s own product rather than a stock template.',
  results: [
    'Live at i24pay.com',
    'Automatic payment verification for bKash, Nagad and bank transfers',
    'Payment links, invoices and subscription plans in Bangladeshi taka',
    'Plugins listed for WordPress, WooCommerce, WHMCS, Node.js and PHP'
  ],
  technologies: ['Laravel', 'PHP', 'Bootstrap'],
  image: '/work/i24pay.webp',
  link: 'i24pay.com',
  featured: false
},
{
  id: 'one-newz-express',
  title: 'One Newz Express: Bangla News Portal',
  client: 'One Newz Express',
  category: 'Media / News Portal',
  role: 'Script customization',
  description: 'A live Bangla-language news portal with national, political, international, regional, sports and entertainment sections, video news and a live TV block.',
  challenge: 'The publisher needed a complete Bangla news portal on their own domain, based on an existing news script rather than a custom build.',
  solution: 'I set up and customised an existing Laravel news script for One Newz Express: branding and homepage layout, full Bangla localisation of menus, categories and dates, the category structure, advertising slots and the video and live TV sections, then deployed it on the publisher’s server and domain.',
  results: [
    'Live at onewzx.com',
    'Bangla interface across menus, categories and dates',
    'Category sections, breaking-news ticker and video news',
    'Advertising slots throughout the homepage'
  ],
  technologies: ['Laravel', 'PHP', 'Bootstrap', 'jQuery'],
  image: '/work/onewzx.webp',
  link: 'onewzx.com',
  featured: false
},
{
  id: 'amazonia-roofing',
  title: 'Amazonia Roofing',
  client: 'Amazonia Roofing',
  category: 'WordPress · Construction',
  role: 'WordPress build',
  description: 'A WordPress site for a roofing contractor, built with Elementor. It presents the services, completed roofs, and a way to ask for a quote.',
  challenge: 'The contractor needed a mobile-friendly site that explains the work and gives a visitor a clear way to get in touch.',
  solution: 'I built the site in WordPress with Elementor Pro: a service-focused homepage, a gallery of finished roofs, service-area pages, and a quote request form, with attention to local search and how the pages feel on a phone.',
  results: [
    'Live at amazoniaroofing.com',
    'Elementor layouts for services, gallery and quote requests',
    'Readable on a phone',
    'Set up for local search'
  ],
  technologies: ['WordPress', 'Elementor Pro', 'PHP', 'Custom CSS'],
  image: '/work/wordpress/amazonia.webp',
  featured: false
},
{
  id: 'wp-custom-theme-concept',
  title: 'Custom theme from scratch',
  client: 'Concept build',
  category: 'WordPress · Concept · Custom theme',
  role: 'Concept demonstration',
  description: 'A WordPress theme written from scratch: my own templates, custom post types, and a block editor that matches the front of the site.',
  challenge: 'Page builders are not the only way to build WordPress. This concept shows a theme that owns its markup, its editor, and its speed.',
  solution: 'The concept is a classic theme with a block-based editor, custom post types for work and notes, a small set of templates, and styles that do not depend on a page builder.',
  results: [
    'Theme templates, not a page builder',
    'Custom post types for work and notes',
    'Blocks that match the front of the site',
    'Styles written for the theme'
  ],
  technologies: ['WordPress', 'PHP', 'Gutenberg', 'ACF', 'Sass'],
  image: '/work/wordpress/custom-theme.webp',
  featured: false
},
{
  id: 'wp-booking-plugin-concept',
  title: 'Booking plugin',
  client: 'Concept build',
  category: 'WordPress · Concept · Plugin',
  role: 'Concept demonstration',
  description: 'A WordPress plugin concept for taking appointments: a calendar, a short booking form, and a list of bookings in wp-admin.',
  challenge: 'Booking is a common plugin job. This concept shows the admin, the calendar, and the form a visitor would use.',
  solution: 'The concept covers a weekly calendar, a booking form, email confirmation, and an admin screen that lists upcoming appointments. Payments can sit on Stripe when a visit has a price.',
  results: [
    'Calendar and booking form',
    'Admin list of upcoming appointments',
    'Confirmation email',
    'Optional Stripe payment'
  ],
  technologies: ['WordPress', 'PHP', 'JavaScript', 'MySQL', 'Stripe'],
  image: '/work/wordpress/booking-plugin.webp',
  featured: false
},
{
  id: 'wp-membership-plugin-concept',
  title: 'Membership plugin',
  client: 'Concept build',
  category: 'WordPress · Concept · Plugin',
  role: 'Concept demonstration',
  description: 'A membership plugin concept: plans, a locked area for members, and a simple account page.',
  challenge: 'Membership plugins need a public join flow and a private area. This concept shows both without a made-up community.',
  solution: 'The concept has two plans, a members-only library, an account page, and an admin screen for who is on which plan. Access is a role check, not a third-party lock.',
  results: [
    'Public plans and a join form',
    'Members-only library',
    'Account page',
    'Admin view of plans'
  ],
  technologies: ['WordPress', 'PHP', 'MySQL', 'WooCommerce'],
  image: '/work/wordpress/membership.webp',
  featured: false
},
{
  id: 'wp-lms-plugin-concept',
  title: 'Lessons plugin',
  client: 'Concept build',
  category: 'WordPress · Concept · Plugin',
  role: 'Concept demonstration',
  description: 'An LMS-style plugin concept: courses, lessons, and a place to mark a lesson done.',
  challenge: 'Course plugins are a usual WordPress build. This concept shows the course list, a lesson, and progress without invented student numbers.',
  solution: 'Courses and lessons are custom post types. A lesson page has the reading and a button to mark it complete. The course page lists lessons in order.',
  results: [
    'Courses and ordered lessons',
    'A lesson page with the reading',
    'Mark a lesson complete',
    'A course outline'
  ],
  technologies: ['WordPress', 'PHP', 'Gutenberg', 'MySQL'],
  image: '/work/wordpress/lms.webp',
  featured: false
},
{
  id: 'wp-elementor-restaurant-concept',
  title: 'Restaurant site',
  client: 'Concept build',
  category: 'WordPress · Concept · Elementor',
  role: 'Concept demonstration',
  description: 'An Elementor concept for a restaurant: the menu, the room, and a reservation form.',
  challenge: 'Restaurant sites need the menu and a way to reserve a table above the fold. This concept is that page, built in Elementor.',
  solution: 'The concept is an Elementor layout with a hero, a short menu, photos of the room, and a reservation form. No restaurant name is invented; it is a layout, not a client.',
  results: [
    'Elementor homepage',
    'Menu and room sections',
    'Reservation form',
    'Laid out for a phone'
  ],
  technologies: ['WordPress', 'Elementor Pro', 'PHP', 'Custom CSS'],
  image: '/work/wordpress/elementor-restaurant.webp',
  featured: false
},
{
  id: 'wp-elementor-realestate-concept',
  title: 'Property site',
  client: 'Concept build',
  category: 'WordPress · Concept · Elementor',
  role: 'Concept demonstration',
  description: 'An Elementor concept for property listings: a search, a few homes, and a page for one listing.',
  challenge: 'Property sites are search plus a listing. This concept shows that Elementor layout.',
  solution: 'The concept has a search bar, listing cards, and a single property page with rooms, a gallery, and an enquiry form. The homes are sample listings, not a real agency.',
  results: [
    'Search and listing cards',
    'A single property page',
    'Enquiry form',
    'Elementor sections'
  ],
  technologies: ['WordPress', 'Elementor Pro', 'PHP', 'Custom CSS'],
  image: '/work/wordpress/elementor-realestate.webp',
  featured: false
},
{
  id: 'wp-elementor-agency-concept',
  title: 'Agency site',
  client: 'Concept build',
  category: 'WordPress · Concept · Elementor',
  role: 'Concept demonstration',
  description: 'An Elementor concept for a small studio: services, selected work, and a way to start a project.',
  challenge: 'Agency homepages have to say what the studio does and show work without looking like a template. This is that layout in Elementor.',
  solution: 'The concept is a dark Elementor homepage with services, a work grid, and a short start-a-project form. It is a layout study, not a client studio.',
  results: [
    'Services and selected work',
    'Start-a-project form',
    'Elementor homepage',
    'Custom section styling'
  ],
  technologies: ['WordPress', 'Elementor Pro', 'PHP', 'Custom CSS'],
  image: '/work/wordpress/elementor-agency.webp',
  featured: false
},
{
  id: 'wp-divi-business-concept',
  title: 'Divi service site',
  client: 'Concept build',
  category: 'WordPress · Concept · Divi',
  role: 'Concept demonstration',
  description: 'A Divi concept for a service business: what is offered, how an engagement runs, and a contact section.',
  challenge: 'Divi is a different builder from Elementor. This concept shows a service site built in the Divi builder, with its own modules and spacing.',
  solution: 'The concept uses the Divi builder for a services page, a simple process, and a contact block, with custom CSS on top of the Divi modules.',
  results: [
    'Divi builder layout',
    'Services and process sections',
    'Contact block',
    'Custom CSS on Divi modules'
  ],
  technologies: ['WordPress', 'Divi', 'Divi Builder', 'PHP', 'Custom CSS'],
  image: '/work/wordpress/divi-business.webp',
  featured: false
},
{
  id: 'wp-woocommerce-store-concept',
  title: 'WooCommerce shop',
  client: 'Concept build',
  category: 'WordPress · Concept · WooCommerce',
  role: 'Concept demonstration',
  description: 'A WooCommerce concept: a product grid, a product page, and a cart. Sample goods, not a real store.',
  challenge: 'A shop theme has to make the product the point. This concept is a small WooCommerce catalog and a product page.',
  solution: 'The concept is a WooCommerce catalog with filters, a product page, and a cart. Checkout can use Stripe or PayPal. Nothing here is a live store or a sales figure.',
  results: [
    'Catalog and filters',
    'Product page',
    'Cart',
    'Stripe or PayPal at checkout'
  ],
  technologies: ['WordPress', 'WooCommerce', 'PHP', 'Stripe', 'PayPal'],
  image: '/work/wordpress/woocommerce.webp',
  featured: false
},
{
  id: 'wp-headless-next-concept',
  title: 'Headless WordPress and Next.js',
  client: 'Concept build',
  category: 'WordPress · Concept · Headless',
  role: 'Concept demonstration',
  description: 'A headless concept: WordPress holds the posts, and a Next.js site renders them.',
  challenge: 'Headless WordPress is the editor people already know in front of a React site. This concept shows both halves.',
  solution: 'Editors write in WordPress. The public site is Next.js, reading posts from the WordPress REST API, with a preview of a draft before it is public.',
  results: [
    'Writing stays in WordPress',
    'The public site is Next.js',
    'Posts from the REST API',
    'A draft preview'
  ],
  technologies: ['WordPress', 'Next.js', 'React', 'WP REST API', 'TypeScript'],
  image: '/work/wordpress/headless.webp',
  featured: false
},
{
  id: 'wp-speed-seo-concept',
  title: 'Speed and search pass',
  client: 'Concept build',
  category: 'WordPress · Concept · Speed and SEO',
  role: 'Concept demonstration',
  description: 'A WordPress care concept: images, caching, headings, and the basics search engines need, without a made-up score.',
  challenge: 'Speed and search work is easy to fake with a number. This concept shows the actual checklist instead.',
  solution: 'The pass covers image sizes, a cache, a clean heading outline, a sitemap, and structured data for the pages that need it. The concept is the work, not a before-and-after claim.',
  results: [
    'Image sizes and a cache',
    'Heading outline',
    'Sitemap',
    'Structured data where a page needs it'
  ],
  technologies: ['WordPress', 'PHP', 'Caching', 'Schema', 'Search Console'],
  image: '/work/wordpress/speed-seo.webp',
  featured: false
},
{
  id: 'food-delivery-app-concept',
  title: 'Food delivery',
  client: 'Concept build',
  category: 'Mobile app · Concept · Flutter',
  role: 'Concept demonstration',
  layout: 'phone',
  description: 'A Flutter concept for ordering food: nearby places, a dish, and a bag. No restaurant chain is named.',
  challenge: 'A delivery app is a list, a dish, and a bag. This concept is those screens.',
  solution: 'The concept is a Flutter app with a list of nearby kitchens, a dish page, and a bag. It is a layout, not a live delivery service.',
  results: [
    'Nearby kitchens',
    'A dish page',
    'A bag',
    'Flutter screens'
  ],
  technologies: ['Flutter', 'Dart', 'Provider'],
  image: '/work/mobile/food-delivery.webp',
  featured: false
},
{
  id: 'fitness-tracker-mobile-concept',
  title: 'Fitness tracker',
  client: 'Concept build',
  category: 'Mobile app · Concept · Flutter',
  role: 'Concept demonstration',
  layout: 'phone',
  description: 'A Flutter concept for training: today’s session, a list of movements, and a way to start.',
  challenge: 'Fitness apps are easy to decorate with made-up step counts. This concept shows the session instead.',
  solution: 'The concept is a Flutter screen for the day’s session, the movements in it, and a start button. Progress charts can sit behind that. No health metric is claimed.',
  results: [
    'Today’s session',
    'The movements in it',
    'A start button',
    'Flutter screens'
  ],
  technologies: ['Flutter', 'Dart', 'Firebase'],
  image: '/work/mobile/fitness-tracker.webp',
  featured: false
},
{
  id: 'wallet-app-concept',
  title: 'Wallet',
  client: 'Concept build',
  category: 'Mobile app · Concept · React Native',
  role: 'Concept demonstration',
  layout: 'phone',
  description: 'A React Native concept for a wallet: a card, send, and a short activity list.',
  challenge: 'A wallet has to feel careful. This concept is the card, sending money, and recent activity, without a claimed balance.',
  solution: 'The concept is a React Native app with a card, a send screen, and an activity list. Amounts on the screen are sample UI, not a person’s account.',
  results: [
    'A card',
    'Send',
    'Recent activity',
    'React Native screens'
  ],
  technologies: ['React Native', 'TypeScript', 'Expo'],
  image: '/work/mobile/wallet.webp',
  featured: false
},
{
  id: 'chat-messenger-app-concept',
  title: 'Chat',
  client: 'Concept build',
  category: 'Mobile app · Concept · Flutter',
  role: 'Concept demonstration',
  layout: 'phone',
  description: 'A Flutter concept for messages: a conversation, a composer, and a list of chats.',
  challenge: 'Chat is a thread and a composer. This concept shows that, without invented people.',
  solution: 'The concept is a Flutter thread with a composer and a list of conversations behind it. Messages on the screen are sample lines, not a real chat.',
  results: [
    'A conversation',
    'A composer',
    'A list of chats',
    'Flutter screens'
  ],
  technologies: ['Flutter', 'Dart', 'Firebase'],
  image: '/work/mobile/chat-app.webp',
  featured: false
},
{
  id: 'shop-app-concept',
  title: 'Shop',
  client: 'Concept build',
  category: 'Mobile app · Concept · React Native',
  role: 'Concept demonstration',
  layout: 'phone',
  description: 'A React Native concept for a shop: a product, a size, and add to bag.',
  challenge: 'Commerce apps are a product and a bag. This concept is that screen, with sample goods.',
  solution: 'The concept is a React Native product page with photos, a size, and add to bag. The goods are samples, not a catalog I sell.',
  results: [
    'A product page',
    'Size choice',
    'Add to bag',
    'React Native screens'
  ],
  technologies: ['React Native', 'TypeScript', 'Expo'],
  image: '/work/mobile/shop.webp',
  featured: false
},
{
  id: 'booking-app-concept',
  title: 'Booking',
  client: 'Concept build',
  category: 'Mobile app · Concept · Flutter',
  role: 'Concept demonstration',
  layout: 'phone',
  description: 'A Flutter concept for booking a time: a week, open slots, and a confirm button.',
  challenge: 'Booking on a phone is a calendar you can tap. This concept is that screen.',
  solution: 'The concept is a Flutter week view, open slots, and a confirm step. It is the same idea as the WordPress booking plugin, on a phone.',
  results: [
    'A week view',
    'Open slots',
    'Confirm',
    'Flutter screens'
  ],
  technologies: ['Flutter', 'Dart'],
  image: '/work/mobile/booking.webp',
  featured: false
},
{
  id: 'delivery-driver-app-concept',
  title: 'Driver',
  client: 'Concept build',
  category: 'Mobile app · Concept · React Native',
  role: 'Concept demonstration',
  layout: 'phone',
  description: 'A React Native concept for a ride or delivery driver: the next stop, a map, and picked up or dropped off.',
  challenge: 'The driver app is the other side of delivery. This concept is the next stop, not a customer menu.',
  solution: 'The concept is a React Native screen with the next stop, a map, and actions for picked up and dropped off. No fleet or city is named.',
  results: [
    'The next stop',
    'A map',
    'Picked up and dropped off',
    'React Native screens'
  ],
  technologies: ['React Native', 'TypeScript', 'Maps'],
  image: '/work/mobile/delivery-app.webp',
  featured: false
},
{
  id: 'healthcare-app-concept',
  title: 'Visits',
  client: 'Concept build',
  category: 'Mobile app · Concept · Flutter',
  role: 'Concept demonstration',
  layout: 'phone',
  description: 'A Flutter concept for healthcare visits: today’s list and a check-in. No patient names.',
  challenge: 'A clinic app is a list of visits and a way to check in. This concept stops there.',
  solution: 'The concept is a Flutter list of today’s visits and a check-in action. Visits are labeled by time of day, not by a person.',
  results: [
    'Today’s visits',
    'Check in',
    'No patient names on the screen',
    'Flutter screens'
  ],
  technologies: ['Flutter', 'Dart'],
  image: '/work/mobile/healthcare.webp',
  featured: false
},
{
  id: 'python-fastapi-backend-concept',
  title: 'FastAPI Microservices Backend',
  client: 'Concept Build',
  category: 'Python / Backend API',
  role: 'Concept demonstration',
  description: 'A high-performance REST API built with FastAPI featuring authentication, database integration, background tasks, and comprehensive API documentation.',
  challenge: 'Showcase expertise in modern Python backend development with async operations, database ORMs, and production-ready API design.',
  solution: 'Built a scalable FastAPI backend with JWT authentication, SQLAlchemy ORM with PostgreSQL, Celery for background tasks, Redis caching, Pydantic validation, automatic OpenAPI documentation, Docker containerization, and comprehensive test coverage.',
  results: [
    'High-performance async REST API',
    'JWT authentication and authorization',
    'Background task processing with Celery',
    'Redis caching layer',
    'Automatic API documentation',
    'Docker containerization'
  ],
  technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'Pytest'],
  image: '/work/python/fastapi-backend.webp',
  featured: false
},
{
  id: 'django-ai-platform-concept',
  title: 'Django AI Analytics Platform',
  client: 'Concept Build',
  category: 'Python / AI & Machine Learning',
  role: 'Concept demonstration',
  description: 'An AI-powered analytics platform built with Django featuring machine learning model integration, data visualization, automated reporting, and predictive analytics.',
  challenge: 'Demonstrate capability to integrate machine learning models into production web applications with Django, including data processing pipelines and real-time predictions.',
  solution: 'Developed a Django application integrating scikit-learn and TensorFlow models for predictive analytics, Pandas for data processing, Celery for async ML tasks, Chart.js and Plotly for visualizations, REST API for model serving, and admin dashboard for model management.',
  results: [
    'ML model integration with Django',
    'Real-time prediction API endpoints',
    'Automated data processing pipelines',
    'Interactive data visualizations',
    'Admin dashboard for model management',
    'Scheduled automated reports'
  ],
  technologies: ['Python', 'Django', 'TensorFlow', 'scikit-learn', 'Pandas', 'Celery', 'PostgreSQL', 'Redis'],
  image: '/work/python/django-ai.webp',
  featured: false
},
{
  id: 'python-automation-suite-concept',
  title: 'Python Automation Suite',
  client: 'Concept Build',
  category: 'Python / Automation',
  role: 'Concept demonstration',
  description: 'A comprehensive automation toolkit built with Python for web scraping, data extraction, report generation, and task scheduling.',
  challenge: 'Showcase Python automation capabilities including web scraping, API integration, data processing, and scheduled task execution.',
  solution: 'Created an automation suite using Python with Beautiful Soup and Selenium for web scraping, Pandas for data processing, ReportLab for PDF generation, APScheduler for task scheduling, email automation, and a web dashboard for monitoring and configuration.',
  results: [
    'Automated web scraping and data extraction',
    'Scheduled task execution',
    'Automated report generation (PDF/Excel)',
    'Email notifications and alerts',
    'Web dashboard for monitoring',
    'API integration with multiple services'
  ],
  technologies: ['Python', 'Selenium', 'Beautiful Soup', 'Pandas', 'APScheduler', 'Flask', 'ReportLab'],
  image: '/work/python/automation.webp',
  featured: false
},
{
  id: 'java-spring-boot-api-concept',
  title: 'Spring Boot Enterprise API',
  client: 'Concept Build',
  category: 'Java / Backend API',
  role: 'Concept demonstration',
  description: 'An enterprise-grade REST API built with Spring Boot featuring comprehensive security, microservices architecture, and cloud deployment.',
  challenge: 'Demonstrate Java Spring Boot expertise with modern practices including Spring Security, JPA, microservices patterns, and cloud-native deployment.',
  solution: 'Developed a Spring Boot application with Spring Security for authentication/authorization, Spring Data JPA with PostgreSQL, RESTful API design, service layer architecture, exception handling, logging with SLF4J, Swagger documentation, and Docker deployment.',
  results: [
    'Production-ready Spring Boot API',
    'JWT authentication with Spring Security',
    'JPA/Hibernate data layer',
    'Comprehensive API documentation',
    'Exception handling and validation',
    'Docker containerization'
  ],
  technologies: ['Java', 'Spring Boot', 'Spring Security', 'JPA', 'PostgreSQL', 'Maven', 'Docker', 'Swagger'],
  image: '/work/java/spring-api.webp',
  featured: false
},
{
  id: 'java-ecommerce-backend-concept',
  title: 'Java E-Commerce Backend',
  client: 'Concept Build',
  category: 'Java / E-Commerce',
  role: 'Concept demonstration',
  description: 'A scalable e-commerce backend system built with Java Spring Boot featuring product management, order processing, payment integration, and inventory tracking.',
  challenge: 'Showcase ability to build complex e-commerce systems with Java including transaction management, payment processing, and inventory synchronization.',
  solution: 'Built a comprehensive e-commerce backend using Spring Boot with product catalog management, shopping cart system, order processing workflow, Stripe payment integration, inventory tracking with real-time updates, email notifications, and admin API for management.',
  results: [
    'Complete e-commerce backend system',
    'Product catalog and inventory management',
    'Order processing and payment integration',
    'Real-time inventory synchronization',
    'Admin dashboard API',
    'Automated email notifications'
  ],
  technologies: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'Stripe API', 'Redis', 'RabbitMQ', 'Docker'],
  image: '/work/java/ecommerce-backend.webp',
  featured: false
}
];
