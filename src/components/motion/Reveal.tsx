"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, withScrollTrigger, EASE, MQ, inViewNow } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Si se indica, anima los hijos directos (o `selector`) con este escalonado. */
  stagger?: number;
  selector?: string;
  y?: number;
  id?: string;
};

/** Patrón 2 · Revelado al scroll: fade-up una sola vez. Sin JS o con reduced-motion se ve todo. */
export default function Reveal({ children, as: Tag = "div", className, stagger, selector, y = 24, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    (context) =>
      withScrollTrigger(context, () => {
        const root = ref.current;
        if (!root) return;
        const mm = gsap.matchMedia();
        mm.add(MQ.motion, () => {
          const pool = stagger !== undefined ? (selector ? root.querySelectorAll(selector) : root.children) : [root];
          const targets = Array.from(pool).filter((el) => !inViewNow(el));
          if (!targets.length) return;
          gsap.from(targets, {
            autoAlpha: 0,
            y,
            duration: 0.8,
            ease: EASE,
            stagger: stagger ?? 0,
            scrollTrigger: { trigger: root, start: "top 85%", once: true },
          });
        });
        return () => mm.revert();
      }),
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
