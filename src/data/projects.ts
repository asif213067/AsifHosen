import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "abarbazar",
    title: "AbarBazar",
    kind: "Full-stack pre-owned marketplace platform",
    short:
      "A modern Bangladesh-based marketplace connecting buyers and sellers to discover, buy, and sell pre-owned products through secure authentication, product management, online payments, and AI-powered assistance.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Better Auth",
      "JWT",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Motion",
      "Recharts",
      "Stripe",
      "SSLCommerz",
      "Google Gemini AI",
      "ImgBB",
      "ImageKit",
    ],
    screenshots: [
      "/images/projects/abarbazar-1.png",
      "/images/projects/abarbazar-2.png",
      "/images/projects/abarbazar-3.png",
    ],
    description: [
      "AbarBazar is a full-stack pre-owned marketplace connecting buyers and sellers across Bangladesh. Users can discover products, manage listings, place orders, and track purchases through dedicated dashboards.",
      "Built with Next.js, Express, and MongoDB, the platform features Better Auth, role-based access, Stripe and SSLCommerz payments, notifications, and a Gemini-powered AI shopping assistant.",
    ],
    highlights: [
      "Buyer, seller, and admin dashboards with role-based access control",
      "Product listings, advanced search, filtering, and order management",
      "Stripe and SSLCommerz payment integrations with refund request management",
      "Gemini-powered AI shopping assistant and real-time in-app notifications",
    ],
    liveUrl: "https://abarbazar-by-asif.vercel.app/",
    githubUrl: "https://github.com/asif213067/AbarBazar-Client",
  },
  {
    id: "hireloop",
    title: "HireLoop",
    kind: "Full-stack job recruitment platform",
    short:
      "A modern job platform connecting job seekers, recruiters, and administrators with seamless job discovery, recruitment, application tracking, and subscription management.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Tailwind CSS",
      "TanStack Query",
      "Motion",
    ],
    screenshots: [
      "/images/projects/hireloop-1.png",
      "/images/projects/hireloop-2.png",
      "/images/projects/hireloop-3.png",
    ],
    description: [
      "HireLoop is a full-stack job recruitment platform designed to connect job seekers with employers through a streamlined hiring experience. Job seekers can explore opportunities, search and filter listings, apply for jobs, manage their profiles, and track application progress. Recruiters can manage company profiles, publish job openings, review applications, and manage candidates, while administrators oversee users, companies, jobs, subscriptions, and platform activity.",
      "The Next.js client integrates with a Node.js and Express backend powered by MongoDB. Better Auth handles authentication, while server-side role-based authorization protects private resources and dashboard operations. The platform also includes Stripe-powered subscription payments, a notification system, application management, and client-side caching with TanStack Query for a faster and smoother user experience.",
    ],
    highlights: [
      "Job search with filtering, sorting, and pagination",
      "Dedicated dashboards for job seekers, recruiters, and administrators",
      "Job application workflow with status tracking and candidate management",
      "Recruiter company profiles and job posting management",
      "Authentication and role-based authorization with Better Auth",
      "Stripe subscription and payment integration",
      "Notification system for application updates and platform activity",
      "Client-side data caching with TanStack Query for improved performance",
    ],
    liveUrl: "https://hireloop-by-asif.vercel.app",
    githubUrl: "https://github.com/asif213067/Hireloop-Client",
  },
  {
    id: "pizzahub",
    title: "PizzaHub",
    kind: "Pizza ordering and delivery platform",
    short:
      "Browse local pizza shops, order with a delivery date, and manage everything from role-based dashboards.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Express",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Tailwind CSS",
      "Motion",
    ],
    screenshots: [
      "/images/projects/pizzahub-1.png",
      "/images/projects/pizzahub-2.png",
      "/images/projects/pizzahub-3.png",
    ],
    description: [
      "PizzaHub connects hungry customers with local pizza shops. Customers can search and filter the menu, place orders with a delivery date and address, and track each order. Vendors publish menu items and accept or reject incoming orders, and admins review items and manage users.",
      "The Next.js client uses Better Auth for sign-in, including Google. It talks to an Express and MongoDB server that verifies a JWT and the user's role on every private request. Vendors upgrade to Premium through Stripe Checkout, and Premium turns on only after a verified Stripe webhook.",
    ],
    highlights: [
      "Search, filter, and sort menu items by name, category, location, and price",
      "Separate dashboards for customers, vendors, and admins, with server-side role checks",
      "Order flow with delivery date, address, and accept, reject, or cancel statuses",
      "Vendor Premium subscriptions with Stripe Checkout and webhooks",
    ],
    liveUrl: "https://pizzahub-by-asif.vercel.app",
    githubUrl: "https://github.com/asif213067/Pizzahub-Client",
  },
  {
    id: "togetherwe",
    title: "TogetherWe",
    kind: "Community events platform",
    short:
      "Find, create, and join social development events in your community.",
    technologies: [
      "Next.js",
      "Express",
      "MongoDB",
      "TypeScript",
      "Tailwind CSS",
    ],
    screenshots: [
      "/images/projects/togetherwe-1.png",
      "/images/projects/togetherwe-2.png",
      "/images/projects/togetherwe-3.png",
    ],
    description: [
      "TogetherWe connects volunteers with local social development events. People can browse upcoming events, create their own, and join with one click.",
      "The Next.js client talks to an Express and MongoDB server, with secure login and a simple flow for managing events.",
    ],
    highlights: [
      "Browse and search community events",
      "Create and manage your own events",
      "Join events with one click",
    ],
    liveUrl: "https://togetherwe-client-by-asif.vercel.app",
    githubUrl: "https://github.com/asif213067/TogetherWe-Client",
  },
  {
    id: "bazardor",
    title: "BazarDor",
    kind: "Market Price Comparison Platform",

    short:
      "A Bengali-language market price tracking platform that helps users explore daily product prices, compare market rates, and monitor price changes across Bangladesh.",

    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],

    screenshots: [
      "/images/projects/bazardor-1.png",
      "/images/projects/bazardor-2.png",
      "/images/projects/bazardor-3.png",
    ],

    description: [
      "BazarDor is a modern Bengali-language platform that helps users track daily market prices, compare product costs across Bangladesh, and discover price fluctuations through a clean, responsive interface.",
    ],

    highlights: [
      "Real-time API-powered market price tracking",
      "Daily price comparison across Bangladesh",
      "Product categorization and market-wise pricing",
    ],

    liveUrl: "https://bazar-dor-by-asif.vercel.app",
    githubUrl: "https://github.com/asif213067/Bazar-Dor",
  },
  // {
  //   id: "dreamplace",
  //   title: "DreamPlace",
  //   kind: "Travel booking app",
  //   short: "Browse destinations and add new travel packages.",
  //   technologies: ["Next.js", "React", "Tailwind CSS", "shadcn/ui"],
  //   screenshots: [
  //     "/images/projects/dreamplace1.png",
  //     "/images/projects/dreamplace2.png",
  //   ],
  //   description: [
  //     "DreamPlace lets visitors explore destinations and lets admins add new travel packages through a clean form.",
  //   ],
  //   highlights: [
  //     "Destination cards for browsing",
  //     "Add destination form for new travel packages",
  //     "Responsive layout on every screen size",
  //   ],
  //   liveUrl: "https://example.com",
  //   githubUrl: "https://github.com/your-username/dreamplace",
  // },
  {
    id: "fitlog",
    title: "FitLog",
    kind: "Fitness library",
    short:
      "FitLog is designed as a simple workout companion where users can discover exercises and organize their workouts in one place.",
    technologies: ["Next.js", "TypeScript", "REST API", "Tailwind CSS"],
    screenshots: [
      "/images/projects/fitlog-1.png",
      "/images/projects/fitlog-2.png",
      "/images/projects/fitlog-3.png",
    ],
    description: [
      "FitLog is a modern workout library and workout-planning web application built with Next.js. It allows users to explore workouts, view detailed exercise information, build a daily workout plan, save exercises for later, and track basic workout statistics.",

      "The application focuses on a clean, dark, fitness-oriented interface with responsive layouts for mobile, tablet, and desktop devices.",
    ],
    highlights: [
      "Browse and explore a complete workout library",
      "Add exercises to Today's Plan and save workouts for later",
      "Search workouts by name, muscle group, or tags",
    ],
    liveUrl: "https://fit-log-by-asif.vercel.app",
    githubUrl: "https://github.com/asif213067/Fit-Log",
  },
];
