import { ButtonLink } from "@/components/ui/Button";

export function CtaBanner({
  title = "Un site à faire, ou à refaire ?",
  steps,
  text = "Expliquez-moi votre idée avec le formulaire, ça prend quelques minutes. Je lis tout moi-même et je vous réponds par écrit.",
}: {
  title?: React.ReactNode;
  text?: string;
  steps?: { title: string; text: string }[];
}) {
  return (
    <section className="-mb-32 mt-32 bg-accent" aria-labelledby="cta-title">
      <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:items-end md:py-24">
        <div className="md:col-span-8">
          <h2 id="cta-title" className="display text-[clamp(2.4rem,6vw,4.75rem)] text-fg">{title}</h2>
          <p className="mt-6 max-w-xl text-[18px] leading-relaxed text-fg/80">{text}</p>
          {steps && (
            <ol className="mt-10 grid max-w-2xl gap-6 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-fg/25 pt-4">
                  <p className="text-[14px] font-semibold text-fg/60">Étape {i + 1}</p>
                  <p className="mt-1 text-[19px] font-semibold tracking-[-0.01em] text-fg">{s.title}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-fg/75">{s.text}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <ButtonLink href="/demarrer-un-projet" arrow className="hover:bg-canvas! hover:text-fg!">Me parler de votre projet</ButtonLink>
        </div>
      </div>
    </section>
  );
}
