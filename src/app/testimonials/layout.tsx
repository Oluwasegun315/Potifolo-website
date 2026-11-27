import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Testimonials",
  description: "Client testimonials.",
  path: "/testimonials",
  noindex: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

