import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import Picture from "@/components/ui/Picture";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import HeroIntro from "@/components/motion/HeroIntro";
import Parallax from "@/components/motion/Parallax";
import Magnetic from "@/components/motion/Magnetic";
import { WHATSAPP_HELLO, whatsappLink } from "@/data/site";

/**
 * Hero (MOMENTO WOW). Capas, de atrás hacia adelante:
 * foto (zoom CSS) → degradado de lectura → telón `inverse` (CSS) → texto (GSAP, HeroIntro).
 */
export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[max(640px,100svh)] items-end overflow-hidden bg-inverse text-text-inverse"
    >
      <div className="absolute inset-0 -z-30">
        <Parallax mode="exit" className="h-full">
          <div className="hero-zoom h-full w-full">
            <Picture
              id="hero"
              mobileId="hero-mobile"
              priority
              sizes="100vw"
              className="block h-full w-full"
              imgClassName="h-full w-full object-cover object-[50%_62%]"
            />
          </div>
        </Parallax>
      </div>
      <div
        aria-hidden="true"
        className="hero-shade absolute inset-0 -z-20"
      />
      <div aria-hidden="true" className="hero-curtain absolute inset-0 -z-10 bg-inverse" />

      <HeroIntro className="wrap relative pt-[calc(var(--header-h)+72px)] pb-10 md:pb-14">
        <div className="grid max-w-[880px] gap-6">
          <Eyebrow tone="dark" data-intro="eyebrow">
            Viajes por el Perú desde Lima
          </Eyebrow>
          <h1 id="hero-title" data-intro="title" className="text-display max-w-[13ch]">
            Descubre el Perú a tu <em>ritmo</em>
          </h1>
          <p data-intro="lead" className="max-w-[52ch] text-lg leading-[1.5] text-text-inverse-muted">
            Armamos tu viaje a Cusco, Paracas o la Amazonía con guías locales, grupos pequeños y un asesor que te acompaña
            antes, durante y después del viaje.
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <span data-intro="action" className="inline-block">
              <Magnetic>
                <Button href="#cotizar" arrow>
                  Cotizar mi viaje
                </Button>
              </Magnetic>
            </span>
            <span data-intro="action" className="inline-block">
              <Button href={whatsappLink(WHATSAPP_HELLO)} external variant="secondary" icon={WhatsappLogoIcon}>
                Escríbenos por WhatsApp
              </Button>
            </span>
          </div>
        </div>
        <p
          data-intro="meta"
          className="mt-12 border-t border-border-inverse pt-5 text-sm tracking-[0.04em] text-text-inverse-muted"
        >
          Cusco y Machu Picchu · Paracas y Huacachina · Amazonía (Tambopata)
        </p>
      </HeroIntro>
    </section>
  );
}
