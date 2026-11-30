import Link from "next/link";
import { nav, projectCta, siteConfig } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { cities } from "@/content/cities";

export function Footer() {
  const socials = Object.entries(siteConfig.socials).filter(([, url]) => url);
  const labels: Record<string, string> = { github: "GitHub", linkedin: "LinkedIn", malt: "Malt" };
  return (
    <footer className="relative bg-fg text-canvas">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-canvas/60">
            Je fais des sites et des applis web depuis Anglet, pour des gens du Pays basque et d&apos;ailleurs.
          </p>
        </div>
        <div className="md:col-span-2">
          <p className="mb-5 text-[13px] font-medium text-canvas/40">Le site</p>
          <ul className="space-y-3 text-[15px]">
            {nav.map((n) => (
              <li key={n.href}><Link className="text-canvas/60 transition-colors hover:text-canvas" href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link className="text-canvas/60 transition-colors hover:text-canvas" href={projectCta.href}>{projectCta.label}</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="mb-5 text-[13px] font-medium text-canvas/40">Contact</p>
          <ul className="space-y-3 text-[15px]">
            {siteConfig.email && (
              <li><a className="text-canvas/60 transition-colors hover:text-canvas" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            )}
            {socials.map(([k, url]) => (
              <li key={k}><a className="text-canvas/60 transition-colors hover:text-canvas" href={url} target="_blank" rel="noopener noreferrer">{labels[k] ?? k}</a></li>
            ))}
            <li><Link className="text-canvas/60 transition-colors hover:text-canvas" href={projectCta.href}>Formulaire de projet</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="mb-5 text-[13px] font-medium text-canvas/40">Informations</p>
          <ul className="space-y-3 text-[15px]">
            <li><Link className="text-canvas/60 transition-colors hover:text-canvas" href="/mentions-legales">Mentions légales</Link></li>
            <li><Link className="text-canvas/60 transition-colors hover:text-canvas" href="/confidentialite">Politique de confidentialité</Link></li>
          </ul>
          <p className="mb-5 text-[13px] font-medium text-canvas/40 mt-10">Où je travaille</p>
          <ul className="space-y-3 text-[15px]">
            {cities.map((c) => (
              <li key={c.slug}><Link className="text-canvas/60 transition-colors hover:text-canvas" href={`/creation-site-internet/${c.slug}`}>Site internet à {c.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-canvas/10 py-6 text-[13px] text-canvas/40 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.brand.name}</p>
        <p>Codé à la main, sans template.</p>
      </div>
    </footer>
  );
}
