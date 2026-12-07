"use client";

import { useRef, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, withScrollTrigger, EASE, MQ, inViewNow } from "@/lib/gsap";

type Props = {
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  children: ReactNode;
};

/**
 * Patrón 3 · Título por líneas: cada línea sube desde una máscara al entrar en pantalla.
 * SplitText mantiene el texto accesible (aria: "auto" por defecto).
 */
export default function SplitTitle({ as: Tag = "h2", id, className, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    (context) =>
      withScrollTrigger(context, () => {
        const el = ref.current;
        if (!el) return;
        const mm = gsap.matchMedia();
        mm.add(MQ.motion, () => {
          if (inViewNow(el)) return;
          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 100,
                duration: 0.8,
                stagger: 0.08,
                ease: EASE,
                scrollTrigger: { trigger: el, start: "top 85%", once: true },
              }),
          });
          return () => split.revert();
        });
        return () => mm.revert();
      }),
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
