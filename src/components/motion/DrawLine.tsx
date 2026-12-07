"use client";

import { useRef } from "react";
import { gsap, useGSAP, withScrollTrigger, EASE, inViewNow } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * Línea que une los pasos de "Cómo funciona": se dibuja una sola vez al entrar.
 * Horizontal desde lg (scaleX) y vertical en pantallas menores (scaleY).
 */
export default function DrawLine({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    (context) =>
      withScrollTrigger(context, () => {
        const el = ref.current;
        if (!el) return;
        const mm = gsap.matchMedia();
        const draw = (prop: "scaleX" | "scaleY") => {
          if (inViewNow(el)) return;
          gsap.from(el, {
            [prop]: 0,
            duration: 1.2,
            ease: EASE,
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
        };
        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => draw("scaleX"));
        mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => draw("scaleY"));
        return () => mm.revert();
      }),
    { scope: ref },
  );

  return <span ref={ref} aria-hidden="true" className={cn("block origin-top lg:origin-left", className)} />;
}
