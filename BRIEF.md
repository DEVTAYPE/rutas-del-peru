# BRIEF: Rutas del Perú, agencia de viajes

> Llena este archivo en cada proyecto nuevo. Lo que no sepas, déjalo en blanco y Claude lo propondrá en DIRECCION.md.

## 1. El negocio
- **Nombre:** Rutas del Perú
- **Qué es:** agencia de viajes en Lima que arma paquetes y tours por el Perú: Cusco y Machu Picchu, Paracas y Huacachina, y la Amazonía (Tambopata).
- **Negocio real o ficticio:** ficticio (demostración para contenido).
- **Qué queremos que haga el visitante (CTA principal):** pedir una cotización con el formulario (destino, fechas y número de viajeros) para que un asesor lo contacte.
- **CTA secundario:** escribir por WhatsApp.
- **Idioma:** español. **Moneda:** soles (S/).

## 2. Público y tono
- **Para quién:** parejas, familias y grupos de amigos de Lima (y extranjeros que viven en el Perú) que quieren conocer su país sin pasarse semanas organizando el viaje; también quien viaja por primera vez y quiere sentirse acompañado.
- **Tono en 3 palabras:** aventurero, cálido, confiable.
- **Cómo NO queremos vernos:** folleto turístico genérico, agencia de ofertas baratas con banners y descuentos gritones, recargado de clichés (zampoñas, grecas por todos lados).

## 3. Referencias
Pon en la carpeta `referencias/`:
- **Imágenes:** capturas recortadas de lo que te gusta, con nombre descriptivo (`hero-foto-a-sangre.png`, `tarjetas-destinos-apiladas.png`).
- **Videos cortos (.mp4):** grabaciones de pantalla de animaciones que te gustan (`anim-parallax-fotos.mp4`, `anim-tarjetas-apiladas.mp4`).
- **URLs:** en `referencias/urls.md`, con qué te gusta de cada una.

Máximo 6 a 8 referencias. Claude toma patrones (estructura, jerarquía, movimiento), no copia estilos.

## 4. Identidad visual
- **Dirección visual deseada:** editorial de revista de viajes: fotografía grande a sangre, mucho aire, tonos tierra cálidos inspirados en el paisaje peruano (arcilla de los Andes, arena de Paracas, verde de la selva). Elegante y con sensación de aventura, sin caer en lo rústico.

**Logo**
- **Logo:** texto
- **Subtítulo del logo (opcional):** Agencia de viajes

**Colores**
- **Modo:** claro (con alguna sección oscura sobre foto, como el hero o la galería).
- **Tendencia de color:** fondo crema/arena; acento terracota o arcilla; secundario verde selva profundo; texto en marrón oscuro o verde muy oscuro (no negro puro).
- **Colores que NO quiero:** morado, neón, azul eléctrico, rojo bandera saturado.

**Tipografías**
- **Fuentes que ya quiero usar (opcional):** (en blanco)
- **Estilo deseado:** serif de display con carácter para los títulos (aire editorial) + sans humanista legible para el texto.
- **Fuentes que me gustan / que no (opcional):** (en blanco)

## 5. Animaciones
- **Nivel de animación:** medio
- **Pieza firma que me gustaría (opcional):** tarjetas apiladas de destinos (Cusco, Paracas, Amazonía) que se van superponiendo al hacer scroll; fotos con parallax en el hero y en la galería.
- **Algo que NO quiero:** parallax exagerado que maree, video de fondo pesado en autoplay, animaciones que retrasen la carga.

## 6. Secciones
1. **Hero:** foto a sangre de paisaje andino con parallax suave, título con una palabra destacada en el color de acento (p. ej. "Descubre el Perú a tu *ritmo*"), subtítulo, 2 botones (cotizar / WhatsApp).
2. **Franja de beneficios:** 4 beneficios cortos con icono (p. ej. grupos pequeños, guías locales, pagos en cuotas, asistencia durante el viaje).
3. **Destinos (tarjetas apiladas):** Cusco y Machu Picchu, Paracas y Huacachina, Amazonía (Tambopata). Cada tarjeta con foto grande, duración (p. ej. "4 días / 3 noches"), 3 o 4 cosas que incluye, "desde S/" de ejemplo y botón "Cotizar este viaje".
4. **Cómo funciona:** 4 pasos (cuéntanos tu idea, armamos tu ruta, confirmas y reservas, viajas tranquilo).
5. **Galería / experiencias:** fotos con parallax de momentos del viaje (trekking, dunas, río, gastronomía).
6. **Preguntas frecuentes:** acordeón con 5 o 6 preguntas (qué incluye el paquete, altura y aclimatación en Cusco, mejor época para cada destino, formas de pago, viajar con niños, cambios y cancelaciones).
7. **Contacto:** Una seccion sencillo que rederija a whatsApp.
8. **Footer:** datos de contacto de ejemplo, redes, aviso de negocio ficticio.

## 7. Qué NO incluir
- Reserva o pago en línea, buscador de vuelos u hoteles, tienda, blog, newsletter, área de clientes / login, testimonios u opiniones de clientes.

## 8. Cuidados del sector
- Precios siempre marcados como "de ejemplo" y "desde"; nada de "precio garantizado" ni ofertas con cuenta regresiva.
- No prometer clima, avistamiento de fauna ni disponibilidad de entradas a Machu Picchu (el ingreso es limitado); usar "sujeto a disponibilidad".
- Nada de premios, sellos oficiales, certificaciones ni cifras de viajeros inventadas.
- Nada de testimonios inventados presentados como reales.

## 9. Iconos
- Usar Phosphor (light); verificar primero qué existe (p. ej. `Mountains`, `Compass`, `Backpack`, `Boat`, `Tree`, `Users`, `CreditCard`, `Headset`, `MapPin`, `CalendarBlank`).
- Propios solo si no existen: llama, terrazas andinas, duna con oasis (Huacachina).

## 10. Imágenes
- **Imágenes con IA:** no
- **Fotos que ya tengo** (ponlas en `assets-raw/` y anótalas aquí con su uso):
  - Ninguna.

## 11. Opciones del flujo
- **Revisar preview antes de seguir:** no
- **Notas extra:** debe verse impecable en móvil, tablet y escritorio, porque al final la mostraré en PageSpeed. El parallax debe hacerse con `transform` (no `background-attachment: fixed`), reducirse en móvil y desactivarse con `prefers-reduced-motion`; fotos en WebP/AVIF con tamaños responsivos y carga diferida fuera del hero.