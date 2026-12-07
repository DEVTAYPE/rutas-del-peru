import { InfoIcon } from "@phosphor-icons/react/dist/ssr/Info";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import StackedCards from "@/components/motion/StackedCards";
import DestinoCard from "./DestinoCard";
import { DESTINOS } from "@/data/content";

/** Destinos · ★ PIEZA FIRMA: tarjetas apiladas. */
export default function Destinos() {
  return (
    <section id="destinos" aria-labelledby="destinos-title" className="section-pad border-t border-border">
      <div className="wrap">
        <SectionHeading
          id="destinos-title"
          eyebrow="Destinos"
          title={
            <>
              Tres rutas para <em>empezar</em>
            </>
          }
          aside={
            <>
              <p>Cada viaje se ajusta a tus fechas y a tu ritmo. Precios de ejemplo, sujetos a disponibilidad.</p>
              <Button href="#como-funciona" variant="ghost" arrow>
                Cómo funciona
              </Button>
            </>
          }
        />
        <StackedCards className="mt-12 gap-[12vh] md:mt-16">
          {DESTINOS.map((d, i) => (
            <DestinoCard key={d.id} destino={d} index={i} />
          ))}
        </StackedCards>
        <p className="mt-8 flex items-start gap-2 text-sm text-text-muted">
          <Icon icon={InfoIcon} size={18} className="mt-px flex-none" />
          Precios de ejemplo por persona, en habitación doble. No incluyen vuelos. Sujetos a disponibilidad.
        </p>
      </div>
    </section>
  );
}
