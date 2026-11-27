"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { projects, projectCategories } from "@/data/projects";
import { ProjectShotCard } from "@/components/workspace/project-shot-card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ProjectGrid() {
  const [category, setCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [category, search]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-white/30"
            aria-hidden
          />
          <Input
            placeholder="Search projects..."
            aria-label="Search projects"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Tabs value={category} onValueChange={(v) => setCategory(String(v))}>
          <TabsList
            variant="line"
            className="h-auto flex-wrap justify-start gap-1 bg-transparent p-0"
          >
            {projectCategories.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="rounded-full px-4 py-1.5 text-xs font-medium data-active:accent-gradient data-active:text-white"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project, i) => (
          <ProjectShotCard key={project.slug} project={project} priority={i < 3} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-20 text-center text-zinc-500 dark:text-white/40">
          No projects match your search.
        </p>
      )}
    </div>
  );
}
