import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Idowu Elijah Oluwasegun — Hire a Developer in Lagos, Nigeria",
  description: "Get in touch with Idowu Elijah Oluwasegun, a full stack developer in Lagos, Nigeria. Email, WhatsApp, LinkedIn, X and Instagram.",
  path: "/contact",
  noindex: false,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

