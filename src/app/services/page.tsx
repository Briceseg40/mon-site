import type { Metadata } from "next";
import { services } from "@/content/services";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Faq } from "@/components/ui/Faq";
import { Method } from "@/components/home/Method";
import { faq } from "@/content/faq";
import { JsonLd, faqPage } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Création de site internet et application web",
  description: "Sites vitrines, refontes, applications web et maquettes. Je travaille depuis Anglet, et à distance.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqPage(faq)} />
      <PageHeader
        eyebrow="Services"
        title={<>Ce que je <em>sais faire</em>.</>}
        intro="Je peux m'occuper de tout le projet ou juste d'un morceau. Dites-moi ce qui vous manque."
      />

      <section className="container-x">
        {services.map((s) => (
          <Reveal key={s.id}>
            <article id={s.id} className="scroll-mt-24 grid gap-8 border-t border-fg py-10 md:grid-cols-12 md:py-14">
              <div className="md:col-span-5">
                <h2 className="display text-[clamp(2rem,3.6vw,3rem)]">{s.title}</h2>
                <p className="mt-4 text-[17px] text-fg/80">{s.short}</p>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                <p className="text-[17px] leading-relaxed text-mute">{s.benefit}</p>
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {s.details.map((d) => (
                    <li key={d} className="flex gap-3 text-[15px]">
                      <span className="mt-2 size-1.5 shrink-0 bg-accent" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <ButtonLink href={`/demarrer-un-projet?type=${s.formType}`} variant="ghost" arrow>Me parler de votre projet</ButtonLink>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <Method />

      <section className="container-x mt-32">
        <SectionHeading eyebrow="Questions fréquentes" title={<>Avant de <em>m&apos;écrire</em>.</>} />
        <Faq />
      </section>

      <CtaBanner />
    </>
  );
}
