import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const gains = [
  {
    title: "Être trouvé",
    text: "Quand quelqu'un cherche votre métier dans votre ville, c'est votre nom qu'il doit voir. Je soigne le référencement local dès le départ, pas après coup.",
  },
  {
    title: "Recevoir des demandes",
    text: "Un beau site qui ne fait pas sonner le téléphone ne sert à rien. Chaque page mène vers un appel, un message ou une réservation, et les demandes arrivent direct dans votre boîte mail.",
  },
  {
    title: "Garder la main",
    text: "Vos horaires ou vos tarifs changent ? Vous les modifiez vous-même. Le site est à votre nom et vous n'êtes lié à rien.",
  },
];

export function Gains() {
  return (
    <section className="mt-32 bg-fg py-24 text-canvas md:py-28" aria-labelledby="gains">
      <div className="container-x">
        <div className="grid gap-6 border-t border-canvas/30 pt-6 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <p className="eyebrow mb-4 text-accent!">Ce que vous y gagnez</p>
            <h2 id="gains" className="display text-[clamp(2.2rem,5vw,3.75rem)]">Un site qui <em>travaille</em> pour vous</h2>
          </Reveal>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {gains.map((g, i) => (
            <li key={g.title} className="border-t border-canvas/20 pt-6">
              <Reveal delay={i * 0.08}>
                <span className="display text-[44px] text-accent" aria-hidden>0{i + 1}</span>
                <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.02em]">{g.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-canvas/70">{g.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
