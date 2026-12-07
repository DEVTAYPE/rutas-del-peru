import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
import { PathIcon } from "@phosphor-icons/react/dist/ssr/Path";
import { CalendarCheckIcon } from "@phosphor-icons/react/dist/ssr/CalendarCheck";
import { BackpackIcon } from "@phosphor-icons/react/dist/ssr/Backpack";
import Icon, { type IconComponent } from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import DrawLine from "@/components/motion/DrawLine";
import { PASOS } from "@/data/content";

const ICONS: Record<(typeof PASOS)[number]["id"], IconComponent> = {
  idea: ChatCircleTextIcon,
  ruta: PathIcon,
  reserva: CalendarCheckIcon,
  viaje: BackpackIcon,
};

/** Curvas de nivel muy sutiles (textura hecha con código). */
function Topografia() {
  const rings = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full text-border opacity-60"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
    >
      {rings.map((r) => (
        <path
          key={`a${r}`}
          d={`M${980 - r * 46} ${140 - r * 8} C${1080 + r * 30} ${60 - r * 20} ${1240 + r * 40} ${200 + r * 10} ${1180 + r * 34} ${330 + r * 34} C${1120 + r * 28} ${450 + r * 40} ${940 - r * 30} ${430 + r * 30} ${880 - r * 50} ${330 + r * 12} C${830 - r * 56} ${240 - r * 6} ${900 - r * 50} ${170 - r * 10} ${980 - r * 46} ${140 - r * 8} Z`}
        />
      ))}
      {rings.slice(0, 5).map((r) => (
        <path
          key={`b${r}`}
          d={`M${-60 - r * 20} ${620 - r * 30} C${80 + r * 10} ${540 - r * 40} ${300 + r * 40} ${600 - r * 30} ${330 + r * 46} ${720 + r * 10} C${350 + r * 50} ${820 + r * 20} ${120 + r * 20} ${880 + r * 26} ${-60 - r * 20} ${840 + r * 30}`}
        />
      ))}
    </svg>
  );
}

export default function ComoFunciona() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="section-pad relative isolate overflow-hidden bg-surface"
    >
      <Topografia />
      <div className="wrap relative">
        <SectionHeading
          id="como-funciona-title"
          eyebrow="Cómo funciona"
          title={
            <>
              Tu viaje en cuatro <em>pasos</em>
            </>
          }
          aside={<p>Tú nos cuentas qué quieres vivir; nosotros nos ocupamos de los detalles.</p>}
        />
        <div className="relative mt-14 md:mt-20">
          <DrawLine className="absolute top-2 bottom-2 left-[27px] w-px bg-border-strong/50 lg:top-[27px] lg:right-[12%] lg:bottom-auto lg:left-[28px] lg:h-px lg:w-auto" />
          <Reveal as="ol" stagger={0.1} className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {PASOS.map((p) => (
              <li key={p.id} className="grid grid-cols-[56px_1fr] gap-x-5 lg:grid-cols-1 lg:gap-y-6">
                <span className="grid size-14 place-items-center rounded-full border border-border-strong bg-surface-elevated text-accent">
                  <Icon icon={ICONS[p.id]} size={28} />
                </span>
                <div className="grid gap-2 pt-1 lg:pt-0">
                  <span className="font-display text-lg text-accent">{p.numero}</span>
                  <h3 className="text-lg font-medium">{p.titulo}</h3>
                  <p className="max-w-[34ch] text-text-muted">{p.texto}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
