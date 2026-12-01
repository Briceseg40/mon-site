import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cities, getCity } from "@/content/cities";
import { services } from "@/content/services";
import { projects } from "@/content/projects";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/layout/PageHeader";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd, breadcrumb, faqPage } from "@/lib/jsonld";

type Params = { params: Promise<{ ville: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return cities.map((c) => ({ ville: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCity((await params).ville);
  if (!c) return {};
  return { title: c.title, description: c.description, alternates: { canonical: `/creation-site-internet/${c.slug}` } };
}

export default async function CityPage({ params }: Params) {
  const city = getCity((await params).ville);
  if (!city) notFound();
  const path = `/creation-site-internet/${city.slug}`;
  const others = cities.filter((c) => c.slug !== city.slug);

  return (
    <>
      <JsonLd
        data={[
          breadcrumb([{ name: city.title, path }]),
          faqPage(city.faq),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: city.title,
            serviceType: "Création de site internet",
            provider: { "@type": "ProfessionalService", name: siteConfig.brand.name, url: siteConfig.url },
            areaServed: { "@type": "City", name: city.name, address: { "@type": "PostalAddress", postalCode: city.postalCode, addressCountry: "FR" } },
            url: `${siteConfig.url}${path}`,
          },
        ]}
      />
      <PageHeader eyebrow={`${city.name} et alentours`} title={<>Création de site internet à <em>{city.name}</em>.</>} intro={city.intro}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/demarrer-un-projet" arrow>Me parler de votre projet</ButtonLink>
          <ButtonLink href="/realisations" variant="ghost">Voir mes projets</ButtonLink>
        </div>
      </PageHeader>

      <section className="container-x">
        <Reveal className="max-w-3xl space-y-6 text-[18px] leading-relaxed text-fg/85">
          {city.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
      </section>

      <section className="container-x mt-28">
        <SectionHeading eyebrow="Ce que je fais" title={<>Pour votre activité à <em>{city.name}</em>.</>} />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.id}>
              <Link href={`/services#${s.id}`} className="card block h-full p-7 transition-colors hover:border-line-strong">
                <h3 className="text-[19px] font-medium">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">{s.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-28">
        <SectionHeading eyebrow="Réalisations" title={<>Ce que j&apos;ai <em>déjà fait</em>.</>} />
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {projects.filter((p) => p.featured).map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </section>

      <section className="container-x mt-28">
        <SectionHeading eyebrow="Questions" title={<>Questions pratiques.</>} />
        <div className="divide-y divide-line border-y border-line">
          {city.faq.map((f) => (
            <div key={f.q} className="py-6">
              <h3 className="text-[18px] font-medium">{f.q}</h3>
              <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-mute">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-[15px] text-mute">
          Je travaille aussi à{" "}
          {others.map((c, i) => (
            <span key={c.slug}>
              {i > 0 && (i === others.length - 1 ? " et à " : ", à ")}
              <Link className="text-fg underline underline-offset-4 hover:text-accent" href={`/creation-site-internet/${c.slug}`}>{c.name}</Link>
            </span>
          ))}
          , et partout ailleurs à distance.
        </p>
      </section>

      <CtaBanner title={<>Un projet à {city.name} ?</>} />
    </>
  );
}
