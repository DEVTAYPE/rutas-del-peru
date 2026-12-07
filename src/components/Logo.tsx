import { cn } from "@/lib/cn";

type Props = {
  variant?: "header" | "footer";
  className?: string;
};

/**
 * Logo SOLO TEXTO (wordmark). Sin monogramas ni símbolos (CLAUDE.md · Logo).
 * Fraunces 600 + subtítulo en Commissioner 600, mayúsculas espaciadas.
 */
export default function Logo({ variant = "header", className }: Props) {
  const footer = variant === "footer";
  return (
    <span className={cn("inline-grid leading-none", footer ? "gap-3" : "gap-1.5", className)}>
      <span
        className={cn(
          "font-display font-semibold tracking-[-0.01em]",
          footer ? "text-[clamp(2.5rem,1.6rem+3.6vw,4rem)]" : "text-[1.375rem]",
        )}
      >
        Rutas del Perú
      </span>
      <span
        className={cn(
          "font-sans font-semibold tracking-[0.22em] uppercase opacity-85",
          footer ? "text-[0.75rem]" : "text-[0.625rem]",
        )}
      >
        Agencia de viajes
      </span>
    </span>
  );
}
