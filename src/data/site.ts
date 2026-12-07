// Datos generales del sitio. Negocio FICTICIO: todos los datos de contacto son de ejemplo.

export const SITE = {
  name: "Rutas del Perú",
  tagline: "Agencia de viajes",
  description:
    "Agencia de viajes en Lima (demostración). Armamos tu viaje a Cusco y Machu Picchu, Paracas y Huacachina o la Amazonía con guías locales, grupos pequeños y asistencia durante el viaje.",
};

/** Debe coincidir con el token --inverse de globals.css (solo para metadata). */
export const THEME_COLOR = "#13281c";

/** Número de WhatsApp de EJEMPLO. Reemplázalo por el real antes de publicar. */
export const WHATSAPP_NUMBER = "51900000000";

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const WHATSAPP_HELLO = "Hola, Rutas del Perú. Quiero información para armar un viaje.";

export const NAV = [
  { label: "Destinos", href: "#destinos" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Experiencias", href: "#experiencias" },
  { label: "Preguntas", href: "#preguntas" },
] as const;

export const CONTACT = {
  address: "Av. Ejemplo 123, Miraflores, Lima",
  phone: "+51 900 000 000",
  phoneHref: "tel:+51900000000",
  email: "hola@rutasdelperu.example",
  hours: "Lunes a sábado, de 9:00 a 19:00",
};

export const MARQUEE = [
  "Cusco",
  "Machu Picchu",
  "Valle Sagrado",
  "Paracas",
  "Islas Ballestas",
  "Huacachina",
  "Tambopata",
  "Lago Sandoval",
];
