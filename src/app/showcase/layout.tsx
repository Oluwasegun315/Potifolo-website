import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Showcase",
  description: "Design and development samples by Idowu Elijah Oluwasegun.",
  path: "/showcase",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

