import type { ComponentType } from "react";
import type { IconProps } from "@phosphor-icons/react";

export type IconComponent = ComponentType<IconProps>;

type Props = {
  icon: IconComponent;
  size?: number;
  className?: string;
  /** Si el icono transmite información por sí solo, describe aquí su significado. */
  label?: string;
};

/** Envoltorio único de iconos: Phosphor en peso light y mismo tamaño en todo el sitio. */
export default function Icon({ icon: Glyph, size = 24, className, label }: Props) {
  return (
    <Glyph
      size={size}
      weight="light"
      className={className}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable="false"
    />
  );
}
