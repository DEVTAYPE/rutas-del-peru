import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { FAQ } from "@/data/content";
import { whatsappLink } from "@/data/site";

/** Patrón 14 · Acordeón con <details name> nativo: funciona sin JS; la altura se anima en CSS. */
export function FaqList({ items = FAQ }: { items?: typeof FAQ }) {
  return (
    <div className="border-t border-border">
      {items.map((item, i) => (
        <details key={item.q} name="faq" className="faq border-b border-border" open={i === 0}>
          <summary className="flex min-h-14 items-center justify-between gap-6 py-5 font-display text-lg font-medium">
            {item.q}
            <span
              aria-hidden="true"
              className="grid size-10 flex-none place-items-center rounded-full border border-border-strong text-text"
            >
              <Icon icon={PlusIcon} size={18} className="icon-plus" />
              <Icon icon={MinusIcon} size={18} className="icon-minus" />
            </span>
          </summary>
          <p className="max-w-[62ch] pb-6 text-text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export default function Preguntas() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-title" className="section-pad">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+56px)] lg:self-start">
          <SectionHeading
            id="preguntas-title"
            eyebrow="Preguntas frecuentes"
            title={
              <>
                Lo que nos suelen <em>preguntar</em>
              </>
            }
          />
          <p className="mt-6 max-w-[38ch] text-text-muted">¿Tienes otra duda? Escríbenos por WhatsApp y te respondemos.</p>
          <div className="mt-2">
            <Button
              href={whatsappLink("Hola, Rutas del Perú. Tengo una pregunta sobre sus viajes.")}
              external
              variant="ghost"
              icon={WhatsappLogoIcon}
            >
              Escríbenos por WhatsApp
            </Button>
          </div>
        </div>
        <FaqList />
      </div>
    </section>
  );
}
