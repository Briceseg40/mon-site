"use client";

import { useEffect, useRef, useState, type HTMLAttributes } from "react";

type Props = HTMLAttributes<HTMLDivElement> & { delay?: number };

/** Apparition douce au défilement, en CSS. Rien ne bouge si l'utilisateur préfère moins d'animations. */
export function Reveal({ delay = 0, className = "", style, children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${shown ? "is-in" : ""} ${className}`} style={{ ...style, transitionDelay: `${delay}s` }} {...rest}>
      {children}
    </div>
  );
}
