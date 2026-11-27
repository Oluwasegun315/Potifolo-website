import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Web Development Services in Nigeria",
  description: "Websites, web apps, e-commerce stores and API development in Lagos, Abuja, Port Harcourt and across Nigeria by Idowu Elijah Oluwasegun.",
  path: "/services",
  noindex: false,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

