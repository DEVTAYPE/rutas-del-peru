import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  id: string;
  label: string;
  /** Texto pequeño a la derecha del label (p. ej. "opcional"). */
  hint?: string;
  help?: string;
  error?: string;
  success?: string;
  /**
   * Iconos ya renderizados (p. ej. <Icon icon={MapPinIcon} />). Se pasan como nodos para que,
   * cuando Field se usa dentro de un componente de cliente, el icono se renderice en el servidor
   * y no sume JS a la página.
   */
  icon?: ReactNode;
  errorIcon?: ReactNode;
  successIcon?: ReactNode;
  /** El control (input/select) debe usar `id`, y `describedBy(...)` en aria-describedby. */
  children: ReactNode;
  className?: string;
};

export const fieldIds = (id: string) => ({ help: `${id}-help`, error: `${id}-error`, success: `${id}-ok` });

/** ids de mensajes a pasar en aria-describedby. */
export function describedBy(id: string, { help, error, success }: { help?: string; error?: string; success?: string }) {
  const ids = fieldIds(id);
  return [help && ids.help, error && ids.error, success && ids.success].filter(Boolean).join(" ") || undefined;
}

/** Campo con label visible, icono opcional y mensajes junto al campo. */
export default function Field({ id, label, hint, help, error, success, icon, errorIcon, successIcon, children, className }: Props) {
  const ids = fieldIds(id);
  return (
    <div className={cn("grid min-w-0 gap-1.5", className)}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 font-medium text-text">
        {label}
        {hint && <span className="text-sm font-normal text-text-muted">{hint}</span>}
      </label>
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute top-1/2 left-3.5 flex -translate-y-1/2 text-text-muted">
            {icon}
          </span>
        )}
        {children}
      </div>
      {help && !error && (
        <p id={ids.help} className="text-sm text-text-muted">
          {help}
        </p>
      )}
      {error && (
        <p id={ids.error} className="flex items-center gap-1.5 text-sm text-error">
          {errorIcon}
          {error}
        </p>
      )}
      {success && !error && (
        <p id={ids.success} className="flex items-center gap-1.5 text-sm text-success">
          {successIcon}
          {success}
        </p>
      )}
    </div>
  );
}
