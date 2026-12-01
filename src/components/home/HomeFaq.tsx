import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Faq } from "@/components/ui/Faq";

export function HomeFaq() {
  return (
    <section className="container-x mt-32" aria-labelledby="questions">
      <SectionHeading
        eyebrow="Questions"
        title={<span id="questions">Ce qu&apos;on me demande <em>avant de se lancer</em></span>}
        intro="Si la vôtre n'y est pas, posez-la dans le formulaire. Il n'y a pas de question bête quand on parle de son entreprise."
      />
      <Reveal className="md:ml-[calc(100%/12*4)]">
        <Faq />
      </Reveal>
    </section>
  );
}
