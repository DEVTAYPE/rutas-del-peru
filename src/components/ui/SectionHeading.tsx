import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";
import SplitTitle from "@/components/motion/SplitTitle";
import { cn } from "@/lib/cn";

type Props = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  /** Texto o acción alineados a la derecha (patrón "título grande + acción", referencia 1). */
  aside?: ReactNode;
  tone?: "light" | "dark";
  animate?: boolean;
  className?: string;
};

export default function SectionHeading({ id, eyebrow, title, aside, tone = "light", animate = true, className }: Props) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-12 gap-y-6", className)}>
      <div className="grid gap-5">
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        {animate ? (
          <SplitTitle id={id} className="max-w-[17ch] text-h2">
            {title}
          </SplitTitle>
        ) : (
          <h2 id={id} className="max-w-[17ch] text-h2">
            {title}
          </h2>
        )}
      </div>
      {aside && (
        <div
          className={cn(
            "grid max-w-[42ch] justify-items-start gap-3",
            tone === "dark" ? "text-text-inverse-muted" : "text-text-muted",
          )}
        >
          {aside}
        </div>
      )}
    </div>
  );
}
