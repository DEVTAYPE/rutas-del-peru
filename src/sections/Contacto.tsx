import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { ClockIcon } from "@phosphor-icons/react/dist/ssr/Clock";
import Eyebrow from "@/components/ui/Eyebrow";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/ContactForm";
import { contactIcons } from "@/components/serverIcons";
import { CONTACT, WHATSAPP_HELLO, whatsappLink } from "@/data/site";

/** Contacto / cotizar (CTA principal): formulario que abre WhatsApp con el mensaje armado. */
export default function Contacto() {
  return (
    <section id="cotizar" aria-labelledby="cotizar-title" className="pb-[clamp(80px,10vw,160px)]">
      <div className="wrap">
        <Reveal className="on-dark grid gap-10 rounded-xl bg-secondary p-5 text-text-inverse md:p-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="grid content-start gap-6 md:pt-2">
            <Eyebrow tone="dark">Cotiza sin compromiso</Eyebrow>
            <h2 id="cotizar-title" className="text-h2">
              Cuéntanos tu idea y armamos tu <em>ruta</em>
            </h2>
            <p className="max-w-[44ch] text-text-inverse-muted">
              Completa estos datos y se abrirá WhatsApp con tu mensaje listo. Un asesor te responde de lunes a sábado, de
              9:00 a 19:00.
            </p>
            <ul className="mt-2 grid gap-3 border-t border-border-inverse pt-6 text-text-inverse-muted">
              <li className="flex items-center gap-3">
                <Icon icon={WhatsappLogoIcon} size={22} className="text-accent-on-dark" />
                <a
                  href={whatsappLink(WHATSAPP_HELLO)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-text-inverse"
                >
                  Escribir directo por WhatsApp
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Icon icon={PhoneIcon} size={22} className="text-accent-on-dark" />
                <span>
                  <a href={CONTACT.phoneHref} className="link-underline text-text-inverse">
                    {CONTACT.phone}
                  </a>{" "}
                  (número de ejemplo)
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Icon icon={ClockIcon} size={22} className="text-accent-on-dark" />
                <span>{CONTACT.hours}</span>
              </li>
            </ul>
          </div>
          <div>
            <ContactForm icons={contactIcons} />
            <noscript>
              <p className="mt-4 text-text-inverse">
                Sin JavaScript no podemos armar el mensaje:{" "}
                <a href={whatsappLink(WHATSAPP_HELLO)} className="underline">
                  escríbenos directo por WhatsApp
                </a>
                .
              </p>
            </noscript>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
