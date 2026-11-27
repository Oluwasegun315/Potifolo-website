import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Case Studies",
  description: "Case studies by Idowu Elijah Oluwasegun.",
  path: "/case-studies",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

