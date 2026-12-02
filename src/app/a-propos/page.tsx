import Link from "next/link";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "À propos",
  description: `Je m'appelle ${siteConfig.person.firstName}, j'ai ${siteConfig.person.age} ans et je fais des sites et des applications web depuis Anglet.`,
  alternates: { canonical: "/a-propos" },
};

const tools = ["Next.js", "React", "TypeScript", "Tailwind CSS", "PHP", "MySQL", "Figma", "WordPress", "Shopify", "Git"];

export default function AboutPage() {
  const { person } = siteConfig;
  const facts: [string, string][] = [
    ["Basé à", siteConfig.location],
    ["Études", `${person.studies}, ${person.school}`],
    ["Projets", "Trois vrais, quatre démos"],
    ["Zone", "Pays basque et sud des Landes, et partout en France à distance"],
  ];
  return (
    <>
      <PageHeader
        eyebrow="À propos"
        title={<>Salut, moi c&apos;est <em>{person.firstName}</em>.</>}
        intro={`J'ai ${person.age} ans, je travaille depuis Anglet et je finis mon BUT Informatique à Bayonne.`}
      />

      <section className="container-x grid gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <dl className="space-y-6 border-t border-line pt-6 md:sticky md:top-28">
            {facts.map(([k, v]) => (
              <div key={k}><dt className="eyebrow">{k}</dt><dd className="mt-1.5 text-[16px]">{v}</dd></div>
            ))}
            <div>
              <dt className="eyebrow">Ce que j&apos;utilise</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {tools.map((t) => <span key={t} className="rounded-sm border border-line-strong px-2.5 py-1 text-[13px]">{t}</span>)}
              </dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.1} className="space-y-7 text-[18px] leading-relaxed text-fg/85 md:col-span-7 md:col-start-6">
          <p className="text-fg">
            Le développement web, c&apos;est ce que je préfère faire, en cours comme en dehors. J&apos;ai des applis et des sites qui tournent
            alors que personne ne me les a demandés, juste parce que j&apos;avais envie de les construire.
          </p>
          <p>
            Je suis en troisième année de BUT Informatique à l&apos;{person.school}. Le code, je l&apos;ai appris en cours, mais aussi sur
            OpenClassrooms et en bidouillant des sites WordPress et Shopify.
          </p>
          <p>
            En 2023, j&apos;ai fait le site d&apos;<Link href="/realisations/odo40" className="font-semibold text-accent-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent" target="_blank" rel="noopener noreferrer">ODO40</Link>, une association des Landes qui protégeait les libellules. L&apos;asso a fermé depuis. J&apos;ai
            quand même repris le site en 2026, pour voir ce que je ferais autrement aujourd&apos;hui. Pas mal de choses, en fait.
          </p>
          <p>
            À l&apos;IUT, on a monté <Link href="/realisations/agendsup" className="font-semibold text-accent-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent" target="_blank" rel="noopener noreferrer">AgendSup</Link> à plusieurs, un agenda partagé pour la promo. J&apos;y ai surtout fait le design et une bonne partie du
            front, la mascotte comprise.
          </p>
          <p>
            Et sur mon temps libre, j&apos;ai fait <Link href="/realisations/greenfrigo" className="font-semibold text-accent-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent" target="_blank" rel="noopener noreferrer">GreenFrigo</Link>, une appli Android pour moins gâcher de nourriture, seul ou en coloc. On scanne ses
            courses, l&apos;appli suit les dates et fait le bilan chaque mois.
          </p>
          <p className="text-fg">
            Je n&apos;ai ni commerciaux ni bureaux à payer. Je travaille à distance pour tout le Pays basque, le sud des Landes et partout en France, par écrit
            ou en appel. Vous me parlez directement, et si une idée ne me paraît pas bonne, je vous le dis.
          </p>
          <div className="flex flex-col gap-3 pt-4 sm:flex-row">
            <ButtonLink href="/demarrer-un-projet" arrow>Me parler de votre projet</ButtonLink>
            <ButtonLink href="/realisations" variant="ghost">Voir mes projets</ButtonLink>
          </div>
        </Reveal>
      </section>

      <CtaBanner title={<>On en parle ?</>} />
    </>
  );
}
