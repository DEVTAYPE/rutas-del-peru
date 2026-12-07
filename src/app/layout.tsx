import type { Metadata, Viewport } from "next";
import { Commissioner, Fraunces } from "next/font/google";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { SITE, THEME_COLOR } from "@/data/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-fraunces",
});

const commissioner = Commissioner({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-commissioner",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rutas del Perú · Viajes a Cusco, Paracas y la Amazonía",
  description: SITE.description,
  openGraph: {
    title: "Rutas del Perú · Descubre el Perú a tu ritmo",
    description: SITE.description,
    siteName: SITE.name,
    locale: "es_PE",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
};

// Marca <html> con `js` para ocultar el texto del hero hasta que GSAP lo anime.
// Si algo falla, a los 3.5 s se muestra igual; con reduced-motion se muestra al instante.
const introScript = `(function(){var d=document.documentElement;d.classList.add('js');if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-ready')}setTimeout(function(){d.classList.add('intro-ready')},3500)})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${fraunces.variable} ${commissioner.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
