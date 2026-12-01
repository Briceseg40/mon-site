import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const pains = [
  {
    title: "Pas le temps",
    pain: "Vous avez une entreprise à faire tourner, pas des soirées à passer sur un site.",
    answer: "Vous me racontez votre métier, je m'occupe du reste. Vous validez, c'est tout.",
  },
  {
    title: "Le jargon",
    pain: "Hébergement, nom de domaine, référencement… On vous perd en deux phrases.",
    answer: "Je vous explique avec des mots normaux. Si un terme vous échappe, c'est à moi de mieux le dire.",
  },
  {
    title: "Personne ne vous trouve",
    pain: "Vous tapez votre métier et votre ville sur Google, et ce sont les autres qui sortent.",
    answer: "Je construis le site pour qu'il remonte sur les recherches de votre coin, dès la mise en ligne.",
  },
  {
    title: "Un site qui date",
    pain: "Il a été fait il y a des années, il s'affiche mal sur téléphone et vous n'osez plus le montrer.",
    answer: "Je garde ce qui marche et je refais le reste, sans vous faire perdre votre place sur Google.",
  },
];

export function Pains() {
  return (
    <section className="container-x mt-32" aria-labelledby="soucis">
      <SectionHeading
        eyebrow="Ce qu'on me dit souvent"
        title={<span id="soucis">Un site, vous savez qu&apos;il en faut un. <em>Le reste est flou.</em></span>}
      />
      <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-line-strong bg-line-strong sm:grid-cols-2">
        {pains.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05} className="bg-canvas p-7 md:p-9">
            <h3 className="text-[22px] font-semibold tracking-[-0.02em]">{p.title}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-mute">{p.pain}</p>
            <p className="mt-5 flex gap-3 text-[16px] leading-relaxed text-fg">
              <span className="mt-2 size-2 shrink-0 bg-accent" aria-hidden />
              {p.answer}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
