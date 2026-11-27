import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Blog — Web Development Insights",
  description: "Articles on web development, Next.js and building products from Nigeria by Idowu Elijah Oluwasegun.",
  path: "/blog",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}


