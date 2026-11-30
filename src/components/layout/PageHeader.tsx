import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="pb-14 pt-32 md:pb-20 md:pt-40">
      <div className="container-x">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <h1 className="display max-w-4xl text-[clamp(2.8rem,7vw,5.75rem)]">{title}</h1>
        {intro && <p className="mt-7 max-w-2xl text-[18px] leading-relaxed text-mute md:text-[19px]">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
