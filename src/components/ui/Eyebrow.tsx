import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  tone?: "light" | "dark";
};

/** Etiqueta en píldora con punto de acento (patrón de la referencia 2). */
export default function Eyebrow({ children, tone = "light", className, ...rest }: Props) {
  const dark = tone === "dark";
  return (
    <span
      {...rest}
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full border px-3 py-[7px] text-sm leading-none font-semibold tracking-[0.14em] uppercase",
        dark ? "border-border-inverse text-text-inverse-muted" : "border-border-strong text-text-muted",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 flex-none rounded-full", dark ? "bg-accent-on-dark" : "bg-accent")} />
      {children}
    </span>
  );
}
