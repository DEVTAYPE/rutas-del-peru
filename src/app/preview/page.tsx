import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { BackpackIcon } from "@phosphor-icons/react/dist/ssr/Backpack";
import { BoatIcon } from "@phosphor-icons/react/dist/ssr/Boat";
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/ssr/CalendarBlank";
import { CalendarCheckIcon } from "@phosphor-icons/react/dist/ssr/CalendarCheck";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";
import { ChatCircleTextIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleText";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import { CompassIcon } from "@phosphor-icons/react/dist/ssr/Compass";
import { CreditCardIcon } from "@phosphor-icons/react/dist/ssr/CreditCard";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { FacebookLogoIcon } from "@phosphor-icons/react/dist/ssr/FacebookLogo";
import { ForkKnifeIcon } from "@phosphor-icons/react/dist/ssr/ForkKnife";
import { HeadsetIcon } from "@phosphor-icons/react/dist/ssr/Headset";
import { InfoIcon } from "@phosphor-icons/react/dist/ssr/Info";
import { InstagramLogoIcon } from "@phosphor-icons/react/dist/ssr/InstagramLogo";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { PathIcon } from "@phosphor-icons/react/dist/ssr/Path";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { TiktokLogoIcon } from "@phosphor-icons/react/dist/ssr/TiktokLogo";
import { TreeIcon } from "@phosphor-icons/react/dist/ssr/Tree";
import { UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { UsersThreeIcon } from "@phosphor-icons/react/dist/ssr/UsersThree";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import { YoutubeLogoIcon } from "@phosphor-icons/react/dist/ssr/YoutubeLogo";
import Header from "@/components/Header";
import { contactIcons, headerIcons } from "@/components/serverIcons";
import Logo from "@/components/Logo";
import ContactForm from "@/components/ContactForm";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Divider from "@/components/ui/Divider";
import Eyebrow from "@/components/ui/Eyebrow";
import Field from "@/components/ui/Field";
import Icon, { type IconComponent } from "@/components/ui/Icon";
import Picture from "@/components/ui/Picture";
import SectionHeading from "@/components/ui/SectionHeading";
import { DunaOasisIcon, LlamaIcon, TerrazasAndinasIcon } from "@/components/icons/custom";
import Reveal from "@/components/motion/Reveal";
import SplitTitle from "@/components/motion/SplitTitle";
import MaskImage from "@/components/motion/MaskImage";
import Parallax from "@/components/motion/Parallax";
import Marquee from "@/components/motion/Marquee";
import StackedCards from "@/components/motion/StackedCards";
import Magnetic from "@/components/motion/Magnetic";
import DrawLine from "@/components/motion/DrawLine";
import Counter from "@/components/motion/Counter";
import { PreviewStepper, TokenSwatch } from "@/components/preview/PreviewClient";
import DestinoCard from "@/sections/DestinoCard";
import { FaqList } from "@/sections/Preguntas";
import Footer from "@/sections/Footer";
import { DESTINOS, FAQ } from "@/data/content";
import { MARQUEE } from "@/data/site";

export const metadata: Metadata = {
  title: "Sistema de diseño · Rutas del Perú",
  robots: { index: false, follow: false },
};

const TOKENS = [
  "background",
  "surface",
  "surface-elevated",
  "border",
  "border-strong",
  "text",
  "text-muted",
  "accent",
  "accent-hover",
  "secondary",
  "inverse",
  "text-inverse",
  "text-inverse-muted",
  "accent-on-dark",
  "success",
  "warning",
  "error",
];

const PHOSPHOR: Array<[string, IconComponent]> = [
  ["UsersThree", UsersThreeIcon],
  ["Compass", CompassIcon],
  ["CreditCard", CreditCardIcon],
  ["Headset", HeadsetIcon],
  ["ChatCircleText", ChatCircleTextIcon],
  ["Path", PathIcon],
  ["CalendarCheck", CalendarCheckIcon],
  ["Backpack", BackpackIcon],
  ["Clock", ClockIcon],
  ["Check", CheckIcon],
  ["Tree", TreeIcon],
  ["Boat", BoatIcon],
  ["ForkKnife", ForkKnifeIcon],
  ["Info", InfoIcon],
  ["MapPin", MapPinIcon],
  ["CalendarBlank", CalendarBlankIcon],
  ["User", UserIcon],
  ["CaretDown", CaretDownIcon],
  ["Plus", PlusIcon],
  ["Minus", MinusIcon],
  ["WarningCircle", WarningCircleIcon],
  ["CheckCircle", CheckCircleIcon],
  ["WhatsappLogo", WhatsappLogoIcon],
  ["ArrowRight", ArrowRightIcon],
  ["ArrowUpRight", ArrowUpRightIcon],
  ["List", ListIcon],
  ["X", XIcon],
  ["Phone", PhoneIcon],
  ["EnvelopeSimple", EnvelopeSimpleIcon],
  ["InstagramLogo", InstagramLogoIcon],
  ["FacebookLogo", FacebookLogoIcon],
  ["TiktokLogo", TiktokLogoIcon],
  ["YoutubeLogo", YoutubeLogoIcon],
];

const CUSTOM: Array<[string, IconComponent]> = [
  ["TerrazasAndinas (propio)", TerrazasAndinasIcon],
  ["DunaOasis (propio)", DunaOasisIcon],
  ["Llama (propio)", LlamaIcon],
];

function Block({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="border-t border-border py-16 md:py-20">
      <div className="wrap">
        <h2 id={`${id}-t`} className="text-h2">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-[64ch] text-text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

function Demo({ label, note, children, dark }: { label: string; note?: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={dark ? "on-dark min-w-0 rounded-lg bg-inverse p-6 text-text-inverse" : "min-w-0 rounded-lg border border-border bg-surface-elevated p-6"}>
      <p className={dark ? "text-sm font-semibold tracking-[0.14em] text-text-inverse-muted uppercase" : "text-sm font-semibold tracking-[0.14em] text-text-muted uppercase"}>
        {label}
      </p>
      {note && <p className={dark ? "mt-1 text-sm text-text-inverse-muted" : "mt-1 text-sm text-text-muted"}>{note}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}

export default function PreviewPage() {
  return (
    <>
      <Header overHero={false} base="/" icons={headerIcons} />
      <main id="contenido" className="pt-[calc(var(--header-h)+48px)]">
        <div className="wrap pb-14">
          <Eyebrow>Uso interno · noindex</Eyebrow>
          <h1 className="mt-5 text-display">
            Sistema de <em>diseño</em>
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-[1.5] text-text-muted">
            Paleta B «Selva y adobe» con Fraunces + Commissioner. Todo lo que usa la portada, en un solo lugar.
          </p>
          <div className="mt-8">
            <Button href="/" variant="ghost" arrow>
              Ver la portada
            </Button>
          </div>
        </div>

        <Block id="logo" title="Logo" intro="Solo texto (wordmark), sin símbolos. Variantes header y footer.">
          <div className="grid gap-6 md:grid-cols-3">
            <Demo label="Header · claro">
              <Logo />
            </Demo>
            <Demo label="Header · oscuro" dark>
              <Logo />
            </Demo>
            <Demo label="Footer" dark>
              <Logo variant="footer" />
            </Demo>
          </div>
        </Block>

        <Block id="paleta" title="Paleta" intro="Tokens semánticos; los valores se leen en vivo de globals.css.">
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4 lg:grid-cols-6">
            {TOKENS.map((t) => (
              <TokenSwatch key={t} name={t} />
            ))}
          </div>
        </Block>

        <Block id="tipografia" title="Tipografía" intro="Fraunces (títulos, con eje óptico y cursiva) + Commissioner (texto). Escala de 5 tamaños.">
          <div className="grid gap-6">
            {[
              ["display · 44→96", <p key="d" className="font-display text-display">Descubre el Perú a tu <em className="ml-[var(--em-gap)] text-accent italic">ritmo</em></p>],
              ["h2 · 32→56", <p key="h" className="font-display text-h2">Tres rutas para <em className="ml-[var(--em-gap)] text-accent italic">empezar</em></p>],
              ["lg · 20→26", <p key="l" className="font-display text-lg font-medium">Asistencia durante el viaje</p>],
              ["base · 16", <p key="b" className="max-w-[62ch]">Cusco está a unos 3,400 m s. n. m. ¿Cómo me preparo para la altura? Llega con un día libre, toma agua y camina sin prisa. <strong>Desde S/ 1,890, precio de ejemplo.</strong></p>],
              ["sm · 13", <p key="s" className="text-sm font-semibold tracking-[0.14em] uppercase">Andes · Cusco · 4 días / 3 noches</p>],
            ].map(([label, sample]) => (
              <div key={label as string} className="grid gap-2 border-b border-border pb-6 md:grid-cols-[160px_1fr] md:items-baseline">
                <span className="text-sm text-text-muted [font-family:ui-monospace,Consolas,monospace]">{label}</span>
                {sample}
              </div>
            ))}
          </div>
        </Block>

        <Block id="botones" title="Botones" intro="Relleno que entra desde la izquierda y flecha que se mueve (CSS). Pasa el mouse o navega con Tab.">
          <div className="grid gap-6 lg:grid-cols-2">
            <Demo label="Sobre claro">
              <div className="flex flex-wrap items-center gap-4">
                <Button arrow>Primario</Button>
                <Button variant="secondary">Secundario</Button>
                <Button variant="ghost" arrow>
                  Ghost
                </Button>
                <Button size="sm">Pequeño</Button>
                <Button disabled>Deshabilitado</Button>
                <Button variant="secondary" disabled>
                  Deshabilitado
                </Button>
              </div>
            </Demo>
            <Demo label="Sobre oscuro" dark>
              <div className="flex flex-wrap items-center gap-4">
                <Button arrow>Primario</Button>
                <Button variant="secondary" icon={WhatsappLogoIcon}>
                  WhatsApp
                </Button>
                <Button variant="ghost" arrow>
                  Ghost
                </Button>
              </div>
            </Demo>
          </div>
        </Block>

        <Block id="formulario" title="Formulario" intro="Label visible, mensajes junto al campo y éxito anunciado con aria-live.">
          <div className="grid gap-8 lg:grid-cols-2">
            <Demo label="Estados">
              <div className="grid gap-5">
                <Field id="pv-normal" label="Destino (normal)" icon={contactIcons.mapPin}>
                  <input id="pv-normal" className="input input--icon" placeholder="Cusco y Machu Picchu" />
                </Field>
                <Field id="pv-focus" label="Fecha de ida (foco)" icon={contactIcons.calendar}>
                  <input id="pv-focus" className="input input--icon is-focus" defaultValue="14/05/2027" />
                </Field>
                <Field id="pv-error" label="Fecha de regreso (error)" icon={contactIcons.calendar} errorIcon={contactIcons.warning} error="La fecha de regreso debe ser posterior a la de ida.">
                  <input id="pv-error" className="input input--icon" defaultValue="10/05/2027" aria-invalid="true" aria-describedby="pv-error-error" />
                </Field>
                <Field id="pv-disabled" label="Hora de recojo (deshabilitado)" icon={<Icon icon={ClockIcon} size={20} />}>
                  <input id="pv-disabled" className="input input--icon" defaultValue="Se coordina al confirmar" disabled />
                </Field>
                <Field id="pv-ok" label="Tu nombre (éxito)" icon={contactIcons.user} successIcon={<Icon icon={CheckCircleIcon} size={18} />} success="Perfecto.">
                  <input id="pv-ok" className="input input--icon is-success" defaultValue="Lucía" aria-describedby="pv-ok-ok" />
                </Field>
                <PreviewStepper minusIcon={contactIcons.minus} plusIcon={contactIcons.plus} />
              </div>
            </Demo>
            <div className="on-dark rounded-lg bg-secondary p-5 md:p-8">
              <ContactForm icons={contactIcons} />
            </div>
          </div>
        </Block>

        <Block id="tarjetas" title="Tarjetas" intro="Tarjeta base (se eleva con hover) y tarjeta de destino.">
          <div className="grid gap-6 md:grid-cols-3">
            <Card interactive>
              <Icon icon={CompassIcon} size={32} className="text-accent" />
              <h3 className="mt-4 text-lg font-medium">Guías locales</h3>
              <p className="mt-2 text-text-muted">Guías que viven en cada destino y conocen sus historias.</p>
            </Card>
            <Card interactive className="bg-surface">
              <Eyebrow>Eyebrow</Eyebrow>
              <Divider className="my-5" />
              <p className="text-text-muted">Divisor de 1 px con el token border.</p>
            </Card>
            <Card interactive className="on-dark border-border-inverse bg-inverse text-text-inverse">
              <Eyebrow tone="dark">Sobre oscuro</Eyebrow>
              <p className="mt-4 text-text-inverse-muted">Mismo componente con tokens inversos.</p>
            </Card>
          </div>
          <div className="mt-8">
            <DestinoCard destino={DESTINOS[0]} index={0} stack={false} />
          </div>
        </Block>

        <Block id="iconos" title="Iconos" intro="Phosphor en peso light; los propios usan la misma grilla (256) y trazo (12).">
          <ul className="grid grid-cols-3 gap-3 md:grid-cols-6 lg:grid-cols-9">
            {[...PHOSPHOR, ...CUSTOM].map(([name, glyph]) => (
              <li key={name} className="grid justify-items-center gap-2 rounded-md border border-border bg-surface-elevated p-4 text-center text-sm text-text-muted">
                <Icon icon={glyph} size={32} className="text-text" />
                <span className="break-all">{name}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="animaciones" title="Animaciones" intro="Una muestra de cada animación que usa la portada. Curva power3.out; los revelados ocurren una sola vez.">
          <div className="grid gap-6">
            <Demo label="1 · Intro del hero (momento wow)" note="Telón y zoom de la foto en CSS desde la primera pintura; título por líneas, subtítulo y botones con GSAP.">
              <Button href="/#inicio" variant="ghost" arrow>
                Verla en la portada
              </Button>
            </Demo>
            <Demo label="2 · Revelado al scroll (Reveal)" note="Fade-up con escalonado en grillas.">
              <Reveal stagger={0.08} className="grid gap-4 md:grid-cols-3">
                {["Grupos pequeños", "Guías locales", "Pagos en cuotas"].map((t) => (
                  <Card key={t} className="bg-surface">
                    <p className="font-display text-lg">{t}</p>
                  </Card>
                ))}
              </Reveal>
            </Demo>
            <Demo label="3 · Título por líneas (SplitTitle)">
              <SplitTitle as="h3" className="text-h2">
                Lo que se vive en el <em>camino</em>
              </SplitTitle>
            </Demo>
            <div className="grid gap-6 md:grid-cols-2">
              <Demo label="5 · Parallax suave" note="±8 % en escritorio, ±4 % en móvil.">
                <Parallax className="aspect-[4/3] rounded-md">
                  <Picture id="galeria-dunas" sizes="(min-width: 768px) 560px, 100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
                </Parallax>
              </Demo>
              <Demo label="12 · Efecto magnético" note="Solo en el CTA principal y solo con mouse.">
                <div className="grid min-h-40 place-items-center">
                  <Magnetic>
                    <Button arrow>Cotizar mi viaje</Button>
                  </Magnetic>
                </div>
              </Demo>
            </div>
            <Demo label="11 · Marquee (CSS)" note="Se pausa con hover y se detiene con reduced-motion.">
              <Marquee items={MARQUEE} label="Ejemplo de franja" className="rounded-md bg-secondary text-text-inverse" />
            </Demo>
            <Demo label="★ 7 · Tarjetas apiladas (pieza firma)" note="Sticky + scale 0.94 y velo en la tarjeta de atrás, con scrub.">
              <StackedCards className="gap-[8vh] pb-4">
                {["Cusco y Machu Picchu", "Paracas y Huacachina", "Amazonía (Tambopata)"].map((t, i) => (
                  <article key={t} data-stack-card style={{ "--i": i } as React.CSSProperties}>
                    <div data-stack-inner className={["relative grid min-h-56 content-end overflow-hidden rounded-xl border p-6", i === 0 ? "border-border bg-surface-elevated" : i === 1 ? "border-border bg-surface" : "on-dark border-border-inverse bg-secondary text-text-inverse"].join(" ")}>
                      <span className="font-display text-lg">0{i + 1}</span>
                      <p className="font-display text-h2">{t}</p>
                      <div data-stack-veil aria-hidden="true" className="pointer-events-none absolute inset-0 bg-inverse/20 opacity-0" />
                    </div>
                  </article>
                ))}
              </StackedCards>
            </Demo>
            <div className="grid gap-6 md:grid-cols-2">
              <Demo label="Línea de pasos (DrawLine)" note="Se dibuja una vez: horizontal desde 1024 px, vertical en pantallas menores.">
                <div className="relative h-24">
                  <DrawLine className="absolute top-0 bottom-0 left-4 w-px bg-accent lg:top-1/2 lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto" />
                </div>
              </Demo>
              <Demo label="14 · Acordeón (FAQ)" note="<details name> nativo: funciona sin JS.">
                <FaqList items={FAQ.slice(1, 3)} />
              </Demo>
            </div>
            <Demo label="13 · Header inteligente" note="Baja la página: el header se oculta; sube: vuelve a aparecer. En la portada es translúcido sobre el hero.">
              <p className="text-text-muted">Esta misma página lo usa en su versión sólida.</p>
            </Demo>
          </div>
        </Block>

        <Block id="kit" title="Kit disponible (no usado en la portada)" intro="Parte del kit base. No se usa en la portada: un solo efecto llamativo por sección y sin cifras inventadas.">
          <div className="grid gap-6 md:grid-cols-2">
            <Demo label="4 · Imagen con máscara (MaskImage)">
              <MaskImage className="aspect-[4/3] rounded-md">
                <Picture id="galeria-terrazas" sizes="(min-width: 768px) 560px, 100vw" className="block h-full w-full" imgClassName="h-full w-full object-cover" />
              </MaskImage>
            </Demo>
            <Demo label="10 · Contador (Counter)" note="Número de ejemplo, no es una cifra del negocio.">
              <p className="font-display text-display">
                <Counter value={128} />
              </p>
            </Demo>
          </div>
        </Block>

        <div className="wrap pb-20">
          <SectionHeading eyebrow="Fin" title={<>Gracias por <em>revisar</em></>} animate={false} />
        </div>
      </main>
      <Footer base="/" />
    </>
  );
}
