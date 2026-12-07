"use client";

import { useRef } from "react";
import { gsap, useGSAP, withScrollTrigger, EASE, MQ } from "@/lib/gsap";

/**
 * Patrón 10 · Contador que sube al entrar en pantalla.
 * Parte del kit base. NO se usa en la portada: el BRIEF no tiene cifras reales y no se inventan.
 * Sin JS o con reduced-motion se ve el número final.
 */
export default function Counter({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    (context) =>
      withScrollTrigger(context, () => {
        const el = ref.current;
        if (!el) return;
        const mm = gsap.matchMedia();
        mm.add(MQ.motion, () => {
          const state = { n: 0 };
          gsap.to(state, {
            n: value,
            duration: 1.2,
            ease: EASE,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
            onUpdate: () => {
              el.textContent = `${Math.round(state.n).toLocaleString("es-PE")}${suffix}`;
            },
          });
        });
        return () => mm.revert();
      }),
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString("es-PE")}
      {suffix}
    </span>
  );
}
