import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import type { FaqItem } from "@/data/faq";
import type { Project } from "@/data/projects";

/**
 * Canonical site URL.
 * Priority: NEXT_PUBLIC_SITE_URL → Vercel production URL (auto-set on Vercel) → localhost.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;

  return "https://potifolo-website.vercel.app";
}

export function absoluteUrl(path = "/"): string {
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  noindex?: boolean;
};

/** Consistent per-page metadata (canonical, Open Graph, Twitter). */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
  image,
  noindex,
}: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: image ? absoluteUrl(image) : absoluteUrl("/opengraph-image"), alt: title }];

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_NG",
      images,
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.handles.twitter,
      creator: siteConfig.handles.twitter,
      title,
      description,
      images: images.map((i) => i.url),
    },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD builders (schema.org)                                       */
/* ------------------------------------------------------------------ */

const personId = () => `${getSiteUrl()}/#person`;
const websiteId = () => `${getSiteUrl()}/#website`;
const serviceId = () => `${getSiteUrl()}/#service`;

export function siteGraph(projectUrls: string[]) {
  const url = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId(),
        name: siteConfig.name,
        alternateName: siteConfig.alternateNames,
        givenName: "Idowu",
        familyName: "Oluwasegun",
        jobTitle: "Full Stack Developer",
        description: siteConfig.description,
        url,
        image: absoluteUrl(siteConfig.profileImage),
        email: `mailto:${siteConfig.email}`,
        nationality: { "@type": "Country", name: "Nigeria" },
        homeLocation: {
          "@type": "Place",
          name: "Lagos, Nigeria",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lagos",
            addressCountry: "NG",
          },
        },
        workLocation: { "@type": "Place", name: "Lagos, Nigeria" },
        knowsAbout: siteConfig.knowsAbout,
        knowsLanguage: ["English"],
        sameAs: [
          siteConfig.social.github,
          siteConfig.social.linkedin,
          siteConfig.social.twitter,
          siteConfig.social.instagram,
          ...(siteConfig.social.facebook ? [siteConfig.social.facebook] : []),
          ...projectUrls,
        ],
        worksFor: { "@id": serviceId() },
      },
      {
        "@type": "WebSite",
        "@id": websiteId(),
        url,
        name: siteConfig.name,
        alternateName: siteConfig.alternateNames,
        description: siteConfig.shortDescription,
        inLanguage: "en-NG",
        publisher: { "@id": personId() },
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceId(),
        name: `${siteConfig.name} — Full Stack Web & App Development`,
        url,
        image: absoluteUrl(siteConfig.profileImage),
        description: siteConfig.description,
        email: siteConfig.email,
        founder: { "@id": personId() },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressCountry: "NG",
        },
        areaServed: [
          { "@type": "Country", name: "Nigeria" },
          ...siteConfig.serviceCities.map((name) => ({ "@type": "City", name })),
          { "@type": "Place", name: "Worldwide (remote)" },
        ],
        serviceType: [
          "Full stack web development",
          "Next.js and React development",
          "E-commerce website development",
          "Mobile-first app development",
          "API and database development",
          "Landing pages and funnels",
        ],
        priceRange: "$$",
        knowsAbout: siteConfig.knowsAbout,
      },
    ],
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function projectListJsonLd(projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Projects by ${siteConfig.name}`,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/workspace/${project.slug}`),
      name: project.title,
    })),
  };
}

export function projectJsonLd(project: Project) {
  const isGame = project.category === "Games";
  return {
    "@context": "https://schema.org",
    "@type": isGame ? "VideoGame" : "WebApplication",
    "@id": absoluteUrl(`/workspace/${project.slug}#project`),
    name: project.title,
    alternateName: project.alternateName,
    description: project.description,
    url: project.live,
    image: absoluteUrl(project.image),
    applicationCategory: project.schemaCategory,
    operatingSystem: "Any (web browser)",
    inLanguage: "en",
    author: { "@id": personId() },
    creator: { "@id": personId() },
    keywords: project.keywords.join(", "),
    offers: project.free
      ? { "@type": "Offer", price: "0", priceCurrency: "USD" }
      : undefined,
    ...(isGame ? { genre: "Stealth", playMode: "SinglePlayer" } : {}),
    mainEntityOfPage: absoluteUrl(`/workspace/${project.slug}`),
  };
}

/** Safe JSON-LD string (escapes `<` to prevent script injection). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
