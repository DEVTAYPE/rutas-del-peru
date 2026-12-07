# Dirección de arte · Rutas del Perú

> Fuente de verdad visual. **Decisión (2026-12-06): Paleta B · "Selva y adobe" + Tipografía A · Fraunces + Commissioner.** Valores de la combinación: texto `base` de 16 px con interlineado 1.65, espacio fino (U+200A) antes de la cursiva y wordmark en Fraunces 600. La Paleta A y la Tipografía B quedan como referencia descartada.
> Negocio ficticio (demostración para contenido). Idioma: español. Moneda: soles (S/).

**Avisos (el BRIEF gana sobre CLAUDE.md):**
- El BRIEF pide modo **claro**, así que las dos paletas son claras. Las secciones oscuras (hero, galería y footer) usan el token `inverse`.
- El BRIEF pide parallax **reducido en móvil** (no apagado): ±8 % en escritorio y ±4 % en móvil. Se desactiva con `prefers-reduced-motion`.
- Interpretación: el CTA principal es un formulario de cotización y la sección de Contacto debe "redirigir a WhatsApp". Por eso el formulario (destino, fechas y viajeros) **abre WhatsApp con el mensaje ya armado**. No necesita backend y es compatible con `output: 'export'`.

---

## 1. Concepto: "Cuaderno de ruta"

Una revista de viajes impresa sobre papel arena. Fotografía grande a sangre que respira, titulares en serif con **una palabra en cursiva que marca el ritmo**, y tres tonos sacados del mapa: la **arcilla** de los Andes, la **arena** de Paracas y el **verde** de la selva. Cada destino es dueño de uno de esos tonos. Lo aventurero lo pone la foto; la página, alrededor, es calmada y confiable.

---

## 2. Resumen de referencias

No hay videos y `referencias/urls.md` está vacío, así que el análisis se basa en las 2 capturas.

**`estructura-orden-fuentes-componentes.png`** (landing de panadería)
- **Estructura:** título display gigante → hero en 3 columnas (texto y CTA / imagen en marco redondeado / argumentos) → franja marquee → títulos de sección grandes con una acción a la derecha → grilla de tarjetas.
- **Tipografía:** serif display muy pesada en los títulos y sans pequeña en el texto. El texto es marrón muy oscuro sobre blanco roto, nunca negro.
- **Destaca:** la franja marquee de palabras clave y el ritmo "título grande + acción alineada a la derecha".
- **Adaptamos:** el orden y la jerarquía, el marquee (recto y sobrio, sin inclinar) y el texto marrón. **No adaptamos:** los colores caramelo ni la serif western.

**`hero-navbar-ejemplo-design.png`** (inversión inmobiliaria)
- **Estructura:** navbar en píldora flotante y translúcida, título centrado sobre la foto a sangre y CTA en píldora oscura.
- **Tipografía:** sans fina combinada con **una palabra en serif cursiva** ("property *investments*"). El mismo recurso se repite en los títulos de sección.
- **Destaca:** la píldora de navegación y la mezcla de letra recta y cursiva, que es justo el "Descubre el Perú a tu *ritmo*" del BRIEF.
- **Adaptamos:** la navbar en píldora con wordmark (sin icono), la palabra destacada en cursiva y en acento, y los eyebrows en píldora. **No adaptamos:** el azul, los gradientes rosados ni los widgets tipo dashboard.

**Dirección única:** revista de viajes. Tomamos el orden y el marquee de la referencia 1 y el hero y la navbar de la referencia 2, todo en los tonos tierra del BRIEF. Las dos referencias no se contradicen: una aporta la estructura y la otra la cabecera.

---

## 3. Paletas (las dos claras, claramente distintas)

Las dos usan los mismos nombres semánticos. Además de la lista base, se agregan estos tokens:
- `border-strong`: los bordes de los campos necesitan 3:1.
- `secondary`: el verde selva del BRIEF.
- `inverse`, `text-inverse`, `text-inverse-muted` y `border-inverse`: para las secciones oscuras.
- `accent-on-dark`: el acento normal no llega a AA sobre fondos oscuros.

Contrastes calculados con la fórmula WCAG 2.x.

### Paleta A · "Arcilla y arena" (descartada, referencia)
Dominan la arena y la terracota, con el verde de apoyo. Las secciones oscuras van en marrón noche. Se siente cálida, de barro cocido y sol de tarde.

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `background` | `#F3EBDD` | Fondo general (crema arena) | — |
| `surface` | `#EADDC8` | Bandas y tarjetas alternas (arena tostada) | — |
| `surface-elevated` | `#FAF6EF` | Tarjetas, campos y menús | — |
| `border` | `#D8C7AD` | Divisores y bordes de tarjeta | decorativo |
| `border-strong` | `#94806B` | Borde de los campos | 3.5:1 sobre elevated · 3.2:1 sobre background |
| `text` | `#2B1E16` | Texto principal (café oscuro) | 13.6:1 · AAA |
| `text-muted` | `#6A5545` | Texto secundario | 5.9:1 sobre background · 5.2:1 sobre surface |
| `accent` | `#A2481F` | Botón primario, palabra destacada y links | 5.1:1 sobre background · 4.5:1 sobre surface |
| `accent-hover` | `#87391A` | Hover del primario | 7.4:1 con texto claro |
| `secondary` | `#2F4A35` | Verde selva: marquee, tarjeta de Amazonía | 8.2:1 con texto `background` |
| `inverse` | `#241912` | Secciones oscuras (marrón noche) | — |
| `text-inverse` | `#F3EBDD` | Texto en las secciones oscuras | 14.5:1 |
| `text-inverse-muted` | `#C9B8A3` | Texto secundario en las secciones oscuras | 8.9:1 sobre inverse · 5.1:1 sobre secondary |
| `accent-on-dark` | `#E8A57C` | Acento sobre fondo oscuro o foto | 8.3:1 sobre inverse · 4.7:1 sobre secondary |
| `border-inverse` | `text-inverse` al 16 % | Divisores en las secciones oscuras | decorativo |
| `success` | `#3D6B3F` | Estado de éxito | 5.3:1 |
| `warning` | `#8A5A00` | Avisos | 5.0:1 |
| `error` | `#A1262E` | Errores (siempre con icono y texto) | 6.3:1 |

El texto sobre el botón primario usa `surface-elevated` sobre `accent`: **5.6:1**.
Ver en Coolors: https://coolors.co/f3ebdd-eaddc8-2b1e16-a2481f-2f4a35-241912

### Paleta B · "Selva y adobe" (ELEGIDA)
Domina el verde profundo y la arcilla rojiza queda como acento. El fondo es un lino más pálido, con superficies salvia, y las secciones oscuras van en verde noche. Se siente fresca, de selva y adobe.

| Token | Hex | Uso | Contraste |
|---|---|---|---|
| `background` | `#F5F1E8` | Fondo general (lino) | — |
| `surface` | `#E6E5D5` | Bandas y tarjetas alternas (salvia pálida) | — |
| `surface-elevated` | `#FCFAF5` | Tarjetas, campos y menús | — |
| `border` | `#CDCFBB` | Divisores y bordes de tarjeta | decorativo |
| `border-strong` | `#7A8574` | Borde de los campos | 3.7:1 sobre elevated · 3.4:1 sobre background |
| `text` | `#15241B` | Texto principal (verde casi negro) | 14.3:1 · AAA |
| `text-muted` | `#4F5E53` | Texto secundario | 6.1:1 sobre background · 5.4:1 sobre surface |
| `accent` | `#A3412F` | Botón primario, palabra destacada y links | 5.6:1 sobre background · 4.9:1 sobre surface |
| `accent-hover` | `#883424` | Hover del primario | 7.9:1 con texto claro |
| `secondary` | `#1F3D2B` | Verde selva profundo: marquee, tarjeta de Amazonía, bloques | 10.6:1 con texto `background` |
| `inverse` | `#13281C` | Secciones oscuras (verde noche) | — |
| `text-inverse` | `#F2EEE4` | Texto en las secciones oscuras | 13.4:1 |
| `text-inverse-muted` | `#B5C1B2` | Texto secundario en las secciones oscuras | 8.3:1 sobre inverse · 6.4:1 sobre secondary |
| `accent-on-dark` | `#EC9C80` | Acento sobre fondo oscuro o foto | 7.1:1 sobre inverse · 5.5:1 sobre secondary |
| `border-inverse` | `text-inverse` al 16 % | Divisores en las secciones oscuras | decorativo |
| `success` | `#2F6B45` | Estado de éxito | 5.6:1 |
| `warning` | `#8B5E0B` | Avisos | 5.0:1 |
| `error` | `#A8253F` | Errores (siempre con icono y texto) | 6.2:1 |

El texto sobre el botón primario usa `surface-elevated` sobre `accent`: **6.0:1**.
Ver en Coolors: https://coolors.co/f5f1e8-e6e5d5-15241b-a3412f-1f3d2b-13281c

**En qué se diferencian:** la A se lee **terracota y marrón** (cálida); la B, **verde y lino** (fresca), con un acento más rojizo. El rol del verde cambia: en la A es de apoyo y en la B es dominante.

---

## 4. Tipografías (serif display con carácter + sans humanista)

Ninguna está en la lista "Evita". Todas tienen varios pesos y cursiva en la familia de títulos. La disponibilidad se verificó en las APIs de Google Fonts y de Fontshare.

### Tipografía A · "Editorial cálida" (ELEGIDA)
- **Títulos: Fraunces** (Google Fonts), una serif "old style" variable con eje óptico (`opsz`). En tamaños grandes se vuelve fina y elegante. Su cursiva tiene mucho carácter para la palabra destacada, y su calidez encaja con el tono "cálido" del BRIEF. Ficha: https://fonts.google.com/specimen/Fraunces
- **Texto: Commissioner** (Google Fonts), una sans humanista de bajo contraste y proporciones clásicas. Es muy legible a 16 px, está bien espaciada y tiene un dibujo con calma. Ficha: https://fonts.google.com/specimen/Commissioner
- **Pesos:** Fraunces 400 (display y h2), 500 (h3), cursiva 400 y 600 (wordmark). Commissioner 400, 500 y 600.

### Tipografía B · "Revista de expedición" (descartada, referencia)
- **Títulos: Zodiak** (Fontshare), una serif de alto contraste y remates afilados, con cursivas. Es más filosa y "de portada" que Fraunces: aporta el lado aventurero y premium. Ficha: https://www.fontshare.com/fonts/zodiak
- **Texto: Source Sans 3** (Google Fonts), una sans humanista muy probada para leer en pantalla, neutra y clara. Ficha: https://fonts.google.com/specimen/Source+Sans+3
- **Pesos:** Zodiak 400 (display y h2), 700 (h3 y wordmark) y cursiva 400. Source Sans 3 400 y 600.
- En la Fase 2, Zodiak se carga con `next/font/local` (los .woff2 van a `src/fonts/`) y Source Sans 3 con `next/font/google`.

### Escala (5 tamaños, fluida, desde móvil)
| Token | Móvil → escritorio | Interlineado | Tracking | Uso |
|---|---|---|---|---|
| `display` | 44 → 96 px · `clamp(2.75rem, 1.6rem + 4.9vw, 6rem)` | 1.02 | −0.025em | H1 del hero |
| `h2` | 32 → 56 px · `clamp(2rem, 1.25rem + 2.5vw, 3.5rem)` | 1.08 | −0.02em | Títulos de sección y de tarjeta de destino |
| `lg` | 20 → 26 px · `clamp(1.25rem, 1.05rem + 0.6vw, 1.625rem)` | 1.25 (título) / 1.5 (entradilla) | −0.01em | h3, entradillas, preguntas del FAQ |
| `base` | 16 px (A) / 17 px (B) | 1.65 (A) / 1.6 (B) | 0 | Texto, botones, labels y navegación |
| `sm` | 13 px | 1.45 | 0.14em en mayúsculas | Eyebrow, notas de precio, pies de foto y aviso legal |

- B usa 17 px de texto porque Source Sans 3 tiene una altura de x menor. Así las dos se leen igual de grandes.
- Los títulos llevan `text-wrap: balance` y los párrafos `text-wrap: pretty`.
- La palabra destacada va en `<em>` (cursiva 400) con `accent` sobre fondo claro y `accent-on-dark` sobre fondo oscuro o foto.
- La cursiva grande "se come" el espacio anterior, sobre todo en Fraunces por su eje óptico. En la web se compensa con un espacio fino (U+200A) en `em::before`: a diferencia de un `margin-left`, casi no se nota cuando la cursiva empieza una línea.

---

## 5. Reglas de componentes

**Curva y tiempos:** `cubic-bezier(.22,1,.36,1)` en CSS y `power3.out` en GSAP. Los hovers duran entre 0.4 y 0.6 s.

**Botones** (píldora de 48 px de alto, padding de 24 px, texto `base` 600):
- **Primario:** fondo `accent` y texto `surface-elevated`. En el hover, un relleno de `accent-hover` entra desde la izquierda (`::before` con `translateX`) y la flecha `ArrowRight` se mueve 4 px.
- **Secundario:** fondo transparente y borde de 1 px en `currentColor`. En el hover se rellena con `text`, que entra desde la izquierda, y el texto pasa a `background`. Sobre fondo oscuro usa `text-inverse` y el texto pasa a `inverse`.
- **Ghost:** link sin caja, con un subrayado que crece de izquierda a derecha y `ArrowRight`. Mínimo 44 px de alto táctil.
- **WhatsApp:** variante secundaria con `WhatsappLogo`. **No** se usa el verde de WhatsApp.
- **Estados:** foco con `outline` de 2 px en `accent` y offset de 3 px (en las secciones oscuras, `accent-on-dark`). Deshabilitado: opacidad .5, sin hover y `cursor: not-allowed`.
- **Magnético:** solo en "Cotizar mi viaje" del hero, solo con `pointer: fine` y como máximo 6 px.

**Tarjetas:**
- Radio de 24 px, borde de 1 px `border` y fondo `surface-elevated`. Sin sombra en reposo.
- Con hover: `translateY(-4px)` + una sombra suave (`0 16px 40px -20px` con `text` al 28 %).
- **Tarjeta de destino:** radio de 32 px y padding de 16 px. La foto va en un marco interno de 20 px de radio, en 4:3. Se alterna el fondo: Cusco `surface-elevated`, Paracas `surface` y Amazonía `secondary` (con textos `text-inverse`).

**Eyebrow:** píldora con borde de 1 px `border-strong`, punto de 6 px en `accent`, texto `sm` 600 en mayúsculas y tracking de 0.14em, en `text-muted` (patrón de la referencia 2). En las secciones oscuras: `border-inverse`, `accent-on-dark` y `text-inverse-muted`.

**Divisores:** línea de 1 px `border` (o `border-inverse`). En "Cómo funciona", una línea horizontal une los pasos.

**Campos de formulario:**
- 52 px de alto, radio de 14 px, fondo `surface-elevated`, borde de 1 px `border-strong` y texto `base`.
- **Label visible** encima (`base` 500). La ayuda va debajo en `sm` y `text-muted`.
- **Foco:** borde `accent` + anillo de 3 px de `accent` al 22 %.
- **Error:** borde `error` + `WarningCircle` + mensaje en `error` junto al campo, con `aria-invalid="true"` y `aria-describedby`.
- **Deshabilitado:** fondo `surface`, texto `text-muted` y borde `border`.
- **Éxito:** borde `success` + `CheckCircle`. El mensaje general se anuncia con `aria-live="polite"`.
- **Stepper de viajeros:** botones `Minus`/`Plus` de 44 px con `aria-label`.

**Radios:** `sm` 10 px (chips y etiquetas), `md` 14 px (campos), `lg` 24 px (tarjetas), `xl` 32 px (tarjeta de destino y marcos de foto grandes) y `full` (botones, píldoras y navbar).

**Bordes y sombras:** bordes siempre de 1 px. Hay una sola sombra suave (`shadow-soft`) que solo se usa para elevar: tarjetas con hover, navbar sólida y menú móvil.

**Espaciado y layout:** contenido de 1240 px como máximo. Márgenes laterales de 16 px en móvil, 32 en tablet y 48 en escritorio. Padding de sección `clamp(80px, 10vw, 160px)`. Header fijo con `scroll-margin-top` en las anclas. Los elementos táctiles miden 44 px o más.

**Texturas (código):** grano SVG muy sutil sobre las fotos y las secciones oscuras, y curvas de nivel topográficas casi imperceptibles de fondo en "Cómo funciona".

---

## 6. Mapa de secciones

Nivel **medio**: intro del hero + revelados + **una** pieza firma. Como máximo un efecto llamativo por sección.

**Reglas comunes de movimiento:**
- Curva `power3.out`, duraciones de 0.6 a 1 s, stagger de 0.06 a 0.12 s y desplazamientos de 24 a 40 px.
- Los revelados se ejecutan una sola vez (`once: true`). Solo el parallax y las tarjetas apiladas usan `scrub`.
- Lenis solo en escritorio y no en pantallas táctiles. Se llama a `ScrollTrigger.refresh()` cuando cargan las fuentes y las imágenes.
- Con `prefers-reduced-motion` o sin JS, todo se ve en su estado final: sin `scale`, sin parallax y con el marquee detenido.
- En `reduced-motion` se usa `transition: none`, **no** el truco `* { transition-duration: .01ms }`. Ese truco activa transiciones CSS en todas las propiedades, GSAP lee valores a medio camino y los `from()` se quedan en `opacity: 0`. Se comprobó en el muestrario.

### 0 · Header
- **Objetivo:** orientarse y cotizar desde cualquier punto.
- **Contenido:** navbar en píldora flotante con el wordmark, los links *Destinos · Cómo funciona · Experiencias · Preguntas* y el botón primario pequeño "Cotizar". En móvil: wordmark + botón `List`/`X` que abre un panel con los links y los 2 CTA.
- **Animación:** **13 · header inteligente**. Translúcido (`inverse` al 35 % con `backdrop-filter`) sobre el hero, y sólido (`surface-elevated` al 92 % + borde + `shadow-soft`) después del hero. Se oculta al bajar y aparece al subir. **12** subrayado animado en los links.

### 1 · Hero: **MOMENTO WOW**
- **Objetivo:** emocionar e invitar a cotizar en 3 segundos.
- **Contenido:** foto a sangre de un paisaje andino (100svh, como mínimo 640 px) sobre fondo `inverse`, con un degradado `inverse` desde abajo para que el texto se lea.
  - Eyebrow: "Viajes por el Perú desde Lima".
  - **H1:** "Descubre el Perú a tu *ritmo*" (`display`, `text-inverse`, *ritmo* en cursiva `accent-on-dark`).
  - Subtítulo (`lg`): "Armamos tu viaje a Cusco, Paracas o la Amazonía con guías locales, grupos pequeños y un asesor que te acompaña antes, durante y después del viaje."
  - Botones: **"Cotizar mi viaje"** (primario, va a `#cotizar`) y **"Escríbenos por WhatsApp"** (secundario sobre oscuro).
  - Línea inferior (`sm`): "Cusco y Machu Picchu · Paracas y Huacachina · Amazonía (Tambopata)".
- **Animación: patrón 1, intro del hero** (menos de 1.6 s en total):
  1. La foto entra con `clip-path: inset(100% 0 0 0)` → `inset(0)` en 1.1 s, desde t = 0, junto con `scale: 1.08 → 1` en 1.4 s.
  2. El H1 sube por líneas con SplitText (`type: "lines"`, `mask: "lines"`, `autoSplit: true`): `yPercent: 100 → 0`, 0.9 s, stagger de 0.1, desde t = 0.15.
  3. El subtítulo hace fade-up de 24 px en t = 0.55.
  4. Los botones hacen fade-up con stagger de 0.08 en t = 0.65.
- **Además: patrón 5, parallax** de la foto con `scrub` al salir del hero: `yPercent 0 → 8` en escritorio y `0 → 4` en móvil, dentro de un contenedor con `overflow: hidden`. **12** efecto magnético en "Cotizar mi viaje".
- **LCP:** la foto lleva `fetchpriority="high"` y **nunca empieza con `opacity: 0`**. El H1 se anima solo con `transform`. Si en la Fase 3 el `clip-path` retrasa el LCP, el revelado de la foto pasa a ser solo `scale`.

### 2 · Franja de destinos (marquee)
- **Objetivo:** dar ritmo entre el hero y el contenido (patrón de la referencia 1).
- **Contenido:** "Cusco · Machu Picchu · Valle Sagrado · Paracas · Islas Ballestas · Huacachina · Tambopata · Lago Sandoval", en la fuente de títulos a tamaño `lg`, sobre `secondary`. Los separadores son puntos de 6 px en `accent-on-dark`.
- **Animación:** **11 · marquee CSS** (unos 40 s por vuelta). Se pausa con hover y se detiene con `reduced-motion`. *Es opcional: si no te convence, se quita sin afectar al resto.*

### 3 · Beneficios
- **Objetivo:** responder "¿por qué con ellos?" de un vistazo.
- **Contenido** (4 columnas en escritorio, 2×2 en tablet, 1 o 2 columnas en móvil; icono de 32 px en `accent`, título `lg` y texto `base` `text-muted`):
  - `UsersThree` **Grupos pequeños**: "Salidas de hasta 12 viajeros para ir con calma y conocer a fondo cada lugar."
  - `Compass` **Guías locales**: "Guías que viven en cada destino y conocen sus historias, sus caminos y su cocina."
  - `CreditCard` **Pagos en cuotas**: "Reservas con un adelanto y pagas el resto en cuotas con tu tarjeta."
  - `Headset` **Asistencia durante el viaje**: "Un asesor te acompaña por WhatsApp desde que sales de casa hasta que vuelves."
- **Animación:** **2 · revelado al scroll**, fade-up de 24 px con stagger de 0.08.

### 4 · Destinos: **★ PIEZA FIRMA, tarjetas apiladas**
- **Objetivo:** mostrar los 3 viajes y llevar a cotizar uno concreto.
- **Cabecera** (patrón de la referencia 1): eyebrow "Destinos"; **H2** "Tres rutas para *empezar*"; a la derecha: "Cada viaje se ajusta a tus fechas y a tu ritmo. Precios de ejemplo, sujetos a disponibilidad."
- **Tarjetas** (foto a la izquierda y datos a la derecha en escritorio; foto arriba en móvil):
  1. **01 · Cusco y Machu Picchu** · icono `TerrazasAndinas` · "Andes · Cusco" · `Clock` 4 días / 3 noches · "Valle Sagrado, la ciudad imperial y la llegada a Machu Picchu en tren."
     - Incluye: traslados aeropuerto–hotel–aeropuerto · 3 noches de hotel con desayuno · tour por el Valle Sagrado con guía local · tren y entrada a Machu Picchu (*sujeto a disponibilidad*).
     - **Desde S/ 1,890** por persona · *precio de ejemplo*.
  2. **02 · Paracas y Huacachina** · icono `DunaOasis` · "Costa · Ica" · 2 días / 1 noche · "Mar, desierto y un oasis a pocas horas de Lima."
     - Incluye: bus turístico ida y vuelta desde Lima · paseo en lancha a las Islas Ballestas (*sujeto al estado del mar*) · tubulares y sandboard en las dunas de Huacachina · 1 noche de hotel con desayuno.
     - **Desde S/ 690** por persona · *precio de ejemplo*.
  3. **03 · Amazonía (Tambopata)** · icono `Tree` · "Selva · Madre de Dios" · 4 días / 3 noches · "Lodge en la selva, ríos y lagos de aguas quietas."
     - Incluye: traslados desde el aeropuerto de Puerto Maldonado · 3 noches en lodge con pensión completa · paseo en bote y canoa por el lago Sandoval · caminatas guiadas de día y de noche (*no podemos garantizar el avistamiento de fauna*).
     - **Desde S/ 1,590** por persona · *precio de ejemplo*.
  - Botón primario **"Cotizar este viaje"**: lleva a `#cotizar` con el destino ya elegido en el formulario.
  - Nota común (`sm`): "Precios de ejemplo por persona, en habitación doble. No incluyen vuelos. Sujetos a disponibilidad."
- **Animación: patrón 7, tarjetas apiladas:**
  - Cada tarjeta es `position: sticky` con `top: calc(altura del header + 24px + índice × 16px)`, de modo que asoma el borde de la tarjeta anterior.
  - Cuando la siguiente tarjeta la cubre, la de atrás baja con `scrub` a `scale: 0.94` (0.97 en móvil) y se oscurece un poco con un velo de `inverse` al 0 → 20 %.
  - El H2 usa el **patrón 3** (líneas, más corto).
  - En móvil las tarjetas son compactas (foto 16:10) para que cada una quepa en 812 px de alto.
  - Con `reduced-motion` o sin JS, el sticky se mantiene pero sin `scale` ni velo.

### 5 · Cómo funciona
- **Objetivo:** quitar el miedo a organizar el viaje.
- **Contenido** (fondo `surface` con curvas de nivel muy sutiles): eyebrow "Cómo funciona"; **H2** "Tu viaje en cuatro *pasos*". Pasos numerados en la fuente de títulos (`lg`, `accent`):
  - **01** `ChatCircleText` **Cuéntanos tu idea**: "Destino, fechas y con quién viajas. Con eso basta para empezar."
  - **02** `Path` **Armamos tu ruta**: "Te enviamos un itinerario con hoteles, horarios y el precio detallado."
  - **03** `CalendarCheck` **Confirmas y reservas**: "Ajustamos lo que quieras y reservas con un adelanto."
  - **04** `Backpack` **Viajas tranquilo**: "Llevas todo en tu celular y un asesor te acompaña por WhatsApp."
- **Animación:** **3** título por líneas + **2** pasos con stagger de 0.1. La línea que los une se dibuja una sola vez con `scaleX: 0 → 1` (horizontal en escritorio, vertical en móvil).

### 6 · Galería / experiencias (sección oscura)
- **Objetivo:** hacer sentir el viaje.
- **Contenido** (fondo `inverse` con grano): eyebrow "Experiencias"; **H2** "Lo que se vive en el *camino*"; entradilla: "Caminatas entre montañas, atardeceres en las dunas, mañanas en el río y una cocina que se queda contigo."
  - Grilla editorial asimétrica de 5 fotos (en escritorio, 2 columnas desfasadas), cada una con un pie de foto `sm` en `text-inverse-muted` e icono:
    - `Llama` Trekking · Salkantay, Cusco
    - `DunaOasis` Atardecer en las dunas · Huacachina, Ica
    - `Boat` Mañana en el río · Amazonía peruana (la foto elegida es de Iquitos, no de Tambopata)
    - `ForkKnife` Cocina peruana · Lima
    - `TerrazasAndinas` Terrazas de Moray · Valle Sagrado, Cusco
- **Animación:** **5 · parallax suave** dentro de cada marco (`yPercent ±8` en escritorio y ±4 en móvil, con `scrub` y `overflow: hidden`) + **3** en el título. Los pies de foto entran con fade simple.

### 7 · Preguntas frecuentes
- **Objetivo:** resolver las dudas que frenan la cotización.
- **Contenido** en dos columnas. A la izquierda: eyebrow, **H2** "Lo que nos suelen *preguntar*" y "¿Tienes otra duda? Escríbenos por WhatsApp y te respondemos." + link ghost. A la derecha, el acordeón:
  1. **¿Qué incluye un paquete?** Depende de la ruta, pero antes de que pagues te detallamos por escrito los hoteles, traslados, tours, entradas y comidas incluidas. Los vuelos se cotizan aparte.
  2. **¿Cómo me preparo para la altura en Cusco?** Cusco está a unos 3,400 m s. n. m. Te recomendamos llegar con un día libre para aclimatarte, comer ligero, tomar agua y evitar esfuerzos el primer día. Por eso muchas rutas empiezan en el Valle Sagrado, que está más bajo. Si tienes alguna condición de salud, consulta con tu médico antes de viajar.
  3. **¿Cuál es la mejor época para cada destino?** En Cusco y Machu Picchu, de mayo a octubre es temporada seca y de diciembre a marzo llueve más. Paracas y Huacachina se disfrutan todo el año, con más sol de diciembre a abril. En Tambopata llueve menos de abril a octubre. El clima puede cambiar, así que te ayudamos a elegir fechas con cierta flexibilidad.
  4. **¿Cuáles son las formas de pago?** Transferencia, depósito o tarjeta de crédito o débito. Reservas con un adelanto y puedes pagar el saldo en cuotas con tarjeta, según las condiciones de tu banco.
  5. **¿Puedo viajar con niños?** Sí. Ajustamos el ritmo, los hoteles y las actividades a su edad. Para Cusco y la Amazonía te recomendamos consultar antes con su pediatra por la altura y las vacunas.
  6. **¿Qué pasa si necesito cambiar o cancelar?** Cada servicio tiene sus propias condiciones. Hoteles, trenes y entradas, como las de Machu Picchu, suelen no ser reembolsables. Antes de pagar te explicamos qué se puede cambiar, hasta cuándo y con qué costo.
- **Animación:** **14 · acordeón** con `<details name="faq">` nativo (funciona sin JS y solo deja una abierta). La altura se anima con CSS (`::details-content` + `interpolate-size` donde haya soporte; donde no, se abre al instante). El icono cambia de `Plus` a `Minus`, sin giros. El título usa el **patrón 3**.

### 8 · Contacto / cotizar (`#cotizar`)
- **Objetivo:** convertir (el CTA principal).
- **Contenido:** un bloque `secondary` con el texto a la izquierda y el formulario en una tarjeta `surface-elevated` a la derecha.
  - Eyebrow "Cotiza sin compromiso"; **H2** "Cuéntanos tu idea y armamos tu *ruta*"; "Completa estos datos y se abrirá WhatsApp con tu mensaje listo. Un asesor te responde de lunes a sábado, de 9:00 a 19:00."
  - **Campos:**
    - **Destino** (select: Cusco y Machu Picchu / Paracas y Huacachina / Amazonía (Tambopata) / Aún no lo decido).
    - **Fecha de ida** y **fecha de regreso**.
    - **Viajeros**: stepper de 1 a 20.
    - **Tu nombre** (opcional).
  - **Botón:** "Enviar por WhatsApp". Abre `wa.me/<número>?text=` con "Hola, Rutas del Perú. Quiero cotizar un viaje a {destino}. Fechas: del {ida} al {regreso}. Viajeros: {n}. Mi nombre es {nombre}."
  - **Errores junto a cada campo:**
    - Destino: "Elige un destino o marca «Aún no lo decido»."
    - Fecha de ida: "Indica la fecha de ida."
    - Fecha de regreso: "La fecha de regreso debe ser posterior a la de ida."
  - **Éxito:** se anuncia con `aria-live`: "Listo. Abrimos WhatsApp con tu mensaje."
  - Sin JS se muestra un link directo "Escríbenos por WhatsApp".
- **Animación:** **2 · fade-up** del bloque.

### 9 · Footer (oscuro)
- **Contenido** (fondo `inverse`):
  - Wordmark grande (variante footer) y "Agencia de viajes en Lima. Armamos viajes por el Perú a tu ritmo."
  - Contacto *de ejemplo*: "Av. Ejemplo 123, Miraflores, Lima" · "+51 900 000 000" · "hola@rutasdelperu.example".
  - Navegación y redes: `InstagramLogo`, `FacebookLogo`, `TiktokLogo` y `YoutubeLogo` (enlaces de ejemplo).
  - Aviso: "Rutas del Perú es una agencia ficticia creada como demostración. Precios, datos de contacto y condiciones son de ejemplo." · "© 2026 Rutas del Perú".
- **Animación:** ninguna.

**Resumen:** momento wow = **intro del hero**; pieza firma = **★ tarjetas apiladas de destinos**. El parallax del hero y de la galería lo pide el BRIEF y no es una pieza firma (patrón 5).

**Adaptación a móvil:**
- Las tarjetas apiladas siguen con sticky, pero compactas y con `scale` 0.97.
- Parallax de ±4 %. Sin efecto magnético. Lenis apagado.
- El menú pasa a un panel.
- Las grillas: beneficios 1–2 columnas, pasos en columna con la línea vertical, galería en 1 columna con alturas alternadas.

---

## 7. Logo e iconos

**Logo: solo texto** (no hay logo en `assets-raw/`).
- "Rutas del Perú" en Fraunces 600 (tipografía elegida), con tracking −0.01em y mayúsculas y minúsculas normales.
- Debajo, el subtítulo **"AGENCIA DE VIAJES"** en la sans 600, a 10 px, en mayúsculas y con tracking de 0.22em.
- **Header:** compacto en 2 líneas (nombre a 22 px).
- **Footer:** grande (nombre a `display` reducido, unos 64 px en escritorio) con el subtítulo a 12 px.
- Es texto HTML real en `src/components/Logo.tsx`. Sin monogramas, símbolos ni iconos.

**Iconos: Phosphor light** (`@phosphor-icons/react` v2.1.10, `weight="light"`, mismo tamaño en toda la web; `@phosphor-icons/react/dist/ssr` en Server Components). Todos están verificados en el paquete:

| Uso | Icono |
|---|---|
| Beneficios | `UsersThree`, `Compass`, `CreditCard`, `Headset` |
| Pasos | `ChatCircleText`, `Path`, `CalendarCheck`, `Backpack` |
| Tarjetas de destino | `Clock` (duración), `Check` (incluye), `Tree` (Amazonía), `Info` (nota de precios) |
| Formulario | `MapPin` (destino), `CalendarBlank` (fechas), `Users` (viajeros), `Minus` / `Plus` (stepper), `WarningCircle` (error), `CheckCircle` (éxito) |
| CTA y navegación | `WhatsappLogo`, `ArrowRight`, `ArrowUpRight` (enlaces externos), `List` / `X` (menú) |
| FAQ | `Plus` / `Minus` |
| Galería | `Boat`, `ForkKnife` (y `PersonSimpleHike` como alternativa al de la llama) |
| Footer | `EnvelopeSimple`, `Phone`, `InstagramLogo`, `FacebookLogo`, `TiktokLogo`, `YoutubeLogo` |

**SVG propios** (no existen en Phosphor; se verificó que no hay `Llama`, `Dune` ni `Terrain`). Van en `src/components/icons/`, con grilla de 256, trazo 12, `stroke-linecap/linejoin: round` y `fill: none`, igual que Phosphor light:
- `TerrazasAndinas`: cerro redondeado con 3 andenes curvos. Para la etiqueta de Cusco y la foto de Moray.
- `DunaOasis`: dos dunas, una laguna en forma de lente y una palmera. Para la etiqueta de Paracas y Huacachina y la foto de las dunas.
- `Llama`: llama de perfil de línea continua. Para el pie de foto del trekking.

En `muestrario.html` hay un primer borrador de los tres.

---

## 8. Lista de imágenes

**Sin IA** (`Imágenes con IA: no`) y sin fotos del usuario. Se buscan y descargan en la Fase 2 desde **Unsplash o Pexels** a `public/img/`, y se optimizan con `scripts/optimize-images.mjs` (AVIF + WebP en 640/1024/1600/2400).

**Criterios para cada foto:**
- Que responda la URL.
- Sin logos, marcas, carteles ni texto.
- Luz cálida de mañana o tarde.
- Gente pequeña o de espaldas, sin retratos posados.

**Tratamiento común con sharp:** un poco más cálida, contraste +5 %, sombras con un leve tinte hacia `inverse` y luces hacia `background`.

Todas se registran en `src/data/images.ts` con su fuente y autor.

| # | Sección | Qué debe mostrar | Proporción | Búsqueda |
|---|---|---|---|---|
| 1 | Hero | Paisaje andino amplio (valle con montañas o nevado al fondo), con cielo o una zona tranquila donde quepa el título. Sin gente o con una figura pequeña | 16:9 (escritorio) + recorte 4:5 (móvil) | "Sacred Valley Peru", "Ausangate", "Andes Cusco landscape", "Valle Sagrado" |
| 2 | Destino · Cusco | Machu Picchu en la vista clásica o con niebla suave | 4:3 | "Machu Picchu", "Machu Picchu morning" |
| 3 | Destino · Paracas | Laguna de Huacachina con dunas, a la hora dorada | 4:3 | "Huacachina oasis", "Huacachina dunes" |
| 4 | Destino · Amazonía | Río o lago amazónico con selva, idealmente con un bote | 4:3 | "Tambopata river", "Peruvian Amazon boat", "Madre de Dios rainforest" |
| 5 | Galería · trekking | Caminantes de espaldas en un sendero de montaña | 4:5 | "Salkantay trek", "hiking Peru Andes" |
| 6 | Galería · dunas | Dunas al atardecer con huellas o una tabla de sandboard (sin marcas) | 3:2 | "Ica dunes sunset", "sandboarding Huacachina" |
| 7 | Galería · río | Canoa o bote en un lago tranquilo de la selva | 4:5 | "Lake Sandoval", "Amazon canoe Peru" |
| 8 | Galería · cocina | Ceviche o un plato peruano en una mesa, con luz natural | 1:1 | "ceviche", "Peruvian food" |
| 9 | Galería · terrazas | Terrazas circulares de Moray o andenes del Valle Sagrado | 3:2 | "Moray Peru", "Inca terraces" |

**Fotos elegidas en la Fase 2** (todas de Unsplash con licencia gratuita, verificadas una por una; el detalle está en `src/data/images.ts` y los créditos en el footer):
- Hero: Valle Sagrado (Paul Daly), con un recorte 4:5 para móvil.
- Cusco: Machu Picchu (Wouter Groote Veldman).
- Paracas: Huacachina al atardecer (Ed Wingate).
- Amazonía: canoa en el Amazonas (Nareeta Martin). Es ilustrativa: fue tomada cerca de Manaos, Brasil, y el `alt` no afirma un lugar.
- Galería: Salkantay (Anna Goncharova), dunas de Huacachina (Mark Kuiper), río en Iquitos (Daniel Rozas), ceviche en Chorrillos (Pirata Studio Film) y Moray (Viajes con Astro Cartografía).
- Los originales quedan en `assets-src/img/` (no se publican) y `npm run images` genera las versiones optimizadas en `public/img/`.

**Hecho con código:** grano SVG para las fotos y las secciones oscuras, curvas de nivel para "Cómo funciona" y placeholders con la misma proporción si falta alguna foto (`placeholder: true` en `images.ts`).

**Carga:** el hero con `fetchpriority="high"` y todo lo demás con `loading="lazy"`.

---

## 9. No hacer (en este proyecto)

**Del BRIEF:**
- Reserva o pago en línea, buscador de vuelos u hoteles, tienda, blog, newsletter, login.
- Testimonios u opiniones.
- Premios, sellos, certificaciones ni cifras de viajeros.
- Precios sin "de ejemplo" y "desde", "precio garantizado" u ofertas con cuenta regresiva.
- Prometer clima, avistamiento de fauna o entradas a Machu Picchu.
- Video de fondo.
- Parallax exagerado (nada mayor de ±8 %).
- Animaciones que retrasen la carga.

**Estética:**
- Folleto turístico genérico, banners de descuento o etiquetas "OFERTA".
- Zampoñas, grecas o patrones "incas" de relleno.
- Ilustraciones folclóricas.
- Morado, neón, azul eléctrico y rojo bandera saturado.
- El verde de WhatsApp.
- Negro puro (`#000`) o blanco puro (`#fff`).

**De las referencias:**
- Copiar el azul y los gradientes rosados de la inmobiliaria.
- Copiar la serif western o las pastillas inclinadas de la panadería.
- Copiar sus textos.

**Técnica:**
- `background-attachment: fixed`.
- Fotos remotas en producción.
- Hex sueltos en componentes.
- Más de 2 familias tipográficas.
- Emojis.
- Rebotes o giros.
- Revelados que se repiten al volver a subir.
