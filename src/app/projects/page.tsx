import { SectionHeading } from "@/components/ui/section-heading";
import { PageTransition } from "@/components/layout/page-transition";
import { ProjectGrid } from "@/components/projects/project-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { projects } from "@/data/projects";
import { breadcrumbJsonLd, buildMetadata, projectListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Projects by a Full Stack Developer in Nigeria",
  description:
    "Live web apps built by Idowu Elijah Oluwasegun in Lagos, Nigeria: a free fitness app, an e-commerce store, a streaming platform, a stealth game and poker study tools.",
  path: "/projects",
  keywords: ["developer portfolio Nigeria", "Next.js projects", "Idowu Elijah Oluwasegun projects"],
});

export default function ProjectsPage() {
  return (
    <PageTransition>
      <JsonLd
        data={[
          projectListJsonLd(projects),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ]}
      />
      <section className="pt-32 pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Portfolio"
            title="Real products. Live right now."
            description="Every project below is deployed and usable today. Open any one to see the problem, the build, the features and a live preview."
          />
          <ProjectGrid />
        </div>
      </section>
    </PageTransition>
  );
}
