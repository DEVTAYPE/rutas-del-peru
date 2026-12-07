import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

// Core + SplitText van en la primera carga (la intro del hero los necesita al instante).
if (typeof window !== "undefined") {
  gsap.registerPlugin(SplitText, useGSAP);
}

/**
 * ScrollTrigger se carga aparte, después de la hidratación: todo lo que depende del scroll
 * está fuera de la primera pantalla, así que no hace falta en la carga inicial.
 */
let stPromise: Promise<typeof ScrollTriggerType> | null = null;
export function loadScrollTrigger() {
  stPromise ??= import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
    gsap.registerPlugin(ScrollTrigger);
    return ScrollTrigger;
  });
  return stPromise;
}

/**
 * Ejecuta `setup` dentro del contexto de useGSAP cuando ScrollTrigger está listo.
 * Devuelve la limpieza para usar como retorno del callback de useGSAP.
 */
export function withScrollTrigger(
  context: gsap.Context,
  setup: (ScrollTrigger: typeof ScrollTriggerType) => void | (() => void),
) {
  let alive = true;
  let cleanup: void | (() => void);
  loadScrollTrigger().then((ST) => {
    if (!alive) return;
    context.add(() => {
      cleanup = setup(ST);
    });
  });
  return () => {
    alive = false;
    if (typeof cleanup === "function") cleanup();
  };
}

/** Una sola curva para todo el sitio (CLAUDE.md · Catálogo de animaciones). */
export const EASE = "power3.out";

/** Condiciones para gsap.matchMedia(). */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
} as const;

/** ¿El elemento ya está en pantalla al iniciar? Si es así no se anima (evita parpadeos). */
export function inViewNow(el: Element) {
  return el.getBoundingClientRect().top < window.innerHeight * 0.9;
}

export { gsap, SplitText, useGSAP };
