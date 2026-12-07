// Textos de las secciones (DIRECCION.md §6). Precios siempre "de ejemplo" y "desde".
import type { ImageId } from "./images";

export type DestinoIcon = "terrazas" | "duna" | "tree";

export type Destino = {
  id: "cusco" | "paracas" | "amazonia";
  numero: string;
  nombre: string;
  region: string;
  icon: DestinoIcon;
  duracion: string;
  bajada: string;
  incluye: string[];
  precio: string;
  image: ImageId;
  tone: "elevated" | "surface" | "dark";
  /** Valor que se preselecciona en el formulario de cotización. */
  formValue: string;
};

export const DESTINO_OPTIONS = [
  "Cusco y Machu Picchu",
  "Paracas y Huacachina",
  "Amazonía (Tambopata)",
  "Aún no lo decido",
] as const;

export const DESTINOS: Destino[] = [
  {
    id: "cusco",
    numero: "01",
    nombre: "Cusco y Machu Picchu",
    region: "Andes · Cusco",
    icon: "terrazas",
    duracion: "4 días / 3 noches",
    bajada: "Valle Sagrado, la ciudad imperial y la llegada a Machu Picchu en tren.",
    incluye: [
      "Traslados aeropuerto–hotel–aeropuerto",
      "3 noches de hotel con desayuno",
      "Tour por el Valle Sagrado con guía local",
      "Tren y entrada a Machu Picchu (sujeto a disponibilidad)",
    ],
    precio: "1,890",
    image: "destino-cusco",
    tone: "elevated",
    formValue: "Cusco y Machu Picchu",
  },
  {
    id: "paracas",
    numero: "02",
    nombre: "Paracas y Huacachina",
    region: "Costa · Ica",
    icon: "duna",
    duracion: "2 días / 1 noche",
    bajada: "Mar, desierto y un oasis a pocas horas de Lima.",
    incluye: [
      "Bus turístico ida y vuelta desde Lima",
      "Paseo en lancha a las Islas Ballestas (sujeto al estado del mar)",
      "Tubulares y sandboard en las dunas de Huacachina",
      "1 noche de hotel con desayuno",
    ],
    precio: "690",
    image: "destino-paracas",
    tone: "surface",
    formValue: "Paracas y Huacachina",
  },
  {
    id: "amazonia",
    numero: "03",
    nombre: "Amazonía (Tambopata)",
    region: "Selva · Madre de Dios",
    icon: "tree",
    duracion: "4 días / 3 noches",
    bajada: "Lodge en la selva, ríos y lagos de aguas quietas.",
    incluye: [
      "Traslados desde el aeropuerto de Puerto Maldonado",
      "3 noches en lodge con pensión completa",
      "Paseo en bote y canoa por el lago Sandoval",
      "Caminatas guiadas de día y de noche (no podemos garantizar el avistamiento de fauna)",
    ],
    precio: "1,590",
    image: "destino-amazonia",
    tone: "dark",
    formValue: "Amazonía (Tambopata)",
  },
];

export const BENEFICIOS = [
  {
    id: "grupos",
    titulo: "Grupos pequeños",
    texto: "Salidas de hasta 12 viajeros para ir con calma y conocer a fondo cada lugar.",
  },
  {
    id: "guias",
    titulo: "Guías locales",
    texto: "Guías que viven en cada destino y conocen sus historias, sus caminos y su cocina.",
  },
  {
    id: "cuotas",
    titulo: "Pagos en cuotas",
    texto: "Reservas con un adelanto y pagas el resto en cuotas con tu tarjeta.",
  },
  {
    id: "asistencia",
    titulo: "Asistencia durante el viaje",
    texto: "Un asesor te acompaña por WhatsApp desde que sales de casa hasta que vuelves.",
  },
] as const;

export const PASOS = [
  {
    id: "idea",
    numero: "01",
    titulo: "Cuéntanos tu idea",
    texto: "Destino, fechas y con quién viajas. Con eso basta para empezar.",
  },
  {
    id: "ruta",
    numero: "02",
    titulo: "Armamos tu ruta",
    texto: "Te enviamos un itinerario con hoteles, horarios y el precio detallado.",
  },
  {
    id: "reserva",
    numero: "03",
    titulo: "Confirmas y reservas",
    texto: "Ajustamos lo que quieras y reservas con un adelanto.",
  },
  {
    id: "viaje",
    numero: "04",
    titulo: "Viajas tranquilo",
    texto: "Llevas todo en tu celular y un asesor te acompaña por WhatsApp.",
  },
] as const;

export type GaleriaIcon = "llama" | "duna" | "boat" | "fork" | "terrazas";

export const GALERIA: Array<{
  image: ImageId;
  experiencia: string;
  lugar: string;
  icon: GaleriaIcon;
  aspect: string;
}> = [
  { image: "galeria-trekking", experiencia: "Trekking", lugar: "Salkantay, Cusco", icon: "llama", aspect: "aspect-[4/5]" },
  { image: "galeria-cocina", experiencia: "Cocina peruana", lugar: "Lima", icon: "fork", aspect: "aspect-square" },
  { image: "galeria-dunas", experiencia: "Atardecer en las dunas", lugar: "Huacachina, Ica", icon: "duna", aspect: "aspect-[3/2]" },
  { image: "galeria-rio", experiencia: "Mañana en el río", lugar: "Amazonía peruana", icon: "boat", aspect: "aspect-[4/5]" },
  { image: "galeria-terrazas", experiencia: "Terrazas de Moray", lugar: "Valle Sagrado, Cusco", icon: "terrazas", aspect: "aspect-[3/2]" },
];

export const FAQ = [
  {
    q: "¿Qué incluye un paquete?",
    a: "Depende de la ruta, pero antes de que pagues te detallamos por escrito los hoteles, traslados, tours, entradas y comidas incluidas. Los vuelos se cotizan aparte.",
  },
  {
    q: "¿Cómo me preparo para la altura en Cusco?",
    a: "Cusco está a unos 3,400 m s. n. m. Te recomendamos llegar con un día libre para aclimatarte, comer ligero, tomar agua y evitar esfuerzos el primer día. Por eso muchas rutas empiezan en el Valle Sagrado, que está más bajo. Si tienes alguna condición de salud, consulta con tu médico antes de viajar.",
  },
  {
    q: "¿Cuál es la mejor época para cada destino?",
    a: "En Cusco y Machu Picchu, de mayo a octubre es temporada seca y de diciembre a marzo llueve más. Paracas y Huacachina se disfrutan todo el año, con más sol de diciembre a abril. En Tambopata llueve menos de abril a octubre. El clima puede cambiar, así que te ayudamos a elegir fechas con cierta flexibilidad.",
  },
  {
    q: "¿Cuáles son las formas de pago?",
    a: "Transferencia, depósito o tarjeta de crédito o débito. Reservas con un adelanto y puedes pagar el saldo en cuotas con tarjeta, según las condiciones de tu banco.",
  },
  {
    q: "¿Puedo viajar con niños?",
    a: "Sí. Ajustamos el ritmo, los hoteles y las actividades a su edad. Para Cusco y la Amazonía te recomendamos consultar antes con su pediatra por la altura y las vacunas.",
  },
  {
    q: "¿Qué pasa si necesito cambiar o cancelar?",
    a: "Cada servicio tiene sus propias condiciones. Hoteles, trenes y entradas, como las de Machu Picchu, suelen no ser reembolsables. Antes de pagar te explicamos qué se puede cambiar, hasta cuándo y con qué costo.",
  },
];
