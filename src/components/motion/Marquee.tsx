import { cn } from "@/lib/cn";

type Props = { items: string[]; label: string; className?: string };

/**
 * Patrón 11 · Marquee infinito en CSS puro (sin JS).
 * Se pausa con hover/foco y se detiene con prefers-reduced-motion (globals.css).
 */
export default function Marquee({ items, label, className }: Props) {
  return (
    <div className={cn("marquee", className)} role="region" aria-label={label}>
      <div className="marquee-track">
        <ul className="marquee-group">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ul className="marquee-group" aria-hidden="true">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
