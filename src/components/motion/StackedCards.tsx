"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, withScrollTrigger, MQ } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * ★ Patrón 7 · Tarjetas apiladas (PIEZA FIRMA).
 * - Cada [data-stack-card] queda sticky. Su `top` se calcula para que la tarjeta entera se vea
 *   antes de fijarse, aunque sea más alta que la pantalla (móvil).
 * - Cuando la siguiente la cubre, la de atrás baja a scale 0.94 (0.97 en móvil) y se oscurece un poco.
 * - Con reduced-motion: sticky sí, sin scale ni velo. Sin JS: sticky solo en pantallas amplias (CSS).
 */
export default function StackedCards({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (context) => {
      const root = ref.current;
      if (!root) return;
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", root);

      // Posición sticky: inmediata, no depende de ScrollTrigger
      const placeCards = () => {
        const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
        cards.forEach((card, i) => {
          const base = headerH + 28 + i * 14;
          const fitTop = window.innerHeight - card.offsetHeight - 16;
          card.style.position = "sticky";
          card.style.top = `${Math.round(Math.min(base, fitTop))}px`;
        });
      };
      placeCards();
      window.addEventListener("resize", placeCards);

      const stopScroll = withScrollTrigger(context, (ScrollTrigger) => {
        const onResize = () => ScrollTrigger.refresh();
        window.addEventListener("resize", onResize);
        const mm = gsap.matchMedia();
        mm.add({ desktop: MQ.desktop, mobile: MQ.mobile }, (ctx) => {
          const scaleTo = ctx.conditions?.desktop ? 0.94 : 0.97;
          cards.forEach((card, i) => {
            const next = cards[i + 1];
            if (!next) return;
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: next,
                  start: "top bottom",
                  end: () => `top ${parseFloat(next.style.top) || 0}px`,
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              })
              .fromTo(
                card.querySelector("[data-stack-inner]"),
                { scale: 1 },
                { scale: scaleTo, ease: "none", transformOrigin: "50% 0%" },
                0,
              )
              .fromTo(card.querySelector("[data-stack-veil]"), { opacity: 0 }, { opacity: 1, ease: "none" }, 0);
          });
        });
        return () => {
          window.removeEventListener("resize", onResize);
          mm.revert();
        };
      });

      return () => {
        window.removeEventListener("resize", placeCards);
        stopScroll();
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("grid", className)}>
      {children}
    </div>
  );
}
