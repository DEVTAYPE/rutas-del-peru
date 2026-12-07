"use client";

import type { ReactNode } from "react";

type Props = {
  id: string;
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  name?: string;
  /** Iconos renderizados en el servidor (Phosphor Minus / Plus). */
  minusIcon: ReactNode;
  plusIcon: ReactNode;
};

const btn =
  "grid size-11 place-items-center rounded-sm text-text transition-colors duration-300 hover:bg-surface disabled:opacity-40";

/** Contador de viajeros con botones táctiles de 44 px. */
export default function Stepper({ id, label, value, min = 1, max = 20, onChange, name, minusIcon, plusIcon }: Props) {
  const labelId = `${id}-label`;
  return (
    <div className="grid gap-1.5">
      <span id={labelId} className="font-medium text-text">
        {label}
      </span>
      <div
        role="group"
        aria-labelledby={labelId}
        className="inline-flex w-fit items-center gap-1 rounded-md border border-border-strong bg-surface-elevated p-1"
      >
        <button
          type="button"
          className={btn}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label="Quitar un viajero"
          aria-controls={id}
        >
          {minusIcon}
        </button>
        <output id={id} aria-live="polite" className="min-w-[3ch] text-center font-semibold tabular-nums">
          {value}
        </output>
        <button
          type="button"
          className={btn}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label="Agregar un viajero"
          aria-controls={id}
        >
          {plusIcon}
        </button>
      </div>
      {name && <input type="hidden" name={name} value={value} />}
    </div>
  );
}
