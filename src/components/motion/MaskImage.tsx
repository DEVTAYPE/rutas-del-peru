"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, withScrollTrigger, EASE, MQ, inViewNow } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/**
 * Patrón 4 · Imagen con máscara: revelado con clip-path (de abajo hacia arriba) al entrar en pantalla.
 * Disponible en el kit; en la portada no se usa (un solo efecto llamativo por sección).
 */
export default function MaskImage({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (context) =>
      withScrollTrigger(context, () => {
        const el = ref.current;
        if (!el) return;
        const mm = gsap.matchMedia();
        mm.add(MQ.motion, () => {
          if (inViewNow(el)) return;
          const tl = gsap.timeline({
            defaults: { ease: EASE },
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
          tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0);
          if (el.firstElementChild) tl.fromTo(el.firstElementChild, { scale: 1.08 }, { scale: 1, duration: 1.2 }, 0);
        });
        return () => mm.revert();
      }),
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      {children}
    </div>
  );
}
