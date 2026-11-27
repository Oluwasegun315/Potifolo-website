import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Experience — Full Stack Developer in Nigeria",
  description: "Professional experience and journey of Idowu Elijah Oluwasegun, full stack developer in Lagos, Nigeria.",
  path: "/experience",
  noindex: false,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

