import type { FaqItem } from "@/data/faq";

export type ProjectCategory =
  | "Health & Fitness"
  | "E-commerce"
  | "Entertainment"
  | "Games"
  | "AI & Analytics";

export type ProjectFeature = {
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  title: string;
  /** Search-friendly alternate name used in schema */
  alternateName?: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: ProjectCategory;
  /** Desktop screenshot (1440×900) */
  image: string;
  /** Phone screenshot (390×844) */
  mobileImage?: string;
  technologies: string[];
  problem: string;
  solution: string;
  features: ProjectFeature[];
  /** Verifiable facts only — taken from the live product */
  highlights: string[];
  live: string;
  github?: string;
  featured?: boolean;
  free?: boolean;
  status: "Live" | "Beta";
  /** Responsible-use notice shown on the workspace page */
  notice?: string;
  gradient: string;
  accent: string;
  keywords: string[];
  schemaCategory: string;
  faqs: FaqItem[];
};

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Health & Fitness",
  "E-commerce",
  "Entertainment",
  "Games",
  "AI & Analytics",
];

export const projects: Project[] = [
  {
    slug: "repforge-nigeria",
    title: "RepForge Nigeria",
    alternateName: "RepForge Nigeria Free Fitness App",
    tagline: "A free-first fitness app built for real life in Nigeria",
    description:
      "Free fitness app with a 15-exercise guide, Nigerian nutrition ideas, a workout timer with spoken reminders and private progress tracking.",
    longDescription:
      "RepForge Nigeria is a free-first fitness app created by founder Idowu Elijah Oluwasegun in Lagos, Nigeria. It helps adults 18+ train at home or in the gym with clear exercise demos, a body map of the muscles each move trains, Nigerian nutrition ideas that fit local budgets, a workout timer with scheduled spoken reminders, and honest progress tracking. Visitors can explore as a guest and sign in later to unlock their dashboard, alerts and saved progress.",
    category: "Health & Fitness",
    image: "/projects/repforge.png",
    mobileImage: "/projects/repforge-mobile.png",
    technologies: ["Next.js", "React", "Vercel", "SEO"],
    problem:
      "Life in Nigeria is not always easy — long days, stress and unhealthy habits. Many people want to get fit but feel a gym membership or confusing fitness jargon is a barrier to even starting.",
    solution:
      "RepForge removes the barriers: simple exercise guidance for home or gym, Nigeria-aware nutrition, a reliable timer and honest progress tracking — all free-first, with a guest mode so nobody has to sign up before they explore.",
    features: [
      {
        title: "15-exercise guide",
        description:
          "Every exercise includes benefits, step-by-step instructions and a body map showing which muscles you train.",
      },
      {
        title: "Nigerian nutrition",
        description:
          "Local plates, budget protein ideas and consistency stories designed for real life in Nigeria.",
      },
      {
        title: "Workout timer + coach voice",
        description:
          "Schedule start and end times, get spoken reminders from the OLUWASEGUN coach voice, and silence alerts at any time.",
      },
      {
        title: "Progress tracking",
        description:
          "Log sessions and review weekly activity and streaks privately as you train.",
      },
      {
        title: "Guest-first access",
        description:
          "Browse everything as a guest, then sign in to unlock the personal dashboard, reminders and saved progress.",
      },
      {
        title: "Book a live call",
        description:
          "Visitors can book a 20-minute live session with the founder on selected days over Zoom or Google Meet.",
      },
    ],
    highlights: ["15 guided exercises", "Free-first for adults 18+", "Built in Lagos, Nigeria"],
    live: "https://oluwasegun-reforge.vercel.app/",
    featured: true,
    free: true,
    status: "Live",
    notice: "Beginner guidance only — not medical advice.",
    gradient: "from-emerald-500/30 to-violet-600/20",
    accent: "#34d399",
    keywords: [
      "RepForge Nigeria",
      "free fitness app Nigeria",
      "Nigerian workout app",
      "home workout Nigeria",
      "Nigerian nutrition plan",
      "Idowu Elijah Oluwasegun fitness app",
    ],
    schemaCategory: "HealthApplication",
    faqs: [
      {
        question: "What is RepForge Nigeria?",
        answer:
          "RepForge Nigeria is a free-first fitness app built by Idowu Elijah Oluwasegun in Lagos, Nigeria. It offers a 15-exercise guide, Nigerian nutrition ideas, a workout timer with spoken reminders and private progress tracking.",
      },
      {
        question: "Is RepForge Nigeria the same as Reforge.com?",
        answer:
          "No. RepForge Nigeria by Idowu Elijah Oluwasegun is a fitness app. It is not related to Reforge.com (product courses) or other apps that use a similar name.",
      },
      {
        question: "Do I have to pay or sign up to use RepForge?",
        answer:
          "No. Core tools are free-first and you can explore as a guest. Signing in unlocks the personal dashboard, reminders and saved progress.",
      },
    ],
  },
  {
    slug: "oluwasegun-clothing-hub",
    title: "Oluwasegun Clothing Hub",
    alternateName: "Oluwasegun Clothing Hub — Streetwear E-commerce Store",
    tagline: "A premium streetwear e-commerce experience",
    description:
      "Full clothing store — men's, kids' and streetwear categories with real product photography, USD pricing and a conversion-focused shop flow.",
    longDescription:
      "Designed and built Oluwasegun Clothing Hub from the ground up — a premium clothing store with category worlds (Men, Kids, Streetwear), curated style edits, auto-sliding product rails, promo-code integration and a boutique feel that rivals top fashion sites. Every listing uses real rack photography and clear USD pricing, deployed live on Vercel.",
    category: "E-commerce",
    image: "/projects/oluwasegun-clothing-hub.jpg",
    mobileImage: "/projects/oluwasegun-clothing-hub-mobile.png",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    problem:
      "Small fashion brands often sell through chat and social media, with no proper storefront that shows products clearly or builds trust with first-time buyers.",
    solution:
      "A dedicated online store with clear category worlds, real product photography, simple pricing and promotions — so visitors can browse like a boutique and buy with confidence.",
    features: [
      {
        title: "Category worlds",
        description: "Separate Men, Kids and Streetwear experiences with curated style edits.",
      },
      {
        title: "Product rails",
        description: "Auto-sliding rails that surface new and trending drops without extra clicks.",
      },
      {
        title: "Real inventory photos",
        description: "Every listing uses real rack photography with clear USD pricing.",
      },
      {
        title: "Promo codes",
        description: "Promo-code integration for launch offers and campaigns.",
      },
    ],
    highlights: ["80+ products live", "3 shop categories", "Live production site"],
    live: "https://oluwasegun-clothing-hub-h1n7.vercel.app/",
    featured: true,
    status: "Live",
    gradient: "from-violet-600/30 to-fuchsia-500/20",
    accent: "#c084fc",
    keywords: [
      "Oluwasegun Clothing Hub",
      "streetwear store Nigeria",
      "e-commerce website developer Nigeria",
      "clothing store website",
    ],
    schemaCategory: "ShoppingApplication",
    faqs: [
      {
        question: "What is Oluwasegun Clothing Hub?",
        answer:
          "Oluwasegun Clothing Hub is a streetwear and clothing e-commerce store designed and built by Idowu Elijah Oluwasegun, with Men, Kids and Streetwear categories and real product photography.",
      },
      {
        question: "Can you build an online store like this for my brand?",
        answer:
          "Yes. Idowu Elijah Oluwasegun builds custom e-commerce stores with Next.js and can launch most stores in 2–4 weeks.",
      },
    ],
  },
  {
    slug: "cineverse-stream",
    title: "CineVerse",
    alternateName: "CineVerse — Movie & TV Discovery",
    tagline: "A cinematic, streaming-style movie discovery experience",
    description:
      "Streaming-style movie and TV discovery app with a hero spotlight, Top 10 Today, Now Playing rails and a dedicated Nollywood row.",
    longDescription:
      "CineVerse is a streaming-style discovery interface for movies and TV. It features a full-bleed hero spotlight, a ranked Top 10 Today row, Now Playing rails with ratings and release years, a dedicated Nollywood row for Nigerian cinema, keyboard-friendly search and a My List area — designed to feel like a premium streaming platform.",
    category: "Entertainment",
    image: "/projects/cineverse-stream.png",
    mobileImage: "/projects/cineverse-stream-mobile.png",
    technologies: ["React", "Tailwind CSS", "Movie data API", "Vercel"],
    problem:
      "Movie discovery is scattered across apps, and Nigerian cinema is rarely treated as a first-class category.",
    solution:
      "One clean discovery experience that puts trending titles, new releases and Nollywood side by side, with ratings and release years visible at a glance.",
    features: [
      {
        title: "Hero spotlight",
        description: "A full-bleed featured title with synopsis, rating and year, and a carousel indicator.",
      },
      {
        title: "Top 10 Today",
        description: "A ranked row of the day's most popular titles with rating badges.",
      },
      {
        title: "Now Playing rails",
        description: "Horizontally scrolling rails with posters, ratings and release years.",
      },
      {
        title: "Nollywood row",
        description: "A dedicated row celebrating Nigerian movies.",
      },
      {
        title: "Search & My List",
        description: "Instant search with a keyboard shortcut, plus Movies, TV Shows and My List navigation.",
      },
    ],
    highlights: ["Top 10 Today ranking", "Dedicated Nollywood row", "Streaming-style UI"],
    live: "https://cineverse-stream.vercel.app/",
    featured: true,
    status: "Live",
    gradient: "from-orange-500/30 to-red-600/20",
    accent: "#fb923c",
    keywords: [
      "CineVerse",
      "movie discovery app",
      "Nollywood movies app",
      "streaming UI design",
      "movie website developer Nigeria",
    ],
    schemaCategory: "EntertainmentApplication",
    faqs: [
      {
        question: "What is CineVerse?",
        answer:
          "CineVerse is a streaming-style movie and TV discovery app built by Idowu Elijah Oluwasegun, featuring Top 10 Today, Now Playing rails and a dedicated Nollywood row.",
      },
    ],
  },
  {
    slug: "shadow-heist",
    title: "Shadow Heist",
    alternateName: "Shadow Heist — Free Cyberpunk Stealth Game",
    tagline: "A free cyberpunk stealth game you can play in your browser",
    description:
      "Free cyberpunk stealth game created from start to finish by Idowu Elijah Oluwasegun — play the browser stealth campaign online, no download.",
    longDescription:
      "Shadow Heist is a free cyberpunk stealth game created from start to finish by Idowu Elijah Oluwasegun, full stack developer and independent game creator. Players sneak through a neon-lit stealth campaign directly in the browser — no download or install — wrapped in a cinematic 'secure link' boot sequence and a dark cyberpunk interface.",
    category: "Games",
    image: "/projects/shadow-heist.png",
    mobileImage: "/projects/shadow-heist-mobile.png",
    technologies: ["JavaScript", "Vercel", "SEO"],
    problem:
      "Most stealth games need a download, a console or a launcher, which keeps casual players from ever trying them.",
    solution:
      "A browser-based stealth campaign that loads instantly from a link, so anyone can play on desktop or mobile with nothing to install.",
    features: [
      {
        title: "Play in the browser",
        description: "No download or install — open the link and play.",
      },
      {
        title: "Cyberpunk stealth campaign",
        description: "A neon, high-tension stealth experience in a dark futuristic setting.",
      },
      {
        title: "Cinematic boot sequence",
        description: "A 'secure link' loading screen with a progress bar sets the tone before play.",
      },
      {
        title: "One-developer build",
        description: "Designed, built and shipped end-to-end by a single full stack developer.",
      },
    ],
    highlights: ["Free to play", "No download", "Created end-to-end by one developer"],
    live: "https://shadow-heist-orpin.vercel.app/",
    featured: true,
    free: true,
    status: "Live",
    gradient: "from-cyan-500/30 to-violet-700/30",
    accent: "#22d3ee",
    keywords: [
      "Shadow Heist",
      "free cyberpunk stealth game",
      "browser stealth game",
      "indie game developer Nigeria",
      "Idowu Elijah Oluwasegun game",
    ],
    schemaCategory: "GameApplication",
    faqs: [
      {
        question: "Who made Shadow Heist?",
        answer:
          "Shadow Heist was created from start to finish by Idowu Elijah Oluwasegun, a full stack developer and independent game creator from Nigeria.",
      },
      {
        question: "Is Shadow Heist free?",
        answer: "Yes. Shadow Heist is a free cyberpunk stealth game that runs in your browser — no download required.",
      },
    ],
  },
  {
    slug: "plo6-edge-engine",
    title: "PLO6 Edge Engine",
    alternateName: "PLO6 Edge Engine — Real-Time Decision Intelligence",
    tagline: "Structured decision intelligence for six-card Omaha",
    description:
      "Real-time decision-support dashboard for PLO6 with hand, board and game-context inputs, a recommended action, an EV estimate in big blinds and a confidence meter.",
    longDescription:
      "PLO6 Edge Engine is a decision-intelligence dashboard for high-level six-card Pot-Limit Omaha study. Users pick up to six hole cards and the flop, turn and river from a compact card grid, set the game context (position, stack depth, pot size and number of players), or load a preset spot — and receive a recommended action, an EV estimate in big blinds, a confidence level and written analysis notes.",
    category: "AI & Analytics",
    image: "/projects/plo-edge.png",
    mobileImage: "/projects/plo-edge-mobile.png",
    technologies: ["Next.js", "React", "TypeScript", "Decision engine logic", "Vercel"],
    problem:
      "PLO6 hands have enormous combinatorial complexity, which makes structured, repeatable decision support hard to do by hand.",
    solution:
      "A fast input surface — card grids, presets and game-context controls — feeding an engine that returns a clear recommended action, EV estimate and confidence, with an honest 'incomplete hand' state when there isn't enough information.",
    features: [
      {
        title: "Spot presets",
        description: "One-click presets such as BTN vs BB wet flop, multiway turn decisions and deep-stack river spots.",
      },
      {
        title: "Fast card selection",
        description: "Four-suit rank grids for the six-card hand, flop, turn and river with live selection counts.",
      },
      {
        title: "Game context controls",
        description: "Position, stack depth in big blinds, pot size and players in hand.",
      },
      {
        title: "Decision output",
        description: "Recommended action, EV estimate in BB, a confidence meter and written analysis.",
      },
      {
        title: "Honest empty states",
        description: "The engine asks for more cards instead of guessing when a hand is incomplete.",
      },
    ],
    highlights: ["6-card PLO hand input", "EV estimate in BB", "Confidence meter"],
    live: "https://plo-edge.vercel.app/",
    featured: true,
    status: "Live",
    notice:
      "Decision-support and study software. Always follow the rules of any poker site or game you play on.",
    gradient: "from-sky-500/25 to-indigo-700/30",
    accent: "#60a5fa",
    keywords: [
      "PLO6 Edge Engine",
      "PLO6 decision tool",
      "poker analysis dashboard",
      "decision intelligence app",
      "Idowu Elijah Oluwasegun poker",
    ],
    schemaCategory: "UtilitiesApplication",
    faqs: [
      {
        question: "What is PLO6 Edge Engine?",
        answer:
          "PLO6 Edge Engine is a decision-support dashboard for six-card Pot-Limit Omaha, built by Idowu Elijah Oluwasegun. It returns a recommended action, an EV estimate in big blinds and a confidence level for the spot you enter.",
      },
    ],
  },
  {
    slug: "ace-navigator-pokerai",
    title: "Ace Navigator (PokerAI)",
    alternateName: "PokerAI — GTO Decision Engine",
    tagline: "A GTO-based adaptive strategy dashboard",
    description:
      "PokerAI dashboard with scenario inputs for position, stack size, pot type, board texture and action facing, plus a debug mode and analysis panel.",
    longDescription:
      "Ace Navigator, branded PokerAI, is a GTO-based adaptive strategy dashboard. A scenario panel lets users choose position, stack size (10–100bb), pot type, board texture and the action they are facing, then analyze the spot. The app shell includes a sidebar with Dashboard, Performance, Coverage Map, Settings and About views, a debug toggle and a live version indicator.",
    category: "AI & Analytics",
    image: "/projects/ace-navigator.png",
    mobileImage: "/projects/ace-navigator-mobile.png",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    problem:
      "Strategy tools are often cluttered spreadsheets or paywalled solvers that are slow to set up for a quick scenario check.",
    solution:
      "A focused dashboard where a scenario takes seconds to configure and a dedicated results area shows the analysis, with a debug mode for transparency.",
    features: [
      {
        title: "Scenario input panel",
        description: "Position, stack-size slider (10–100bb), pot type, board texture and action facing.",
      },
      {
        title: "One-click analysis",
        description: "An Analyze Scenario action with a clear 'awaiting analysis' state.",
      },
      {
        title: "Multi-view app shell",
        description: "Dashboard, Performance, Coverage Map, Settings and About System views.",
      },
      {
        title: "Debug mode",
        description: "A debug switch for inspecting how a result was produced.",
      },
    ],
    highlights: ["Stack slider 10–100bb", "5-view dashboard shell", "v1.0 beta"],
    live: "https://ace-navigator.vercel.app/",
    featured: false,
    status: "Beta",
    notice:
      "Decision-support and study software. Always follow the rules of any poker site or game you play on.",
    gradient: "from-emerald-500/25 to-teal-700/25",
    accent: "#10b981",
    keywords: [
      "PokerAI",
      "Ace Navigator",
      "GTO decision engine",
      "strategy dashboard",
      "Idowu Elijah Oluwasegun AI project",
    ],
    schemaCategory: "UtilitiesApplication",
    faqs: [
      {
        question: "What is Ace Navigator?",
        answer:
          "Ace Navigator (PokerAI) is a GTO-based adaptive strategy dashboard built by Idowu Elijah Oluwasegun for configuring and analyzing poker scenarios.",
      },
    ],
  },
  {
    slug: "mavin-plo-validation-dashboard",
    title: "Mavin — PLO Validation Dashboard",
    alternateName: "Mavin Phase 1 — PLO Validation Dashboard",
    tagline: "Screen-reading with confidence gating and validation",
    description:
      "Screen-capture recognition dashboard that reads a table, validates the game state and only shows a recommendation when recognition is confident enough.",
    longDescription:
      "Mavin Phase 1 is a validation dashboard built around a six-step pipeline: share a window, read the table, detect cards, pot and stack, validate the game state, run PLO analysis and show a recommended action. The key design decision is confidence gating — FOLD, CALL or RAISE is only shown when recognition is confident, otherwise the interface says 'No decision'. Debug paths include screenshot upload, reference frames, demo fixtures and typed hands.",
    category: "AI & Analytics",
    image: "/projects/mavin-poker-bot.png",
    mobileImage: "/projects/mavin-poker-bot-mobile.png",
    technologies: ["Next.js", "React", "Screen Capture API", "Computer-vision pipeline", "Supabase"],
    problem:
      "Any system that reads a screen can be wrong. Showing a recommendation from a misread frame is worse than showing nothing.",
    solution:
      "A staged pipeline with explicit validation at every step and a UI that refuses to recommend anything until the recognised game state is confident.",
    features: [
      {
        title: "Six-step pipeline UI",
        description: "A visible stepper from capture to recommended action so users always see what stage the system is in.",
      },
      {
        title: "Screen capture",
        description: "Browser screen sharing with clear instructions and connection status.",
      },
      {
        title: "Confidence gating",
        description: "Recommendations only appear when recognition is confident; otherwise 'No decision' is shown.",
      },
      {
        title: "Debug toolkit",
        description: "Upload a screenshot, replay reference frames, run demo fixtures or type a hand.",
      },
      {
        title: "Explainable output",
        description: "A 'Why' panel shows the engine's reason text for each result.",
      },
    ],
    highlights: ["6-step validation pipeline", "Confidence-gated output", "4 debug input modes"],
    live: "https://mavin-poker-bot.vercel.app/",
    featured: false,
    status: "Beta",
    notice:
      "Decision-support and study software. Always follow the rules of any poker site or game you play on.",
    gradient: "from-green-500/25 to-slate-800/40",
    accent: "#4ade80",
    keywords: [
      "Mavin PLO",
      "validation dashboard",
      "screen capture recognition",
      "confidence gated UI",
      "Idowu Elijah Oluwasegun AI engineer",
    ],
    schemaCategory: "UtilitiesApplication",
    faqs: [
      {
        question: "What is Mavin Phase 1?",
        answer:
          "Mavin Phase 1 is a PLO validation dashboard by Idowu Elijah Oluwasegun that captures a screen, validates the recognised game state and shows a recommendation only when recognition is confident.",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Featured on home — ordered as defined above */
export function getFeaturedProjects(limit = 6) {
  return projects.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProjects(slug: string, limit = 3) {
  const current = getProject(slug);
  const others = projects.filter((p) => p.slug !== slug);
  return others
    .sort((a, b) => Number(b.category === current?.category) - Number(a.category === current?.category))
    .slice(0, limit);
}

export function projectUrls() {
  return projects.map((p) => p.live);
}
