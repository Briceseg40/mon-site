import Image from "next/image";
import Link from "next/link";
import { categoryLabel, projects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow } from "@/components/ui/Button";

export function FeaturedProjects() {
  const real = projects.filter((p) => p.featured && !p.demo);
  const demos = projects.filter((p) => p.featured && p.demo);
  return (
    <>
      {demos.length > 0 && (
        <section className="container-x mt-10" aria-labelledby="demos">
          <SectionHeading
            title={<span id="demos">Un site qui <em>ressemble</em> à l&apos;entreprise</span>}
            intro="Un plombier, une école de surf et une cave à manger n'ont rien en commun. Leurs sites non plus. J'ai inventé ces entreprises du coin pour le montrer, chacune avec sa typo, ses couleurs et son ton."
          />
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
            {demos.map((p) => <ProjectCard key={p.slug} project={p} compact />)}
          </div>
        </section>
      )}

      <section className="container-x mt-32" aria-labelledby="projets">
        <SectionHeading title={<span id="projets">Ce que j&apos;ai <em>livré</em></span>} intro="Pas encore des dizaines de projets, mais des vrais, avec de vraies personnes derrière." />
        <div className="space-y-24">
          {real.map((p, i) => (
            <Reveal key={p.slug}>
              <article className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <Link href={`/realisations/${p.slug}`} className={`group block lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                  <span className="relative block aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-line-strong bg-surface">
                    {p.cover && <Image src={p.cover} alt={`Aperçu du projet ${p.name}`} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]" />}
                  </span>
                </Link>
                <div className="lg:col-span-5">
                  <p className="eyebrow">{p.year ?? categoryLabel(p.category)}</p>
                  <h3 className="mt-2 text-[clamp(1.9rem,3.4vw,2.6rem)] font-semibold leading-tight tracking-[-0.03em]">{p.name}</h3>
                  <dl className="mt-6 space-y-5 text-[16px] leading-relaxed">
                    {p.need && (
                      <div>
                        <dt className="font-semibold text-accent-ink">Le besoin</dt>
                        <dd className="mt-1 text-mute">{p.need}</dd>
                      </div>
                    )}
                    {p.did && (
                      <div>
                        <dt className="font-semibold text-accent-ink">Ce que j&apos;ai fait</dt>
                        <dd className="mt-1 text-mute">{p.did}</dd>
                      </div>
                    )}
                  </dl>
                  <Link href={`/realisations/${p.slug}`} className="group mt-7 inline-flex items-center gap-2 text-[15px] font-medium underline decoration-fg/30 underline-offset-4 hover:decoration-accent">
                    Voir le projet en détail <Arrow />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

    </>
  );
}
