import {
  Compass,
  Gauge,
  Layers,
  Rows3,
  SlidersHorizontal,
  Sparkles,
  Store,
  type LucideIcon,
} from "lucide-react";

export type UxPattern = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Project slugs where the pattern is used */
  projects: string[];
};

/** Mobbin-style pattern library — each pattern is traceable to a live build. */
export const uxPatterns: UxPattern[] = [
  {
    id: "guest-first",
    title: "Guest-first onboarding",
    description:
      "No sign-up wall. Visitors explore everything first and sign in only when they want saved progress.",
    icon: Compass,
    projects: ["repforge-nigeria"],
  },
  {
    id: "scenario-forms",
    title: "Scenario input panels",
    description:
      "Selects, sliders and chips that turn a complex situation into a result in seconds.",
    icon: SlidersHorizontal,
    projects: ["ace-navigator-pokerai", "plo6-edge-engine"],
  },
  {
    id: "confidence-gating",
    title: "Confidence-gated results",
    description:
      "The interface shows a result only when it is trustworthy, and an honest empty state when it is not.",
    icon: Gauge,
    projects: ["mavin-plo-validation-dashboard", "plo6-edge-engine"],
  },
  {
    id: "ranked-rails",
    title: "Ranked content rails",
    description:
      "Top-10 rankings and horizontal rails that make browsing feel like a premium streaming product.",
    icon: Rows3,
    projects: ["cineverse-stream"],
  },
  {
    id: "category-worlds",
    title: "Category worlds",
    description:
      "Shop sections that feel like separate boutiques — each with its own curated edits and rails.",
    icon: Store,
    projects: ["oluwasegun-clothing-hub"],
  },
  {
    id: "boot-sequences",
    title: "Cinematic boot screens",
    description:
      "Loading states designed as part of the story so waiting feels intentional, not slow.",
    icon: Sparkles,
    projects: ["shadow-heist"],
  },
  {
    id: "device-previews",
    title: "Live device previews",
    description:
      "Every project can be previewed in a desktop or phone frame before visiting the live product.",
    icon: Layers,
    projects: [
      "repforge-nigeria",
      "oluwasegun-clothing-hub",
      "cineverse-stream",
      "shadow-heist",
    ],
  },
];
