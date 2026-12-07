import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import Icon, { type IconComponent } from "./Icon";
import { buttonClass, type ButtonVariant as Variant } from "./buttonClass";

type Common = {
  variant?: Variant;
  size?: "md" | "sm";
  /** Icono a la izquierda del texto. */
  icon?: IconComponent;
  /** Flecha a la derecha que se desplaza con el hover. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type AsLink = Common & { href: string; external?: boolean } & Omit<ComponentPropsWithoutRef<"a">, "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

/**
 * Botón del sistema. Los hovers (relleno desde la izquierda, flecha) son CSS (globals.css).
 * Con `href` se renderiza como enlace.
 */
export default function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", icon, arrow, className, children } = props;
  const content = (
    <>
      {icon && <Icon icon={icon} size={20} />}
      <span>{children}</span>
      {arrow && <Icon icon={ArrowRightIcon} size={20} className="btn-arrow" />}
    </>
  );

  if (props.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { variant: _v, size: _s, icon: _i, arrow: _a, className: _c, children: _ch, external, ...rest } = props;
    return (
      <a
        {...rest}
        className={buttonClass(variant, size, className)}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
        {external && !arrow && (
          <>
            <Icon icon={ArrowUpRightIcon} size={16} className="opacity-70" />
            <span className="sr-only">(se abre en una pestaña nueva)</span>
          </>
        )}
      </a>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _v, size: _s, icon: _i, arrow: _a, className: _c, children: _ch, ...rest } = props;
  return (
    <button type="button" {...rest} className={buttonClass(variant, size, className)}>
      {content}
    </button>
  );
}
