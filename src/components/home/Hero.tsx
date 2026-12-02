import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

const perks = ["Un seul interlocuteur", "Fait sur mesure", "Le site est à vous", "Tout à distance"];

const facts: [string, string][] = [
  ["Basé à", "Anglet"],
  ["Zone", "Pays basque et sud des Landes, et partout en France à distance"],
  ["En parallèle", "BUT Informatique, IUT de Bayonne"],
  ["Chaque site", "Dessiné sur mesure, jamais tiré d'un modèle"],
  ["Interlocuteur", "Moi, du premier message à la mise en ligne"],
];

export function Hero() {
  return (
    <section className="pb-24 pt-32 md:pb-32 md:pt-44">
      <div className="container-x">
        <h1 className="display max-w-5xl text-[clamp(2.8rem,7.2vw,6.2rem)]">
          Vous avez l&apos;idée, <em>je la code</em>. De&nbsp;A&nbsp;à&nbsp;Z, depuis Anglet.
        </h1>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="rise lg:col-span-6">
            <p className="text-[18px] leading-relaxed text-fg/80 md:text-[20px]">
              Moi c&apos;est {siteConfig.person.firstName}, {siteConfig.person.age} ans, et le développement web c&apos;est ma passion. Je ne pars
              jamais d&apos;un modèle. Votre site, c&apos;est la continuité de votre entreprise. Il la représente, alors je le dessine
              pour elle et pour personne d&apos;autre.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/demarrer-un-projet" arrow>Me parler de votre projet</ButtonLink>
              <ButtonLink href="/realisations" variant="ghost">Voir mes projets</ButtonLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-medium">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <span className="size-2 bg-accent" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <dl className="rise divide-y divide-line-strong border-y border-line-strong text-[15px] lg:col-span-5 lg:col-start-8" style={{ animationDelay: "0.1s" }}>
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-3.5">
                <dt className="font-medium text-accent-ink">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
