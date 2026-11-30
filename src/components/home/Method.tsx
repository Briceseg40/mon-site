import { method } from "@/content/method";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Method() {
  return (
    <section className="container-x mt-32" aria-labelledby="methode">
      <SectionHeading title={<span id="methode">Comment <em>ça se passe</em></span>} intro="Rien de compliqué, et vous savez toujours où on en est." />
      <Reveal>
        <ol className="border-t border-line-strong">
          {method.map((m, i) => (
            <li key={m.step} className="grid gap-2 border-b border-line-strong py-6 md:grid-cols-12 md:gap-8">
              <p className="text-[15px] font-semibold text-accent-ink md:col-span-1">{i + 1}</p>
              <h3 className="text-[20px] font-semibold tracking-[-0.02em] md:col-span-4">{m.title}</h3>
              <p className="text-[16px] leading-relaxed text-mute md:col-span-5">{m.text}</p>
              <p className="text-[14px] text-mute md:col-span-2 md:text-right">{m.duration}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
