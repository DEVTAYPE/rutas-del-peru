import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { InstagramLogoIcon } from "@phosphor-icons/react/dist/ssr/InstagramLogo";
import { FacebookLogoIcon } from "@phosphor-icons/react/dist/ssr/FacebookLogo";
import { TiktokLogoIcon } from "@phosphor-icons/react/dist/ssr/TiktokLogo";
import { YoutubeLogoIcon } from "@phosphor-icons/react/dist/ssr/YoutubeLogo";
import Logo from "@/components/Logo";
import Icon from "@/components/ui/Icon";
import { CONTACT, NAV, WHATSAPP_HELLO, whatsappLink } from "@/data/site";
import { PHOTO_CREDITS } from "@/data/images";

const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/", icon: InstagramLogoIcon },
  { label: "Facebook", href: "https://www.facebook.com/", icon: FacebookLogoIcon },
  { label: "TikTok", href: "https://www.tiktok.com/", icon: TiktokLogoIcon },
  { label: "YouTube", href: "https://www.youtube.com/", icon: YoutubeLogoIcon },
];

export default function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="on-dark grain bg-inverse text-text-inverse">
      <div className="wrap relative z-[2] grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="grid content-start gap-6">
          <Logo variant="footer" />
          <p className="max-w-[36ch] text-text-inverse-muted">
            Agencia de viajes en Lima. Armamos viajes por el Perú a tu ritmo.
          </p>
        </div>

        <div className="grid content-start gap-5">
          <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-text-inverse-muted uppercase">
            Contacto <span className="tracking-normal normal-case">(datos de ejemplo)</span>
          </h2>
          <ul className="grid gap-3">
            <li className="flex items-start gap-3">
              <Icon icon={MapPinIcon} size={20} className="mt-0.5 flex-none text-accent-on-dark" />
              {CONTACT.address}
            </li>
            <li className="flex items-center gap-3">
              <Icon icon={PhoneIcon} size={20} className="text-accent-on-dark" />
              <a href={CONTACT.phoneHref} className="link-underline">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Icon icon={EnvelopeSimpleIcon} size={20} className="text-accent-on-dark" />
              <a href={`mailto:${CONTACT.email}`} className="link-underline">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Icon icon={WhatsappLogoIcon} size={20} className="text-accent-on-dark" />
              <a href={whatsappLink(WHATSAPP_HELLO)} target="_blank" rel="noopener noreferrer" className="link-underline">
                WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="grid content-start gap-5">
          <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-text-inverse-muted uppercase">Explora</h2>
          <ul className="grid gap-3">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={`${base}${item.href}`} className="link-underline">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`${base}#cotizar`} className="link-underline">
                Cotizar mi viaje
              </a>
            </li>
          </ul>
          <ul className="mt-2 flex gap-2" aria-label="Redes sociales (enlaces de ejemplo)">
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid size-11 place-items-center rounded-full border border-border-inverse transition-colors duration-300 hover:border-text-inverse"
                >
                  <Icon icon={s.icon} size={20} />
                  <span className="sr-only">{s.label} (enlace de ejemplo)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="wrap relative z-[2] grid gap-4 border-t border-border-inverse py-8 text-sm text-text-inverse-muted md:grid-cols-[1fr_auto] md:items-start">
        <p className="max-w-[70ch]">
          Rutas del Perú es una agencia ficticia creada como demostración. Precios, datos de contacto y condiciones son de
          ejemplo.
        </p>
        <p>© 2026 Rutas del Perú</p>
        <details className="md:col-span-2">
          <summary className="w-fit cursor-pointer py-2 underline-offset-4 hover:underline">Créditos de las fotos</summary>
          <ul className="mt-2 grid gap-1 md:grid-cols-2">
            {PHOTO_CREDITS.map((p) => (
              <li key={p.id}>
                {p.location} — foto de{" "}
                <a href={p.authorUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {p.author}
                </a>{" "}
                en{" "}
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  Unsplash
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  );
}
