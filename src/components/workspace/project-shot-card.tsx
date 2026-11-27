import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { BrowserFrame, PhoneFrame } from "./device-frames";

type ProjectShotCardProps = {
  project: Project;
  /** "large" shows desktop + phone, "compact" shows desktop only */
  variant?: "large" | "compact";
  priority?: boolean;
  className?: string;
};

/** Dribbble-style "shot" card: framed device preview on a colour canvas, meta below. */
export function ProjectShotCard({
  project,
  variant = "compact",
  priority,
  className,
}: ProjectShotCardProps) {
  const isLarge = variant === "large";

  return (
    <article className={cn("group", className)}>
      <Link
        href={`/workspace/${project.slug}`}
        className="block outline-none"
        aria-label={`Open ${project.title} workspace`}
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-3xl border border-violet-500/15 bg-gradient-to-br transition-transform duration-300 group-hover:-translate-y-1 dark:border-white/10",
            project.gradient,
            isLarge ? "aspect-[16/11] sm:aspect-[16/10]" : "aspect-[4/3]"
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.18),transparent_55%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_55%)]" />

          <div className="absolute left-4 top-4 z-10 flex items-center gap-2">
            <span className="rounded-full bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white! backdrop-blur-sm">
              {project.category}
            </span>
          </div>
          <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white! backdrop-blur-sm">
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full",
                project.status === "Live" ? "bg-emerald-400" : "bg-amber-400"
              )}
            />
            {project.status}
          </div>

          <BrowserFrame
            src={project.image}
            alt={`${project.title} — ${project.tagline}`}
            url={project.live}
            priority={priority}
            className={cn(
              "absolute transition-transform duration-500 group-hover:scale-[1.02]",
              isLarge
                ? "left-[6%] top-[16%] w-[72%] sm:left-[7%] sm:top-[15%] sm:w-[68%]"
                : "left-1/2 top-[20%] w-[84%] -translate-x-1/2"
            )}
          />

          {isLarge && project.mobileImage && (
            <PhoneFrame
              src={project.mobileImage}
              alt={`${project.title} on mobile`}
              priority={priority}
              className="absolute bottom-[-8%] right-[6%] w-[24%] min-w-[96px] rotate-[4deg] transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[2deg] sm:right-[8%]"
            />
          )}
        </div>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-white sm:text-xl">
              {project.title}
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-white/55">
              {project.tagline}
            </p>
          </div>
          <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-violet-500/25 bg-white text-violet-700 transition-colors group-hover:border-transparent group-hover:bg-violet-600 group-hover:text-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:group-hover:bg-violet-500">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
