// Registro de todas las imágenes del sitio (CLAUDE.md · Stack).
// Las medidas y anchos salen de image-manifest.json, que genera `npm run images`.
import manifest from "./image-manifest.json";

export type ImageId = keyof typeof manifest;

export type ImageEntry = {
  id: ImageId;
  alt: string;
  width: number;
  height: number;
  widths: number[];
  source: "Unsplash";
  author: string;
  authorUrl: string;
  url: string;
  /** Lugar real de la foto (puede no coincidir exactamente con el destino que ilustra). */
  location: string;
  placeholder?: boolean;
};

type Meta = Omit<ImageEntry, "id" | "width" | "height" | "widths">;

const META: Record<ImageId, Meta> = {
  hero: {
    alt: "Vista del Valle Sagrado desde lo alto: montañas rojizas, campos de cultivo y un pueblo en el fondo del valle bajo un cielo con nubes.",
    source: "Unsplash",
    author: "Paul Daly",
    authorUrl: "https://unsplash.com/@daly85",
    url: "https://unsplash.com/photos/rocky-mountains-hQljmSHzn4E",
    location: "Valle Sagrado, Cusco, Perú",
  },
  "hero-mobile": {
    alt: "Vista del Valle Sagrado desde lo alto: montañas rojizas, campos de cultivo y un pueblo en el fondo del valle bajo un cielo con nubes.",
    source: "Unsplash",
    author: "Paul Daly",
    authorUrl: "https://unsplash.com/@daly85",
    url: "https://unsplash.com/photos/rocky-mountains-hQljmSHzn4E",
    location: "Valle Sagrado, Cusco, Perú",
  },
  "destino-cusco": {
    alt: "Machu Picchu con la montaña Huayna Picchu al fondo y las terrazas y construcciones de piedra en primer plano.",
    source: "Unsplash",
    author: "Wouter Groote Veldman",
    authorUrl: "https://unsplash.com/@wouter_gv",
    url: "https://unsplash.com/photos/ancient-inca-ruins-of-machu-picchu-in-the-andes-mountains-W4hQXYVSaHw",
    location: "Machu Picchu, Cusco, Perú",
  },
  "destino-paracas": {
    alt: "El oasis de Huacachina al atardecer, rodeado de grandes dunas de arena, con las luces del pueblo encendidas.",
    source: "Unsplash",
    author: "Ed Wingate",
    authorUrl: "https://unsplash.com/@ed_wingate",
    url: "https://unsplash.com/photos/an-aerial-view-of-a-city-in-the-desert-Q-bULd2CYds",
    location: "Huacachina, Ica, Perú",
  },
  "destino-amazonia": {
    alt: "Proa de una canoa de madera pintada de verde y rojo que avanza por un río amazónico rodeado de selva.",
    source: "Unsplash",
    author: "Nareeta Martin",
    authorUrl: "https://unsplash.com/@splashabout",
    url: "https://unsplash.com/photos/qv5qEo_R0fw",
    location: "Río Amazonas cerca de Manaos, Brasil (foto ilustrativa)",
  },
  "galeria-trekking": {
    alt: "Valle de montaña con laderas verdes y un nevado entre nubes en la ruta al Salkantay.",
    source: "Unsplash",
    author: "Anna Goncharova",
    authorUrl: "https://unsplash.com/@goanne",
    url: "https://unsplash.com/photos/mountain-tip-covered-with-snow-photo-5MbfScTBbQs",
    location: "Salkantay, Cusco, Perú",
  },
  "galeria-dunas": {
    alt: "El sol se oculta entre dunas de arena con huellas en el desierto de Huacachina.",
    source: "Unsplash",
    author: "Mark Kuiper",
    authorUrl: "https://unsplash.com/@markkuiper",
    url: "https://unsplash.com/photos/the-sun-is-setting-over-the-sand-dunes-6XCf0bTH7Qk",
    location: "Huacachina, Ica, Perú",
  },
  "galeria-rio": {
    alt: "Río amazónico de aguas quietas que refleja la selva y las nubes.",
    source: "Unsplash",
    author: "Daniel Rozas",
    authorUrl: "https://unsplash.com/@dnrozas",
    url: "https://unsplash.com/photos/Nc9OwgAl3es",
    location: "Iquitos, Loreto, Perú",
  },
  "galeria-cocina": {
    alt: "Plato de ceviche peruano con cebolla, choclo y camote sobre una mesa de madera.",
    source: "Unsplash",
    author: "Pirata Studio Film",
    authorUrl: "https://unsplash.com/@piratastudiofilm",
    url: "https://unsplash.com/photos/YmC1_EP6TJQ",
    location: "Chorrillos, Lima, Perú",
  },
  "galeria-terrazas": {
    alt: "Las terrazas circulares de Moray, en el Valle Sagrado, con luz de tarde.",
    source: "Unsplash",
    author: "Viajes con Astro Cartografía",
    authorUrl: "https://unsplash.com/@astroviajes30",
    url: "https://unsplash.com/photos/rice-terraces-photography-VXFIBW9pyNQ",
    location: "Moray, Cusco, Perú",
  },
};

export const IMAGES = Object.fromEntries(
  (Object.keys(manifest) as ImageId[]).map((id) => [id, { id, ...manifest[id], ...META[id] }]),
) as Record<ImageId, ImageEntry>;

/** Créditos sin duplicados (para el footer). */
export const PHOTO_CREDITS = Object.values(IMAGES).filter((img) => img.id !== "hero-mobile");
