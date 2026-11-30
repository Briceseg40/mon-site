import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title, intro, aside }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; aside?: ReactNode }) {
  return (
    <div className="mb-12 grid gap-6 border-t border-fg pt-6 md:mb-16 md:grid-cols-12 md:items-end">
      <Reveal className="md:col-span-8">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="display text-[clamp(2.2rem,5vw,3.75rem)]">{title}</h2>
        {intro && <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-mute">{intro}</p>}
      </Reveal>
      {aside && <Reveal delay={0.1} className="md:col-span-4 md:justify-self-end">{aside}</Reveal>}
    </div>
  );
}
