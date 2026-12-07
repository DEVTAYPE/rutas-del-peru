"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import { gsap, loadScrollTrigger } from "@/lib/gsap";

/**
 * Lenis solo en escritorio con mouse (sin pantalla táctil y sin reduced-motion), sincronizado con
 * ScrollTrigger (patrón de la documentación de Lenis). Lenis y ScrollTrigger se cargan con import().
 * Además refresca ScrollTrigger cuando cargan las fuentes y las imágenes.
 */
export default function SmoothScroll() {
  useEffect(() => {
    let lenis: Lenis | undefined;
    let cancelled = false;
    let refresh: (() => void) | undefined;
    const tick = (time: number) => lenis?.raf(time * 1000);

    const stReady = loadScrollTrigger().then((ScrollTrigger) => {
      if (cancelled) return ScrollTrigger;
      refresh = () => ScrollTrigger.refresh();
      document.fonts?.ready.then(refresh);
      if (document.readyState === "complete") refresh();
      else window.addEventListener("load", refresh);
      return ScrollTrigger;
    });

    const canSmooth =
      window.matchMedia("(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches &&
      navigator.maxTouchPoints === 0;

    if (canSmooth) {
      Promise.all([import("lenis"), stReady]).then(([{ default: LenisCtor }, ScrollTrigger]) => {
        if (cancelled) return;
        const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
        lenis = new LenisCtor({ autoRaf: false, anchors: { offset: -(headerH + 24) } });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      });
    }

    return () => {
      cancelled = true;
      if (refresh) window.removeEventListener("load", refresh);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  return null;
}
