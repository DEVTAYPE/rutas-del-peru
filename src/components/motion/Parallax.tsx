"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, withScrollTrigger, MQ } from "@/lib/gsap";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  /** Recorrido en escritorio (yPercent). Máximo ±8 según DIRECCION.md. */
  amount?: number;
  /** Recorrido en móvil: reducido, no apagado (pedido del BRIEF). */
  mobileAmount?: number;
  /** "center": de −a a +a mientras cruza la pantalla. "exit": de 0 a +a al salir (hero). */
  mode?: "center" | "exit";
};

/**
 * Patrón 5 · Parallax suave con transform (nunca background-attachment: fixed).
 * El contenedor recorta; la capa interna mide 120 % de alto para no dejar huecos.
 */
export default function Parallax({ children, className, amount = 8, mobileAmount = 4, mode = "center" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (context) =>
      withScrollTrigger(context, () => {
        const wrap = ref.current;
        const layer = wrap?.firstElementChild;
        if (!wrap || !layer) return;
        const mm = gsap.matchMedia();
        const run = (a: number) => {
          const exit = mode === "exit";
          gsap.fromTo(
            layer,
            { yPercent: exit ? 0 : -a },
            {
              yPercent: a,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: exit ? "top top" : "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        };
        mm.add(MQ.desktop, () => run(amount));
        mm.add(MQ.mobile, () => run(mobileAmount));
        return () => mm.revert();
      }),
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <div className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">{children}</div>
    </div>
  );
}
