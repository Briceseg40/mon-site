import Link from "next/link";
import Image from "next/image";
import { services } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow } from "@/components/ui/Button";

const visuals: Record<string, { src: string; alt: string }> = {
  "site-vitrine": { src: "/projects/hegoaize/accueil.webp", alt: "Accueil du site vitrine Hegoaize, une démo d'école de surf" },
  refonte: { src: "/projects/odo40/accueil.webp", alt: "Accueil du site d'ODO40 après la refonte" },
  "application-web": { src: "/projects/agendsup/04c-agenda-detail-devoir.webp", alt: "Écran de l'application AgendSup" },
};

export function ServicesPreview() {
  const main = services.filter((s) => visuals[s.id]);
  const rest = services.filter((s) => !visuals[s.id]);
  return (
    <section className="container-x mt-32" aria-labelledby="services">
      <SectionHeading
        eyebrow="Services"
        title={<span id="services">Ce que je peux faire <em>pour vous</em></span>}
        intro="Surtout des sites vitrines et des petits outils web. Si votre idée ne rentre dans aucune case, écrivez-moi quand même."
        aside={<Link href="/services" className="group inline-flex items-center gap-2 text-[15px] font-medium underline decoration-fg/30 underline-offset-4 hover:decoration-accent">Tous les services <Arrow /></Link>}
      />
      <ul className="grid gap-8 md:grid-cols-3">
        {main.map((s, i) => (
          <li key={s.id}>
            <Reveal delay={i * 0.06}>
              <Link href={`/services#${s.id}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] border border-line-strong bg-white">
                  <Image src={visuals[s.id].src} alt={visuals[s.id].alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{s.short}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.details.slice(0, 3).map((d) => (
                    <li key={d} className="rounded-sm border border-line-strong px-2.5 py-1 text-[13px]">{d}</li>
                  ))}
                </ul>
                <span className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-accent-ink">En savoir plus <Arrow /></span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal>
        <ul className="mt-14 grid border-t border-line-strong sm:grid-cols-3">
          {rest.map((s) => (
            <li key={s.id} className="border-b border-line-strong sm:border-b-0 sm:pr-8">
              <Link href={`/services#${s.id}`} className="group block py-6">
                <h3 className="text-[19px] font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
