import Link from "next/link";
import { services } from "@/content/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Arrow } from "@/components/ui/Button";

export function ServicesPreview() {
  return (
    <section className="container-x mt-32" aria-labelledby="services">
      <SectionHeading
        title={<span id="services">Ce que je peux faire <em>pour vous</em></span>}
        intro="Surtout des sites vitrines et des petits outils web. Si votre idée ne rentre dans aucune case, écrivez-moi quand même."
        aside={<Link href="/services" className="group inline-flex items-center gap-2 text-[15px] font-medium underline decoration-fg/30 underline-offset-4 hover:decoration-accent">Le détail <Arrow /></Link>}
      />
      <Reveal>
        <ul className="grid border-t border-line-strong sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.id} className="border-b border-line-strong sm:odd:border-r sm:odd:pr-8 sm:even:pl-8">
              <Link href={`/services#${s.id}`} className="group block py-6">
                <h3 className="text-[21px] font-semibold tracking-[-0.02em] transition-colors group-hover:text-accent">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
