import Link from "next/link";
import { categoryLabel, type Project } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisual";
import { PlaceholderBadge } from "./PlaceholderBadge";
import { TemplateTag } from "./TemplateTag";

export function ProjectCard({ project, index, compact = false }: { project: Project; index?: number; compact?: boolean }) {
  return (
    <article className="group relative">
      <Link href={`/realisations/${project.slug}`} className="block focus-visible:outline-offset-4">
        <div className={`relative overflow-hidden rounded-[var(--radius-card)] border border-line-strong bg-surface ${compact ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
          <ProjectVisual project={project} />
          {project.placeholder && <PlaceholderBadge className="absolute left-3 top-3" />}
        </div>
        <div className="mt-4 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-[19px] font-semibold tracking-[-0.015em] transition-colors group-hover:text-accent">{project.name}</h3>
            <p className="mt-1 max-w-md text-[15px] leading-relaxed text-mute">{project.summary}</p>
            {project.template && <TemplateTag template={project.template} className="mt-3" />}
          </div>
          {!compact && (
            <div className="shrink-0 text-right text-[13px] text-mute">
              {index !== undefined && <p>{String(index + 1).padStart(2, "0")}</p>}
              <p>{categoryLabel(project.category)}</p>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}
