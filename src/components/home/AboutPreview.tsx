import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const link = "text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export function AboutPreview() {
  const { person } = siteConfig;
  return (
    <section className="container-x mt-32" aria-labelledby="a-propos">
      <div className="grid gap-10 border-t border-fg pt-6 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <h2 id="a-propos" className="display text-[clamp(2.2rem,5vw,3.75rem)]">
            Pas d&apos;agence, <em>juste moi</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
          <div className="space-y-5 text-[17px] leading-relaxed text-fg/80">
            <p>
              J&apos;ai {person.age} ans et je suis en {person.studies} à l&apos;{person.school}. Le développement web, c&apos;est ma passion.
              C&apos;est pour ça que je code aussi sur mon temps libre, des applis comme GreenFrigo ou des sites comme ceux plus haut.
            </p>
            <p>
              Si vous m&apos;écrivez, c&apos;est moi qui réponds. Les maquettes et le code, c&apos;est moi aussi, donc rien ne se perd en route.
            </p>
            <p>
              Je suis à <Link className={link} href="/creation-site-internet/anglet">Anglet</Link> et je travaille pour tout le Pays basque et le sud des Landes,
              de <Link className={link} href="/creation-site-internet/saint-jean-de-luz">Saint-Jean-de-Luz</Link> à{" "}
              <Link className={link} href="/creation-site-internet/hossegor">Hossegor</Link>. Je ne me déplace pas, tout se fait par écrit ou en appel.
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
