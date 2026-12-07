import { UsersThreeIcon } from "@phosphor-icons/react/dist/ssr/UsersThree";
import { CompassIcon } from "@phosphor-icons/react/dist/ssr/Compass";
import { CreditCardIcon } from "@phosphor-icons/react/dist/ssr/CreditCard";
import { HeadsetIcon } from "@phosphor-icons/react/dist/ssr/Headset";
import Icon, { type IconComponent } from "@/components/ui/Icon";
import Reveal from "@/components/motion/Reveal";
import { BENEFICIOS } from "@/data/content";

const ICONS: Record<(typeof BENEFICIOS)[number]["id"], IconComponent> = {
  grupos: UsersThreeIcon,
  guias: CompassIcon,
  cuotas: CreditCardIcon,
  asistencia: HeadsetIcon,
};

export default function Beneficios() {
  return (
    <section aria-labelledby="beneficios-title" className="py-[clamp(64px,8vw,112px)]">
      <div className="wrap">
        <h2 id="beneficios-title" className="sr-only">
          Por qué viajar con Rutas del Perú
        </h2>
        <Reveal as="ul" stagger={0.08} className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {BENEFICIOS.map((b) => (
            <li key={b.id} className="grid content-start gap-3 lg:border-l lg:border-border lg:px-8 lg:first:border-l-0 lg:first:pl-0">
              <Icon icon={ICONS[b.id]} size={32} className="text-accent" />
              <h3 className="text-lg font-medium">{b.titulo}</h3>
              <p className="text-text-muted">{b.texto}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
