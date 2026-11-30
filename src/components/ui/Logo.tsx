import Link from "next/link";
import { siteConfig } from "@/config/site";

/** Logo texte : le nom, avec un carré orange en guise de point. */
export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-baseline gap-1.5 text-[17px] font-semibold tracking-[-0.02em]">
      {siteConfig.brand.name}
      <span className="inline-block size-[7px] bg-accent transition-transform duration-200 group-hover:rotate-45" aria-hidden />
      <span className="sr-only">, accueil</span>
    </Link>
  );
}
