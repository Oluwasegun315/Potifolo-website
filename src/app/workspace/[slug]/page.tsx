import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Info, Lightbulb, Target } from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { JsonLd } from "@/components/seo/json-ld";
import { LivePreview } from "@/components/workspace/live-preview";
import { BrowserFrame, PhoneFrame } from "@/components/workspace/device-frames";
import { ProjectShotCard } from "@/components/workspace/project-shot-card";
import { getProject, getRelatedProjects, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { uxPatterns } from "@/data/ux-patterns";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, projectJsonLd } from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return buildMetadata({
    title: `${project.title} — ${project.tagline}`,
    description: project.description,
    path: `/workspace/${project.slug}`,
    keywords: [...project.keywords, siteConfig.name],
    image: project.image,
  });
}

export default async function WorkspaceProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.slug, 3);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const patterns = uxPatterns.filter((p) => p.projects.includes(project.slug));

  return (
    <PageTransition>
      <JsonLd
        data={[
          projectJsonLd(project),
          faqJsonLd(project.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Workspace", path: "/workspace" },
            { name: project.title, path: `/workspace/${project.slug}` },
          ]),
        ]}
      />

      <article>
        {/* Hero */}
        <section className={`relative overflow-hidden bg-gradient-to-br ${project.gradient} pt-28 pb-20`}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/workspace"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-700 transition-colors hover:text-violet-700 dark:text-white/70 dark:hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All workspace projects
            </Link>

            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white!">
                    {project.category}
                  </span>
                  <span className="rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white!">
                    {project.status}
                  </span>
                  {project.free && (
                    <span className="rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white!">
                      Free
                    </span>
                  )}
                </div>
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
                  {project.title}
                </h1>
                <p className="mt-4 text-lg font-medium text-zinc-800 dark:text-white/85">{project.tagline}</p>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-700 dark:text-white/70">
                  {project.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="accent-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white! shadow-lg transition-transform hover:scale-105"
                  >
                    Open live app
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                  <Link
                    href="/hire-me"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-900/20 bg-white/60 px-6 py-3 text-sm font-semibold text-zinc-900 backdrop-blur transition-colors hover:bg-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
                  >
                    Build something like this
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>

                <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-zinc-900/15 bg-white/60 px-3 py-1 text-xs font-medium text-zinc-800 dark:border-white/15 dark:bg-white/5 dark:text-white/80"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mx-auto w-full max-w-xl pb-10 lg:pb-0">
                <BrowserFrame
                  src={project.image}
                  alt={`${project.title} desktop screenshot`}
                  url={project.live}
                  priority
                  sizes="(max-width: 1024px) 90vw, 600px"
                />
                {project.mobileImage && (
                  <PhoneFrame
                    src={project.mobileImage}
                    alt={`${project.title} mobile screenshot`}
                    priority
                    className="absolute -bottom-2 -right-2 w-[28%] min-w-[100px] rotate-[4deg] sm:-right-6"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Quick answer (AEO) */}
        <section className="py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
              What is {project.title}?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-700 dark:text-white/70">
              {project.longDescription}
            </p>
            {project.notice && (
              <p className="mt-6 flex gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>{project.notice}</span>
              </p>
            )}
          </div>
        </section>

        {/* Problem / Solution */}
        <section className="pb-16">
          <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            <div className="rounded-3xl border border-rose-500/20 bg-rose-500/5 p-7">
              <Target className="mb-3 h-5 w-5 text-rose-600 dark:text-rose-300" aria-hidden />
              <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">The problem</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-white/65">{project.problem}</p>
            </div>
            <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/5 p-7">
              <Lightbulb className="mb-3 h-5 w-5 text-emerald-600 dark:text-emerald-300" aria-hidden />
              <h2 className="font-display text-xl font-bold text-zinc-900 dark:text-white">The solution</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-white/65">{project.solution}</p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="pb-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">Key features</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.features.map((feature, i) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-violet-500/15 bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <span className="font-mono text-xs text-violet-600 dark:text-violet-300">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-zinc-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-white/60">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {project.highlights.length > 0 && (
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-zinc-700 dark:text-white/70">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Live preview */}
        <section className="pb-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-6 font-display text-2xl font-bold text-zinc-900 dark:text-white">Try it live</h2>
            <LivePreview url={project.live} title={project.title} accent={project.accent} />
          </div>
        </section>

        {/* UX patterns */}
        {patterns.length > 0 && (
          <section className="pb-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
                UX patterns in this build
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {patterns.map((pattern) => {
                  const Icon = pattern.icon;
                  return (
                    <div
                      key={pattern.id}
                      className="flex gap-4 rounded-2xl border border-violet-500/15 bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600/10 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-zinc-900 dark:text-white">
                          {pattern.title}
                        </h3>
                        <p className="mt-1 text-sm text-zinc-600 dark:text-white/60">{pattern.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="pb-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-zinc-900 dark:text-white">
              Questions about {project.title}
            </h2>
            <dl className="mt-6 space-y-4">
              {project.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-violet-500/15 bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <dt className="font-display text-base font-bold text-zinc-900 dark:text-white">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-white/65">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Previous / next */}
        <nav aria-label="Project navigation" className="pb-16">
          <div className="mx-auto grid max-w-5xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:px-8">
            <Link
              href={`/workspace/${prev.slug}`}
              className="group rounded-2xl border border-violet-500/15 bg-white/70 p-5 transition-colors hover:border-violet-500/40 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-white/45">
                ← Previous
              </span>
              <span className="mt-1 block font-display text-lg font-bold text-zinc-900 dark:text-white">
                {prev.title}
              </span>
            </Link>
            <Link
              href={`/workspace/${next.slug}`}
              className="group rounded-2xl border border-violet-500/15 bg-white/70 p-5 text-right transition-colors hover:border-violet-500/40 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-white/45">
                Next →
              </span>
              <span className="mt-1 block font-display text-lg font-bold text-zinc-900 dark:text-white">
                {next.title}
              </span>
            </Link>
          </div>
        </nav>

        {/* Related */}
        <section className="pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-display text-2xl font-bold text-zinc-900 dark:text-white">
              More from the workspace
            </h2>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProjectShotCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
