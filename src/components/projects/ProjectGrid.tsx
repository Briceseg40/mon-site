"use client";

import { useMemo, useState } from "react";
import { categories, type CategoryId, type Project } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { NextProjectCard } from "./NextProjectCard";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, [projects]);
  const list = active === "all" ? projects : projects.filter((p) => p.category === active);
  const filters = [{ id: "all" as const, label: "Tout" }, ...categories.filter((c) => counts[c.id])];

  return (
    <>
      {filters.length > 2 && (
        <div role="group" aria-label="Filtrer par catégorie" className="mb-14 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className={`rounded-full border px-4 py-2 text-[14px] transition-colors duration-200 ${
                active === f.id ? "border-fg bg-fg text-canvas" : "border-line-strong text-mute hover:text-fg"
              }`}
            >
              {f.label}
              <span className="ml-2 font-mono text-[11px] opacity-60">{counts[f.id]}</span>
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        {list.map((p, i) => (
          <div key={`${active}-${p.slug}`} className="rise" style={{ animationDelay: `${(i % 2) * 0.06}s` }}>
            <ProjectCard project={p} index={i} />
          </div>
        ))}
        {list.length % 2 === 1 && <NextProjectCard />}
      </div>
    </>
  );
}
