import { BoatIcon } from "@phosphor-icons/react/dist/ssr/Boat";
import { ForkKnifeIcon } from "@phosphor-icons/react/dist/ssr/ForkKnife";
import Icon, { type IconComponent } from "@/components/ui/Icon";
import Picture from "@/components/ui/Picture";
import SectionHeading from "@/components/ui/SectionHeading";
import Parallax from "@/components/motion/Parallax";
import { DunaOasisIcon, LlamaIcon, TerrazasAndinasIcon } from "@/components/icons/custom";
import { GALERIA, type GaleriaIcon } from "@/data/content";
import { cn } from "@/lib/cn";

const ICONS: Record<GaleriaIcon, IconComponent> = {
  llama: LlamaIcon,
  duna: DunaOasisIcon,
  boat: BoatIcon,
  fork: ForkKnifeIcon,
  terrazas: TerrazasAndinasIcon,
};

function Foto({ item, className }: { item: (typeof GALERIA)[number]; className?: string }) {
  return (
    <figure className={cn("grid gap-3", className)}>
      <Parallax className={cn("rounded-lg", item.aspect)}>
        <Picture
          id={item.image}
          sizes="(min-width: 1280px) 600px, (min-width: 768px) 46vw, 100vw"
          className="block h-full w-full"
          imgClassName="h-full w-full object-cover"
        />
      </Parallax>
      <figcaption className="flex items-center gap-2 text-sm text-text-inverse-muted">
        <Icon icon={ICONS[item.icon]} size={20} className="text-accent-on-dark" />
        <span>
          <span className="font-semibold text-text-inverse">{item.experiencia}</span> · {item.lugar}
        </span>
      </figcaption>
    </figure>
  );
}

/** Galería / experiencias (sección oscura) · parallax suave dentro de cada marco. */
export default function Galeria() {
  const [trekking, cocina, dunas, rio, terrazas] = GALERIA;
  return (
    <section
      id="experiencias"
      aria-labelledby="experiencias-title"
      className="on-dark grain section-pad bg-inverse text-text-inverse"
    >
      <div className="wrap relative z-[2]">
        <SectionHeading
          id="experiencias-title"
          tone="dark"
          eyebrow="Experiencias"
          title={
            <>
              Lo que se vive en el <em>camino</em>
            </>
          }
          aside={
            <p>Caminatas entre montañas, atardeceres en las dunas, mañanas en el río y una cocina que se queda contigo.</p>
          }
        />
        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-8 lg:gap-12">
          <div className="grid content-start gap-10 md:mt-28 lg:gap-12">
            <Foto item={trekking} />
            <Foto item={cocina} className="md:w-[86%] md:justify-self-end" />
          </div>
          <div className="grid content-start gap-10 lg:gap-12">
            <Foto item={dunas} />
            <Foto item={rio} className="md:w-[82%]" />
            <Foto item={terrazas} />
          </div>
        </div>
      </div>
    </section>
  );
}
