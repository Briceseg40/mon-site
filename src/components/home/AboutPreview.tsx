import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const link = "text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export function AboutPreview() {
  const { person } = siteConfig;
  return (
    <section className="container-x mt-24" aria-labelledby="a-propos">
      <div className="grid gap-10 border-t border-fg pt-6 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="eyebrow mb-4">À propos</p>
          <h2 id="a-propos" className="display text-[clamp(2.2rem,5vw,3.75rem)]">
            Pas d&apos;agence, <em>juste moi</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
          <div className="space-y-6 text-[18px] leading-relaxed text-fg/85">
            <p className="text-fg">
              Le développement web, c&apos;est ce que je préfère faire, en cours comme en dehors. J&apos;ai des applis et des sites qui tournent
              alors que personne ne me les a demandés, juste parce que j&apos;avais envie de les construire.
            </p>
            <p>
              J&apos;ai {person.age} ans et je suis en troisième année de BUT Informatique à l&apos;{person.school}. Le code, je l&apos;ai appris en
              cours, mais aussi sur OpenClassrooms et en bidouillant des sites WordPress et Shopify. Sur mon temps libre, j&apos;ai fait{" "}
              <Link href="/realisations/greenfrigo" className="font-semibold text-accent-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent" target="_blank" rel="noopener noreferrer">GreenFrigo</Link>, une appli Android pour moins gâcher de nourriture, et j&apos;ai repris le site
              d&apos;<Link href="/realisations/odo40" className="font-semibold text-accent-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent" target="_blank" rel="noopener noreferrer">ODO40</Link>, une association des Landes qui protégeait les libellules.
            </p>
            <p>
              Je suis à <Link className={link} href="/creation-site-internet/anglet">Anglet</Link> et je travaille pour tout le Pays basque et le sud des Landes,
              de <Link className={link} href="/creation-site-internet/saint-jean-de-luz">Saint-Jean-de-Luz</Link> à{" "}
              <Link className={link} href="/creation-site-internet/hossegor">Hossegor</Link>, et partout en France à distance. Je ne me déplace pas, tout se fait par écrit ou en appel.
            </p>
          </div>
          <div className="mt-10">
            <ButtonLink href="/a-propos" variant="ghost" arrow>Qui je suis</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
