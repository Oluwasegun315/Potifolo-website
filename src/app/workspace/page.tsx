import Link from "next/link";
import { ArrowUpRight, Boxes, Layers3, Rocket } from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectShotCard } from "@/components/workspace/project-shot-card";
import { projects } from "@/data/projects";
import { uxPatterns } from "@/data/ux-patterns";
import { siteConfig } from "@/data/site";
import { breadcrumbJsonLd, buildMetadata, projectListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Workspace — Every Project, Explained in Depth",
  description: `The workspace of ${siteConfig.name}, a full stack developer in Lagos, Nigeria. Explore each live project: the problem, the build, the features, a live preview and the UX patterns behind it.`,
  path: "/workspace",
  keywords: [
    "developer workspace Nigeria",
    "full stack developer case studies Nigeria",
    "Next.js projects Lagos",
  ],
});

const stats = [
  { icon: Rocket, value: String(projects.length), label: "Live products" },
  { icon: Boxes, value: String(new Set(projects.map((p) => p.category)).size), label: "Categories" },
  { icon: Layers3, value: String(uxPatterns.length), label: "UX patterns" },
];

export default function WorkspacePage() {
  const [lead, ...rest] = projects;

  return (
    <PageTransition>
      <JsonLd
        data={[
          projectListJsonLd(projects),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Workspace", path: "/workspace" },
          ]),
        ]}
      />

      <section className="pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Workspace"
            title="The work, explained properly"
            description={`This is where ${siteConfig.shortName}'s projects go deeper than a screenshot: what problem each one solves, how it was built, what it does, and a live preview you can use right now.`}
          />

          <dl className="mx-auto -mt-6 mb-16 grid max-w-xl grid-cols-3 gap-3">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-violet-500/15 bg-white/70 p-4 text-center dark:border-white/10 dark:bg-white/[0.04]"
              >
                <Icon className="mx-auto mb-2 h-4 w-4 text-violet-600 dark:text-violet-300" aria-hidden />
                <dd className="font-display text-2xl font-bold text-zinc-900 dark:text-white">{value}</dd>
                <dt className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-white/50">
                  {label}
                </dt>
              </div>
            ))}
          </dl>

          <div className="space-y-16">
            <ProjectShotCard project={lead} variant="large" priority />
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((project, i) => (
                <ProjectShotCard key={project.slug} project={project} priority={i < 2} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24" aria-labelledby="patterns-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Pattern library"
            title="UX patterns used across the builds"
            description="Each pattern below is traceable to a real, shipping product — tap through to see it in context."
          />
          <h3 id="patterns-heading" className="sr-only">
            UX pattern library
          </h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {uxPatterns.map((pattern) => {
              const Icon = pattern.icon;
              return (
                <div
                  key={pattern.id}
                  className="rounded-3xl border border-violet-500/15 bg-white/70 p-6 transition-colors hover:border-violet-500/40 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-600/10 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h4 className="font-display text-lg font-bold text-zinc-900 dark:text-white">
                    {pattern.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-white/60">
                    {pattern.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pattern.projects.map((slug) => {
                      const p = projects.find((x) => x.slug === slug);
                      if (!p) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/workspace/${slug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-violet-500/25 px-3 py-1 text-xs font-medium text-violet-700 transition-colors hover:bg-violet-600 hover:text-white dark:border-white/15 dark:text-white/80"
                        >
                          {p.title}
                          <ArrowUpRight className="h-3 w-3" aria-hidden />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
