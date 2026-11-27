import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Skills & Tech Stack — Next.js, React, TypeScript, Supabase",
  description: "The tools and technologies used by Idowu Elijah Oluwasegun, a full stack developer in Nigeria.",
  path: "/skills",
  noindex: false,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

