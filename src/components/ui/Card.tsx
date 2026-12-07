import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Se eleva con hover (solo con mouse). */
  interactive?: boolean;
};

/** Tarjeta base: radio 24, borde fino; la sombra suave solo aparece al elevarse. */
export default function Card({ as: Tag = "div", children, className, interactive }: Props) {
  return (
    <Tag
      className={cn(
        "rounded-lg border border-border bg-surface-elevated p-6",
        interactive &&
          "transition-[translate,box-shadow] duration-500 ease-out [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:shadow-soft",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
