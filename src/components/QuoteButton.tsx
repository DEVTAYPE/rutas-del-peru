"use client";

import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/buttonClass";

export const QUOTE_EVENT = "cotizar:destino";

/**
 * "Cotizar este viaje": baja al formulario y deja elegido el destino.
 * Sin JS sigue siendo un enlace normal a #cotizar. El contenido (texto + flecha) llega del servidor.
 */
export default function QuoteButton({ destino, children }: { destino: string; children: ReactNode }) {
  return (
    <a
      href="#cotizar"
      className={buttonClass("primary")}
      onClick={() => window.dispatchEvent(new CustomEvent(QUOTE_EVENT, { detail: destino }))}
    >
      {children}
    </a>
  );
}
