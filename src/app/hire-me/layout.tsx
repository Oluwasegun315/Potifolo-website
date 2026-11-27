import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hire a Full Stack Developer in Nigeria",
  description: "Start a website, app or e-commerce project with Idowu Elijah Oluwasegun, a full stack developer based in Lagos, Nigeria.",
  path: "/hire-me",
  noindex: false,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

