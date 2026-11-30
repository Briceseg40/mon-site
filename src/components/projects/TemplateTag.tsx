import type { Project } from "@/content/projects";

/**
 * Étiquette d'une démo : numéro et style du template, avec la palette en pastilles.
 * Remplace l'ancien badge pointillé commun à toutes les démos, qui les faisait se ressembler.
 */
export function TemplateTag({ template, className = "" }: { template: NonNullable<Project["template"]>; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 rounded-full bg-fg py-1.5 pl-3.5 pr-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-canvas ${className}`}>
      <span>
        Style {template.number} <span className="opacity-50">·</span> {template.style}
      </span>
      <span className="flex -space-x-1" aria-hidden>
        {template.palette.map((c) => (
          <span key={c} className="size-3.5 rounded-full ring-2 ring-fg" style={{ background: c }} />
        ))}
      </span>
    </span>
  );
}
