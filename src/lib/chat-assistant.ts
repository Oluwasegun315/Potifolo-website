import { faqs } from "@/data/faq";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { siteConfig, stats } from "@/data/site";

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

/** System prompt used when an LLM API key (GROQ_API_KEY or OPENAI_API_KEY) is configured. */
export function buildAssistantSystemPrompt(): string {
  const projectList = projects
    .map(
      (p) =>
        `- ${p.title} (${p.category}, ${p.status}): ${p.tagline}. Deep-dive page: /workspace/${p.slug} | Live app: ${p.live}`
    )
    .join("\n");

  const serviceList = services
    .slice(0, 6)
    .map((s) => `- ${s.title}: ${s.description}`)
    .join("\n");

  return `You are the friendly, concise portfolio assistant for ${siteConfig.name} (${siteConfig.alternateNames.join(", ")}), a Full Stack Developer based in ${siteConfig.location}.

Rules:
- Speak naturally, warmly, and directly based on what the visitor actually asked.
- Keep replies short (2-4 sentences or a tight bullet list).
- Always guide the visitor to the exact right page using markdown links like [Explore Workspace](/workspace), [Hire Me](/hire-me), [Contact](/contact), [Services](/services), [Skills](/skills), or a specific project link like [RepForge Nigeria](/workspace/repforge-nigeria).
- Never invent fake stats, fake reviews, or unverified claims.
- For poker study tools (PLO6 Edge Engine, Ace Navigator, Mavin), describe them honestly as decision-support and study software.

Live projects built by ${siteConfig.name}:
${projectList}

Services:
${serviceList}

Contact & profiles:
- Email: ${siteConfig.email}
- GitHub: ${siteConfig.social.github}
- LinkedIn: ${siteConfig.social.linkedin}
- X (Twitter): ${siteConfig.social.twitter} (${siteConfig.handles.twitter})
- Instagram: ${siteConfig.social.instagram} (${siteConfig.handles.instagram})
- Hire form: /hire-me (replies within 24 hours)`;
}

const ACKNOWLEDGMENTS = new Set([
  "ok",
  "okay",
  "alright",
  "all right",
  "cool",
  "nice",
  "great",
  "awesome",
  "sure",
  "got it",
  "noted",
  "fine",
  "good",
  "wow",
  "interesting",
  "sounds good",
  "makes sense",
]);

const THANKS = ["thank", "thanks", "thx", "appreciate", "cheers"];
const GOODBYES = ["bye", "goodbye", "see you", "later", "take care"];

function findProjectMatch(lower: string) {
  const keywords: Record<string, string[]> = {
    "repforge-nigeria": ["repforge", "reforge", "fitness", "workout", "gym", "exercise", "nutrition"],
    "oluwasegun-clothing-hub": ["clothing", "fashion", "streetwear", "store", "shop", "ecommerce", "e-commerce"],
    "cineverse-stream": ["cineverse", "movie", "movies", "stream", "streaming", "tv", "cinema"],
    "shadow-heist": ["shadow", "heist", "game", "stealth", "cyberpunk", "play"],
    "plo6-edge-engine": ["plo6", "plo 6", "plo-edge", "omaha", "edge engine"],
    "ace-navigator-pokerai": ["ace navigator", "pokerai", "poker ai", "gto"],
    "mavin-plo-validation-dashboard": ["mavin", "validation", "poker bot"],
  };

  for (const project of projects) {
    const keys = keywords[project.slug] ?? [];
    if (
      lower.includes(project.title.toLowerCase()) ||
      keys.some((k) => lower.includes(k))
    ) {
      return project;
    }
  }
  return null;
}

function matchFaq(lower: string): string | null {
  for (const item of faqs) {
    const words = item.question
      .toLowerCase()
      .replace(/[?.,]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 4 && !["about", "there", "where", "which", "would", "could", "should"].includes(w));
    const hits = words.filter((w) => lower.includes(w)).length;
    if (hits >= 2) return item.answer;
  }
  return null;
}

/** Smart local assistant — handles natural conversation, projects, and routing when no LLM key is set. */
export function getChatReply(userMessage: string, history: ChatMessage[] = []): string {
  const trimmed = userMessage.trim();
  const lower = trimmed.toLowerCase().replace(/[!?.]+$/g, "").trim();

  if (!trimmed) {
    return "Ask me anything about Idowu's live projects, skills, pricing, or how to start a project.";
  }

  // Acknowledgments ("alright", "ok", "cool", etc.)
  if (ACKNOWLEDGMENTS.has(lower)) {
    const lastBot = [...history].reverse().find((m) => m.role === "assistant")?.content ?? "";
    if (lastBot.includes("looking to build")) {
      return "Whenever you're ready, tell me what you're thinking of building — a website, web app, store, or AI tool — or jump straight into [Explore Workspace](/workspace) to see live examples first.";
    }
    return "Awesome! Would you like to see the [live projects in the Workspace](/workspace), check [services](/services), or [start a project brief](/hire-me)?";
  }

  // Thanks
  if (THANKS.some((w) => lower.includes(w))) {
    return `You're welcome! If you'd like to talk directly with ${siteConfig.shortName}, you can reach out on the [Contact page](/contact) or submit a quick brief on [Hire Me](/hire-me).`;
  }

  // Goodbye
  if (GOODBYES.some((w) => lower === w || lower.startsWith(`${w} `))) {
    return `Take care! Feel free to come back anytime or email **${siteConfig.email}** whenever you're ready to build.`;
  }

  // Greetings & small talk
  const greetingRe = /^(hi|hello|hey|yo|sup|good morning|good afternoon|good evening|howdy)\b[\s,!.]*/;
  const afterGreeting = lower.replace(greetingRe, "").trim();
  const startsWithGreeting = greetingRe.test(lower);
  const asksHowAreYou = /how are you|how('| a)?re you doing|how you dey|how far/.test(lower);

  if (asksHowAreYou && lower.split(/\s+/).length <= 6) {
    const alreadyGreeted = history.some(
      (m) => m.role === "assistant" && m.content.includes("doing great")
    );
    return alreadyGreeted
      ? `All good, thanks for asking! What would you like to know — his [live projects](/workspace), [services](/services), or how to [start a project](/hire-me)?`
      : `Doing great, thanks for asking! I'm **${siteConfig.name}**'s assistant. Ask me about his ${projects.length} live projects, tech stack, pricing or how to hire him — what are you looking to explore?`;
  }

  if (startsWithGreeting && afterGreeting.length === 0) {
    return `Hey! I'm **${siteConfig.name}**'s assistant. You can ask me about his ${projects.length} live projects, tech stack, pricing, timelines, or how to hire him. What are you looking to explore?`;
  }

  // Specific project inquiry
  const matchedProject = findProjectMatch(lower);
  if (matchedProject) {
    return `**${matchedProject.title}** (${matchedProject.category}) — ${matchedProject.tagline}.\n\n${matchedProject.description}\n\n• Read the full breakdown & try the live preview: [${matchedProject.title} Workspace](/workspace/${matchedProject.slug})\n• Open the live app: [${matchedProject.live.replace(/^https?:\/\//, "").replace(/\/$/, "")}](${matchedProject.live})`;
  }

  // Who is Idowu / about / Nigeria / location
  if (
    lower.includes("who is") ||
    lower.includes("who are you") ||
    lower.includes("about") ||
    lower.includes("nigeria") ||
    lower.includes("lagos") ||
    lower.includes("where are you") ||
    lower.includes("location")
  ) {
    return `**${siteConfig.name}** is a Full Stack Developer based in **Lagos, Nigeria**, working with clients across Nigeria (Lagos, Abuja, Port Harcourt, Ibadan) and remotely worldwide.\n\nHe builds websites, web apps, e-commerce stores, and AI tools using Next.js, React, TypeScript, Node.js, and Supabase. Learn more on [About](/about) or browse his live builds in [Workspace](/workspace).`;
  }

  // Workspace / projects / portfolio
  if (
    lower.includes("workspace") ||
    lower.includes("project") ||
    lower.includes("portfolio") ||
    lower.includes("built") ||
    lower.includes("example") ||
    lower.includes("sample") ||
    lower.includes("poker")
  ) {
    return `${siteConfig.shortName} has **${projects.length} live products** you can test right now:\n\n• [RepForge Nigeria](/workspace/repforge-nigeria) — Free fitness app for Nigeria\n• [Oluwasegun Clothing Hub](/workspace/oluwasegun-clothing-hub) — Streetwear e-commerce store\n• [CineVerse](/workspace/cineverse-stream) — Movie discovery & streaming UI\n• [Shadow Heist](/workspace/shadow-heist) — Browser cyberpunk stealth game\n• Plus 3 poker decision & validation tools ([PLO6 Edge Engine](/workspace/plo6-edge-engine), [Ace Navigator](/workspace/ace-navigator-pokerai), [Mavin](/workspace/mavin-plo-validation-dashboard))\n\nOpen the full [Workspace](/workspace) to explore every build in depth.`;
  }

  // Social handles / contact / email / whatsapp
  if (
    lower.includes("social") ||
    lower.includes("instagram") ||
    lower.includes("twitter") ||
    lower.includes("linkedin") ||
    lower.includes("github") ||
    lower.includes("email") ||
    lower.includes("whatsapp") ||
    lower.includes("contact") ||
    lower.includes("reach")
  ) {
    return `You can reach **${siteConfig.name}** directly here:\n\n• **Email:** ${siteConfig.email}\n• **LinkedIn:** [idowu-elijah-oluwasegun](${siteConfig.social.linkedin})\n• **X (Twitter):** [${siteConfig.handles.twitter}](${siteConfig.social.twitter})\n• **Instagram:** [${siteConfig.handles.instagram}](${siteConfig.social.instagram})\n• **GitHub:** [Oluwasegun315](${siteConfig.social.github})\n\nOr head to the [Contact page](/contact) to send a message right away.`;
  }

  // Pricing / budget / cost
  if (
    lower.includes("price") ||
    lower.includes("pricing") ||
    lower.includes("cost") ||
    lower.includes("budget") ||
    lower.includes("how much") ||
    lower.includes("rate") ||
    lower.includes("charge") ||
    lower.includes("quote")
  ) {
    return `Pricing depends on scope — a landing page, an e-commerce store, or a custom full-stack app each have different timelines and features. Work is split into clear milestones so you stay in control.\n\nShare your idea on [Hire Me](/hire-me) or email **${siteConfig.email}** for an honest quote within 24 hours.`;
  }

  // Timeline / how long
  if (
    lower.includes("timeline") ||
    lower.includes("how long") ||
    lower.includes("duration") ||
    lower.includes("weeks") ||
    lower.includes("deadline") ||
    lower.includes("fast")
  ) {
    const speed = stats.find((s) => s.label === "Go-Live Speed");
    return `Most projects launch in **${speed?.value ?? "2–4"}${speed?.suffix ?? " Weeks"}** depending on features and content readiness. We set clear milestones (design → build → launch) before starting. Ready to scope yours? Visit [Hire Me](/hire-me).`;
  }

  // Services / what do you build
  if (
    lower.includes("service") ||
    lower.includes("offer") ||
    lower.includes("what do you") ||
    lower.includes("can you build") ||
    lower.includes("website") ||
    lower.includes("web app") ||
    lower.includes("mobile") ||
    lower.includes("ai")
  ) {
    return `${siteConfig.shortName} builds complete products end to end:\n\n${services
      .slice(0, 5)
      .map((s) => `• **${s.title}** — ${s.description}`)
      .join("\n")}\n\nSee the full breakdown on [Services](/services) or start a brief on [Hire Me](/hire-me).`;
  }

  // Skills / tech stack
  if (
    lower.includes("skill") ||
    lower.includes("stack") ||
    lower.includes("tech") ||
    lower.includes("next") ||
    lower.includes("react") ||
    lower.includes("supabase") ||
    lower.includes("typescript")
  ) {
    return `Core stack: **Next.js, React, TypeScript, Node.js, Tailwind CSS, Supabase, PostgreSQL, and Vercel** — plus AI integrations and SEO/AEO optimization. View the full breakdown on [Skills](/skills).`;
  }

  // Hire / start / book
  if (
    lower.includes("hire") ||
    lower.includes("start") ||
    lower.includes("work together") ||
    lower.includes("book") ||
    lower.includes("call")
  ) {
    return `Let's get your project moving!\n\n1. Submit your brief on [Hire Me](/hire-me)\n2. Or email **${siteConfig.email}** directly\n3. Or reach out via [Contact](/contact)\n\nYou'll get a personal reply within **24 hours** with a clear plan.`;
  }

  // FAQ fallback
  const faqAnswer = matchFaq(lower);
  if (faqAnswer) return faqAnswer;

  return `Good question! I can help you explore **${siteConfig.shortName}**'s [Workspace projects](/workspace), check his [services](/services) and [skills](/skills), or connect you directly on [Hire Me](/hire-me).\n\nTell me a bit more about what you're looking for — or email **${siteConfig.email}** for a direct reply within 24 hours.`;
}

export const chatQuickActions = [
  { label: "Live projects", message: "What projects have you built?" },
  { label: "Services", message: "What services do you offer?" },
  { label: "Pricing & timeline", message: "How much does a project cost and how long does it take?" },
  { label: "Hire Idowu", message: "I want to hire you for a project" },
];

export const chatWelcome = `Welcome — I'm **${siteConfig.name}**'s assistant. Ask me about his 7 live projects, tech stack, pricing, or how to start a project together.`;
