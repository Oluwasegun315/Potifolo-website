import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const social = [siteConfig.social.linkedin, siteConfig.social.twitter, siteConfig.social.instagram]
    .map((url) => `- ${url}`)
    .join("\n");

  const projectLines = projects
    .map(
      (p) =>
        `- [${p.title}](${absoluteUrl(`/workspace/${p.slug}`)}): ${p.tagline}. Live app: ${p.live}`
    )
    .join("\n");

  const body = `# ${siteConfig.name}

> ${siteConfig.description}

${siteConfig.name} (also known as ${siteConfig.alternateNames.join(", ")}) is a full stack developer based in Lagos, Nigeria. He works with Next.js, React, TypeScript, Node.js and Supabase and takes on projects in Nigeria and remotely worldwide.

## Key pages
- [Home](${absoluteUrl("/")}): Overview, services and FAQ
- [Workspace](${absoluteUrl("/workspace")}): Every project explained in depth
- [Services](${absoluteUrl("/services")}): What he builds
- [Hire me](${absoluteUrl("/hire-me")}): Start a project
- [Contact](${absoluteUrl("/contact")}): Email and social profiles

## Projects
${projectLines}

## Profiles
- ${siteConfig.social.github}
${social}

## Contact
- Email: ${siteConfig.email}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
