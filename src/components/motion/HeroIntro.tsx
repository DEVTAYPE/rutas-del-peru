"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, EASE } from "@/lib/gsap";

/**
 * Patrón 1 · Intro del hero (MOMENTO WOW) — parte de texto.
 * La foto y el telón se animan en CSS desde la primera pintura (globals.css), así el LCP no espera a JS.
 *
 * Elementos con data-intro="eyebrow | title | lead | action | meta".
 * Mientras se hidrata, el CSS los oculta solo si <html> tiene la clase `js` (script inline del layout);
 * aquí se fijan los estados iniciales y se agrega `intro-ready`. Plan B: el layout la agrega a los 3.5 s.
 */
export default function HeroIntro({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      const html = document.documentElement;
      const ready = () => html.classList.add("intro-ready");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Sin movimiento, o si el plan B ya mostró el contenido: no animar (evita un salto visible)
      if (!root || reduce || html.classList.contains("intro-ready")) {
        ready();
        return;
      }
      const q = (key: string) => root.querySelectorAll(`[data-intro="${key}"]`);
      const title = root.querySelector('[data-intro="title"]');
      if (!title) {
        ready();
        return;
      }

      const split = SplitText.create(title, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          const tl = gsap
            .timeline({ defaults: { ease: EASE } })
            .from(q("eyebrow"), { autoAlpha: 0, y: 24, duration: 0.7 }, 0.1)
            .from(self.lines, { yPercent: 100, duration: 0.9, stagger: 0.1 }, 0.15)
            .from(q("lead"), { autoAlpha: 0, y: 24, duration: 0.8 }, 0.55)
            .from(q("action"), { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.08 }, 0.65)
            .from(q("meta"), { autoAlpha: 0, duration: 0.8 }, 0.75);
          ready();
          return tl;
        },
      });
      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
