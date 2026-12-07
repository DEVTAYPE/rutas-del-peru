"use client";

import { useEffect, useState, type ReactNode } from "react";
import Stepper from "@/components/ui/Stepper";

/** Muestra el valor real de un token leyendo la variable CSS (así el hex no se duplica en TSX). */
export function TokenSwatch({ name }: { name: string }) {
  const [value, setValue] = useState("");
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setValue(getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim()),
    );
    return () => cancelAnimationFrame(id);
  }, [name]);
  return (
    <div className="grid min-w-0 gap-2">
      <span className="h-20 rounded-md border border-border" style={{ background: `var(--${name})` }} />
      <span className="text-sm font-semibold break-words">{name}</span>
      <span className="text-sm text-text-muted [font-family:ui-monospace,Consolas,monospace]">{value || "…"}</span>
    </div>
  );
}

export function PreviewStepper({ minusIcon, plusIcon }: { minusIcon: ReactNode; plusIcon: ReactNode }) {
  const [value, setValue] = useState(2);
  return (
    <Stepper
      id="preview-viajeros"
      label="Viajeros"
      value={value}
      onChange={setValue}
      minusIcon={minusIcon}
      plusIcon={plusIcon}
    />
  );
}
