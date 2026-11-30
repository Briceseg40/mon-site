import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "link";

const styles: Record<Variant, string> = {
  primary: "bg-fg text-canvas hover:bg-accent hover:text-fg",
  ghost: "border border-fg/25 text-fg hover:border-fg",
  link: "text-fg underline decoration-fg/30 underline-offset-4 hover:decoration-accent px-0! py-0!",
};

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-md px-5 py-3 text-[15px] font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`size-4 transition-transform duration-200 group-hover:translate-x-0.5 ${className}`}>
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant; arrow?: boolean; children: ReactNode };

export function ButtonLink({ variant = "primary", arrow = false, className = "", children, ...rest }: LinkProps) {
  return (
    <Link className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}

type BtnProps = ComponentProps<"button"> & { variant?: Variant; arrow?: boolean };

export function Button({ variant = "primary", arrow = false, className = "", children, ...rest }: BtnProps) {
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
