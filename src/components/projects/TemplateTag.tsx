import type { Project } from "@/content/projects";

/** Étiquette d'une démo : style du template et sa palette en pastilles carrées. */
export function TemplateTag({ template, className = "" }: { template: NonNullable<Project["template"]>; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[13px] text-mute ${className}`}>
      <span className="flex" aria-hidden>
        {template.palette.map((c) => (
          <span key={c} className="size-3.5 border border-fg/15" style={{ background: c }} />
        ))}
      </span>
      Démo, style {template.style.toLowerCase()}
    </span>
  );
}
