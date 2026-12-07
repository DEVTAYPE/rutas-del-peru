import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";

/** Clases del botón del sistema (sin dependencias, usable en componentes de cliente). */
export function buttonClass(variant: ButtonVariant = "primary", size: "md" | "sm" = "md", className?: string) {
  return cn("btn", `btn--${variant}`, size === "sm" && "btn--sm", className);
}
