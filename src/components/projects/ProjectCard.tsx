import Link from "next/link";
import { categoryLabel, type Project } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisual";
import { PlaceholderBadge } from "./PlaceholderBadge";
import { TemplateTag } from "./TemplateTag";

export function ProjectCard({ project, index }: { project: Project; index?: number }) {
  return (
    <article className="group relative">
      <Link href={`/realisations/${project.slug}`} className="block rounded-[var(--radius-card)] focus-visible:outline-offset-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface shadow-[0_20px_50px_-24px_rgb(14_14_16/0.25)] transition-[box-shadow,transform] duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_30px_70px_-24px_rgb(14_14_16/0.35)]">
          <ProjectVisual project={project} />
          {project.placeholder && <PlaceholderBadge className="absolute left-4 top-4" />}
          {project.template && <TemplateTag template={project.template} className="absolute left-4 top-4" />}
          <span className="absolute bottom-4 right-4 grid size-11 translate-y-2 place-items-center rounded-full bg-fg text-canvas opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 group-hover:opacity-100" aria-hidden>
            <svg viewBox="0 0 16 16" className="size-4"><path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-[19px] font-medium tracking-[-0.01em] transition-colors group-hover:text-accent">{project.name}</h3>
            <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-mute">{project.summary}</p>
            {project.demo && <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-mute">Entreprise fictive{project.template && ` · ${project.template.fonts}`}</p>}
          </div>
          <div className="shrink-0 text-right">
            {index !== undefined && <p className="font-mono text-[11px] text-mute">{String(index + 1).padStart(2, "0")}</p>}
            <p className="eyebrow mt-1">{categoryLabel(project.category)}</p>
          </div>
        </div>
      </Link>
    </article>
  );
}
