import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Idowu Elijah Oluwasegun — Full Stack Developer in Nigeria",
  description: "Learn about Idowu Elijah Oluwasegun, a Lagos-based full stack developer building websites, apps and AI tools with Next.js and React.",
  path: "/about",
  noindex: false,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

