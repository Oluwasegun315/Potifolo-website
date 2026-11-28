import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

const categories = new Set(projects.map((p) => p.category)).size;
const freeCount = projects.filter((p) => p.free).length;

const stats = [
  { value: projects.length, label: "Live products" },
  { value: categories, label: "Categories" },
  { value: freeCount, label: "Free to use" },
  { value: projects.length, label: "Deployed on Vercel" },
];

/** Verifiable proof — numbers come straight from the project data. */
export function ProofSection() {
  return (
    <section className="py-24" aria-labelledby="proof-heading">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Proof, not promises"
          title="Everything here is live and verifiable"
          description="No stock mock-ups and no invented numbers. Open any product below and judge the work yourself."
        />
        <h3 id="proof-heading" className="sr-only">
          Project proof
        </h3>

        <dl className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-violet-500/15 bg-white/70 p-5 text-center dark:border-white/10 dark:bg-white/[0.04]"
            >
              <dd className="font-display text-4xl font-extrabold accent-gradient-text">{s.value}</dd>
              <dt className="mt-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-white/50">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>

        <ul className="divide-y divide-violet-500/10 overflow-hidden rounded-3xl border border-violet-500/15 bg-white/70 dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.04]">
          {projects.map((p) => (
            <li key={p.slug} className="flex flex-wrap items-center gap-4 px-5 py-4 sm:px-6">
              <span
                className="h-10 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: p.accent }}
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-base font-bold text-zinc-900 dark:text-white">
                  {p.title}
                </p>
                <p className="truncate text-xs text-zinc-500 dark:text-white/50">
                  {p.category} · {p.technologies.slice(0, 3).join(" · ")}
                </p>
              </div>
              <span className="hidden items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {p.status}
              </span>
              <Link
                href={`/workspace/${p.slug}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:underline dark:text-violet-300"
              >
                Deep dive
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
              <a
                href={p.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${p.title} live`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-500/25 text-violet-700 transition-colors hover:bg-violet-600 hover:text-white dark:border-white/15 dark:text-white/80"
              >
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
