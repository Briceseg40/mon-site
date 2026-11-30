"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, projectCta } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { Arrow } from "@/components/ui/Button";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme le menu mobile à chaque changement de page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-canvas">
        Aller au contenu
      </a>
      <div className={`border-b transition-colors duration-300 ${scrolled || open ? "border-line-strong bg-canvas/95 backdrop-blur" : "border-transparent"}`}>
        <div className="container-x flex h-16 items-center justify-between">
          <Logo />

          <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-[15px] underline-offset-[6px] transition-colors hover:text-fg ${
                  isActive(item.href) ? "text-fg underline decoration-accent decoration-2" : "text-mute"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href={projectCta.href} className="group inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2 text-[14px] font-medium text-canvas transition-colors hover:bg-accent hover:text-fg">
              {projectCta.label}
              <Arrow />
            </Link>
          </nav>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-md border border-line-strong md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span className={`absolute left-0 top-0 h-px w-4 bg-fg transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-px w-4 bg-fg transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-mobile" className="fade-in fixed inset-0 top-16 z-40 bg-canvas md:hidden">
          <nav aria-label="Navigation mobile" className="container-x flex h-full flex-col pb-10 pt-8">
            {[{ href: "/", label: "Accueil" }, ...nav].map((item, i) => (
              <div key={item.href} className="rise" style={{ animationDelay: `${0.04 * i}s` }}>
                <Link href={item.href} className="flex items-baseline justify-between border-b border-line-strong py-5 text-4xl font-semibold tracking-[-0.035em]">
                  {item.label}
                </Link>
              </div>
            ))}
            <Link href={projectCta.href} className="mt-auto flex items-center justify-center gap-2 rounded-md bg-fg py-4 text-[16px] font-medium text-canvas">
              {projectCta.label}
              <Arrow />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
