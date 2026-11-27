import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectShotCard } from "@/components/workspace/project-shot-card";
import { getFeaturedProjects } from "@/data/projects";

/** Home "Selected Work" — a large lead shot followed by a clean grid. */
export function SelectedWork() {
  const [lead, ...rest] = getFeaturedProjects(5);

  return (
    <section className="py-24" aria-labelledby="selected-work">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Selected work"
          title="Real products, live today"
          description="Not mock-ups. Every project here is deployed and usable right now, with its own deep-dive in the workspace."
        />
        <h3 id="selected-work" className="sr-only">
          Selected projects
        </h3>

        <div className="space-y-14">
          <ProjectShotCard project={lead} variant="large" />
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {rest.map((project) => (
              <ProjectShotCard key={project.slug} project={project} />
            ))}
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/workspace"
            className="accent-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white! shadow-lg transition-transform hover:scale-105"
          >
            Explore the full workspace
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
