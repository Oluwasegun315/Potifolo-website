import { Code2, Cpu, Globe2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const capabilities = [
  {
    icon: Code2,
    title: "Web & App Development",
    description: "Creating responsive, fast, modern web experiences and full-stack products.",
    iconBox: "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/25",
  },
  {
    icon: Cpu,
    title: "AI & Decision Systems",
    description: "Building intelligent assistants, analytics dashboards and smart workflows.",
    iconBox: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
  },
  {
    icon: Globe2,
    title: "Global Solutions",
    description: "Delivering production apps for founders in Nigeria and clients worldwide.",
    iconBox: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/25",
  },
];

const skillBars = [
  { name: "Next.js", level: 92 },
  { name: "React", level: 94 },
  { name: "TypeScript", level: 88 },
  { name: "Node.js", level: 86 },
  { name: "UI/UX Design", level: 85 },
  { name: "API & Supabase", level: 88 },
];

/** Two-column capabilities + violet-to-cyan proficiency bars. */
export function CapabilitiesSkills() {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="capabilities-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Core Strengths"
          title="Built for Speed, Clarity & Scale"
          description="Engineering craft paired with clean product design — the stack and capabilities behind every live build."
        />
        <h3 id="capabilities-heading" className="sr-only">
          Capabilities and core skills
        </h3>

        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.25fr]">
          {/* Left: 3 capability rows */}
          <div className="space-y-4">
            {capabilities.map(({ icon: Icon, title, description, iconBox }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl border border-violet-500/15 bg-white/70 p-5 transition-colors hover:border-violet-500/35 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${iconBox}`}
                >
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h4 className="font-display text-base font-bold text-zinc-900 dark:text-white">
                    {title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-white/55">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right: 2-column skill proficiency bars */}
          <div className="rounded-3xl border border-violet-500/15 bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.03] sm:p-8">
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {skillBars.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-semibold text-zinc-900 dark:text-white">
                      {skill.name}
                    </span>
                    <span className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-emerald-400"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
