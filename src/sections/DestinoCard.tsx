import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { TreeIcon } from "@phosphor-icons/react/dist/ssr/Tree";
import Icon, { type IconComponent } from "@/components/ui/Icon";
import Picture from "@/components/ui/Picture";
import QuoteButton from "@/components/QuoteButton";
import { arrowIcon } from "@/components/serverIcons";
import { DunaOasisIcon, TerrazasAndinasIcon } from "@/components/icons/custom";
import type { Destino, DestinoIcon } from "@/data/content";
import { cn } from "@/lib/cn";

const ICONS: Record<DestinoIcon, IconComponent> = {
  terrazas: TerrazasAndinasIcon,
  duna: DunaOasisIcon,
  tree: TreeIcon,
};

const TONES = {
  elevated: { card: "bg-surface-elevated border-border text-text", muted: "text-text-muted", icon: "text-accent", line: "border-border" },
  surface: { card: "bg-surface border-border text-text", muted: "text-text-muted", icon: "text-accent", line: "border-border-strong/40" },
  dark: { card: "on-dark bg-secondary border-border-inverse text-text-inverse", muted: "text-text-inverse-muted", icon: "text-accent-on-dark", line: "border-border-inverse" },
} as const;

type Props = { destino: Destino; index: number; headingLevel?: "h3" | "h4"; stack?: boolean };

/** Tarjeta de destino (para el apilado). Server Component; solo el botón es interactivo. */
export default function DestinoCard({ destino: d, index, headingLevel: H = "h3", stack = true }: Props) {
  const tone = TONES[d.tone];
  return (
    <article
      data-stack-card={stack ? "" : undefined}
      className={stack ? "stack-card" : undefined}
      style={{ "--i": index } as React.CSSProperties}
    >
      <div
        data-stack-inner
        className={cn(
          "relative grid gap-5 overflow-hidden rounded-xl border p-3 md:grid-cols-[1.1fr_1fr] md:gap-10 md:p-4",
          tone.card,
        )}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] md:aspect-auto md:min-h-[440px]">
          <Picture
            id={d.image}
            sizes="(min-width: 1280px) 640px, (min-width: 768px) 52vw, 100vw"
            className="absolute inset-0"
            imgClassName="h-full w-full object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute top-3 left-3 rounded-full bg-inverse/60 px-3 py-1 font-display text-lg leading-tight text-text-inverse backdrop-blur-sm"
          >
            {d.numero}
          </span>
        </div>

        <div className="flex flex-col justify-center gap-4 px-2 pb-3 md:py-6 md:pr-6">
          <span className={cn("inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.14em] uppercase", tone.muted)}>
            <Icon icon={ICONS[d.icon]} size={24} className={tone.icon} />
            {d.region}
          </span>
          <H className="text-h2">{d.nombre}</H>
          <p className={cn("hidden md:block", tone.muted)}>{d.bajada}</p>
          <p className={cn("flex items-center gap-2", tone.muted)}>
            <Icon icon={ClockIcon} size={20} />
            {d.duracion}
          </p>
          <ul className="grid gap-2" aria-label={`Qué incluye el viaje a ${d.nombre}`}>
            {d.incluye.map((item) => (
              <li key={item} className="grid grid-cols-[20px_1fr] items-start gap-2.5">
                <Icon icon={CheckIcon} size={20} className={cn("mt-[3px]", tone.icon)} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className={cn("flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-t pt-4", tone.line)}>
            <span className={cn("text-sm", tone.muted)}>Desde</span>
            <strong className="font-display text-lg font-medium">S/ {d.precio}</strong>
            <span className={cn("text-sm", tone.muted)}>por persona · precio de ejemplo</span>
          </p>
          <div>
            <QuoteButton destino={d.formValue}>
              <span>Cotizar este viaje</span>
              {arrowIcon}
            </QuoteButton>
          </div>
        </div>

        <div data-stack-veil aria-hidden="true" className="pointer-events-none absolute inset-0 bg-inverse/20 opacity-0" />
      </div>
    </article>
  );
}
