# Reglas fijas: landing pages con animaciones GSAP (sin video IA)

Este archivo define CÓMO trabajamos en todos los proyectos de este tipo: landings con transiciones y animaciones de GSAP, **sin secuencias de cuadros ni video generado con IA**. Lo que cambia en cada proyecto está en `BRIEF.md`. Si algo de `BRIEF.md` contradice este archivo, gana `BRIEF.md`, pero avísalo en una línea.

**Archivos del proyecto**
- `BRIEF.md`: las variables del proyecto (lo llena el usuario).
- `referencias/`: imágenes, videos cortos y `urls.md` con webs de referencia.
- `assets-raw/`: logo o fotos propias del usuario, si las hay (no se publican tal cual).
- `DIRECCION.md`: la dirección de arte (la escribes tú en la Fase 1). Después de aprobada, es la **fuente de verdad visual**.
- `AUDITORIA.md`: el resultado de la Fase 3.

---

## Flujo de trabajo (3 fases, una por prompt)

### Fase 1: Dirección de arte. NO escribas código del proyecto ni instales nada.

**1. Analiza las referencias** (todo lo que haya en `referencias/`):
- **Imágenes:** el nombre del archivo dice qué le gusta al usuario (p. ej. `hero-tipografia-grande.png`). Céntrate en eso.
- **Videos (.mp4/.mov):** son referencias de animación. Extrae unos 8 cuadros repartidos en todo el video y míralos en orden. Saca la duración con `ffprobe -v error -show_entries format=duration -of csv=p=0 referencias/x.mp4` y usa `fps = 8 / duración`:
  `ffmpeg -i referencias/x.mp4 -vf "fps=8/DURACION,scale=960:-2" /tmp/ref-x-%02d.png` (reemplaza DURACION por el número).
- **URLs en `referencias/urls.md`:** ábrelas y fíjate en la técnica de cada animación (revelado de texto, máscaras, parallax, secciones fijadas, tarjetas apiladas…).
- **Análisis CORTO: máximo 4 líneas por referencia** (estructura, tipografía, componente o animación destacada, y qué adaptar).
- **Extrae patrones, no estilos.** No copies logos, marcas, textos, imágenes ni la paleta exacta. Los datos del negocio salen del BRIEF, nunca de las referencias.
- Si las referencias se contradicen entre sí o con el BRIEF, manda el BRIEF. Decide una dirección única y justifícala en 2 líneas.
- Si `referencias/` está vacía y no hay URLs, sigue solo con el BRIEF y dilo.

**2. Escribe `DIRECCION.md`** con:
1. **Concepto** en 2 o 3 líneas: la idea visual que une toda la web.
2. **Resumen de referencias:** las 4 líneas por referencia del paso anterior.
3. **2 propuestas de paleta (A y B)** que respeten el **modo** y la **tendencia de color** del BRIEF (ver "Paletas"). Cada una con:
   - colores con nombre semántico y hex (`background`, `surface`, `surface-elevated`, `border`, `text`, `text-muted`, `accent`, `accent-hover`, `success`, `warning`, `error`), con el contraste del texto y del acento verificado (mínimo AA);
   - **un enlace de Coolors para verla**: `https://coolors.co/` + los hex principales sin `#`, separados por guiones.
4. **2 propuestas de tipografía (A y B)** según "Tipografías". Cada una con títulos + texto, escala de tamaños, pesos, interlineado, el motivo de la elección y **el enlace a la ficha de cada fuente**.
5. **Reglas de componentes:** botones (primario, secundario, ghost), tarjetas, eyebrow, divisores, campos de formulario con sus estados (foco, error, deshabilitado, éxito), radios, bordes y sombras.
6. **Mapa de secciones:** para cada sección, objetivo, contenido y **la animación exacta**, elegida del "Catálogo de animaciones" (nombre del patrón, qué elementos y cuándo). Marca cuál es el **momento wow** y cuál la **pieza firma**.
7. **Logo e iconos:** cómo será el logo (ver "Logo") y la lista de iconos que se usarán. Marca cuáles existen en Phosphor y cuáles hay que dibujar como SVG propio.
8. **Lista de imágenes** (ver "Imágenes"): para cada una, la sección, qué debe mostrar, la proporción y la fuente (foto del usuario, Unsplash/Pexels con términos de búsqueda, o código). Si el BRIEF pide imágenes con IA, incluye sus prompts listos para copiar.
9. **No hacer** de este proyecto (lo del BRIEF más lo que salga del análisis).

**3. Crea `muestrario.html`**: un solo archivo HTML, sin instalar nada (fuentes desde Google Fonts o Fontshare por CDN), para decidir con los ojos. Debe mostrar:
   - las 2 paletas como franjas de color con su hex;
   - las 2 tipografías en un mini hero de ejemplo con el nombre del negocio como wordmark, un título, un párrafo y un botón;
   - las 4 combinaciones (paleta A/B × tipografía A/B) una debajo de otra;
   - **una demo de la intro del hero** (el título apareciendo por líneas y el botón), con GSAP desde CDN, para ver el ritmo de la animación.
   Dile al usuario que lo abra con doble clic.

**4. Termina preguntando qué paleta y qué tipografía elige el usuario.** No sigas hasta que responda.

### Fase 2: Construcción
1. Crea el proyecto Next.js según el "Stack" (si ya existe, reutilízalo).
2. **Primero el sistema visual:**
   - Tokens de la paleta elegida en `src/app/globals.css` (variables CSS mapeadas al tema de Tailwind).
   - Fuentes según "Stack".
   - Componentes base en `src/components/ui/`: Button, Eyebrow, SectionHeading, Divider, Card, Field, Icon.
   - **Utilidades de animación** en `src/components/motion/` (ver "Catálogo de animaciones"): `Reveal`, `SplitTitle`, `MaskImage`, `Parallax`, `Counter`, `Marquee`, y las que use el proyecto.
   - Iconos propios en `src/components/icons/`.
   - **Página `/preview`** con paleta, tipografías, botones en todos sus estados, un formulario en sus estados, una tarjeta de ejemplo, todos los iconos, el logo y **una muestra de cada animación que se usará**. Lleva `noindex`.
   - Si el BRIEF dice `Revisar preview antes de seguir: sí`, detente aquí y da la URL. Si no, continúa.
3. Consigue y optimiza las imágenes según "Imágenes".
4. Construye las secciones según `DIRECCION.md`.
5. Al terminar: corre `npm run lint` y `npm run build` (los dos deben pasar), deja el sitio corriendo en local, da las URLs de `/` y `/preview` y lista lo que supusiste o lo que falta.

### Fase 3: Pulido y auditoría
1. Sirve el build de producción: `npm run build && npx serve out`.
2. Con **Chrome DevTools MCP** (si está disponible; si no, Playwright o `npx lighthouse`):
   - Capturas emulando 375×812 (móvil), 768×1024 (tablet) y 1440×900 (escritorio), en la parte de arriba, al medio y al final de la página. Revisa también el estado final de cada animación.
   - **Rendimiento:** usa la grabación de performance (`performance_start_trace` / `performance_stop_trace`) en móvil y escritorio para LCP, CLS y TBT. El `lighthouse_audit` de este MCP NO incluye el rendimiento: úsalo solo para accesibilidad, SEO y buenas prácticas.
   - Si necesitas la nota de 0 a 100: `npx lighthouse http://localhost:3000 --preset=desktop` y la versión móvil por defecto.
3. Corrige desbordes, textos cortados, solapes, animaciones que se traban o que dejan elementos invisibles, y problemas de rendimiento. Repite hasta cumplir las metas o explica qué lo impide.
4. Escribe `AUDITORIA.md`: notas antes y después, pesos finales (JS de la primera carga, imágenes) y cambios hechos.

---

## Stack
- **Next.js (App Router) + TypeScript**, exportado como **sitio estático**: `output: 'export'` en `next.config`. El build genera `out/`.
- **Tailwind CSS** con los tokens de `globals.css`. **Prohibido usar hex sueltos en componentes**: solo tokens.
- **GSAP + ScrollTrigger + SplitText** (con `@gsap/react` y `useGSAP`; todo GSAP es gratuito, incluidos sus plugins). **Lenis** para el scroll suave en escritorio, sincronizado con ScrollTrigger. Todo por npm, nada por CDN (salvo en `muestrario.html`).
- **CSS primero:** hovers, transiciones de botones, subrayados y marquees se hacen con CSS. GSAP solo para lo que depende del scroll o de una coreografía.
- **Server Components por defecto.** `"use client"` solo en los componentes que animan o tienen interacción.
- Fuentes con `next/font/google`, o con `next/font/local` si son de Fontshare (descarga los .woff2 a `src/fonts/`). Máximo 2 familias, `display: swap`.
- **Imágenes:** en exportación estática no hay optimizador de Next. Optimízalas con un script de `sharp` (`scripts/optimize-images.mjs`) que genere AVIF + WebP en 640/1024/1600/2400 px. Úsalas con un componente `<Picture>` propio con `srcset`, `sizes`, `width` y `height`. `next.config`: `images: { unoptimized: true }`.
- **Todas las imágenes se registran en `src/data/images.ts`** (ruta, alt descriptivo, ancho, alto, fuente y autor).
- Si el proyecto necesita backend, login o panel admin, quita `output: 'export'` y avisa.

## Catálogo de animaciones

**Nivel de animación (del BRIEF):**
- **Sutil:** intro del hero + revelados suaves. Ninguna sección fijada.
- **Medio (por defecto):** lo anterior + UNA pieza firma (una de las marcadas con ★).
- **Intenso:** hasta dos piezas firma, separadas por secciones tranquilas.

**Reglas comunes**
- **Una sola curva:** `power3.out` (o `cubic-bezier(.22,1,.36,1)` en CSS). Duraciones de 0.6 a 1 s; stagger de 0.06 a 0.12 s; desplazamientos de 24 a 40 px. Nada de rebotes ni giros.
- Los revelados al hacer scroll se ejecutan **una sola vez** (`once: true`). Solo lo que usa `scrub` va y vuelve con el scroll.
- **Como máximo un efecto llamativo por sección.**
- **El elemento LCP** (imagen principal del hero o el H1) **nunca empieza con `opacity: 0`**: anímalo solo con `clip-path` o `transform`, y que empiece al instante. Si no, el LCP se retrasa.
- Sin JS o con `prefers-reduced-motion`, todo el contenido se ve en su estado final, sin transformaciones.
- Mata los ScrollTriggers al desmontar (`useGSAP` lo hace) y llama a `ScrollTrigger.refresh()` cuando cargan las fuentes y las imágenes.

**Patrones**
1. **Intro del hero (momento wow, siempre):** título por líneas con SplitText (cada línea sube desde una máscara, `yPercent: 100 → 0`), luego el subtítulo y los botones con fade-up, y la imagen con revelado de `clip-path` (de `inset(100% 0 0 0)` a `inset(0)`) más un leve `scale: 1.08 → 1`. Duración total por debajo de 1.6 s.
2. **Revelado al scroll:** fade-up de bloques y tarjetas, con stagger en grillas.
3. **Título de sección por líneas o palabras:** el mismo efecto del hero, más corto.
4. **Imagen con máscara:** revelado con `clip-path` al entrar en pantalla.
5. **Parallax suave:** imágenes con `yPercent` de ±6 a 10 con `scrub`, dentro de un contenedor con `overflow: hidden`. Solo en escritorio.
6. ★ **Galería o servicios en horizontal fijada:** la sección se fija y las tarjetas avanzan de lado con el scroll. En móvil se convierte en carrusel nativo con `scroll-snap`.
7. ★ **Tarjetas apiladas:** cada tarjeta queda fija (`sticky`) y la siguiente se apila encima, con un leve `scale` en las de atrás.
8. ★ **Texto que se ilumina al bajar:** un párrafo grande cuyas palabras pasan de `text-muted` a `text` con `scrub`.
9. ★ **Cambio de color de fondo entre secciones:** el fondo de la página cambia de un token a otro al entrar en una sección clave, con `scrub`.
10. **Contadores:** números que suben al entrar en pantalla (solo con cifras reales del BRIEF o claramente de ejemplo).
11. **Marquee infinito** (CSS): de logos de texto, servicios o palabras clave. Se pausa con hover y con `reduced-motion`.
12. **Microinteracciones (CSS):** botones con relleno que entra desde un lado, links con subrayado animado, tarjetas que se elevan con hover, y un efecto magnético solo en el CTA principal y solo con mouse (`pointer: fine`).
13. **Header inteligente:** se oculta al bajar y aparece al subir, con fondo sólido después del hero. Barra de progreso de lectura opcional.
14. **Acordeón (FAQ):** apertura con altura animada (`grid-template-rows: 0fr → 1fr` en CSS).

## Dirección de arte
- **Un solo "momento wow"** (la intro del hero) y, según el nivel, una pieza firma. El resto es sobrio y elegante.
- Máximo 2 familias tipográficas, escala de 4 o 5 tamaños, títulos con `text-wrap: balance`.
- Paleta corta: un dominante, un apoyo y un acento usado con disciplina.
- Mucho aire. Ancho máximo de contenido de 1240 px. Bordes finos y sombras suaves, solo para elevar.
- Texto real y creíble en el idioma del BRIEF. **Nunca lorem ipsum.**
- No inventes testimonios con nombres, premios, certificaciones ni cifras de clientes. Respeta los cuidados del sector que indique el BRIEF. Si el negocio es ficticio, ponlo en una línea del footer.

## Paletas
- **Modo (del BRIEF):** "claro", "oscuro" o "uno de cada". Si el BRIEF no dice nada, la **A es clara y la B oscura**. No ofrezcas dos paletas oscuras salvo que el BRIEF lo pida.
- **Tendencia de color (del BRIEF):** si dice "tirando a verde oliva", "terracota", "azul petróleo" o da un hex, ese color manda: es el dominante o el acento en las DOS propuestas, en distintas versiones. Respeta los colores a evitar.
- Las dos propuestas deben verse **claramente distintas**, no dos tonos de lo mismo.
- Los colores salen del mundo del negocio (materiales, lugar, producto), no del típico "tech": nada de azul eléctrico, morado o neón por defecto.
- Fondo claro = blanco roto o un color suave, no `#ffffff` plano. Fondo oscuro = un oscuro con matiz, no `#000000`.

## Tipografías
- Si el BRIEF da fuentes, úsalas y solo propón la combinación y la escala.
- Si da un estilo ("serif editorial", "sans humanista", "con carácter retro"…), las 2 propuestas siguen ese estilo con fuentes distintas.
- **Fuentes permitidas:** Google Fonts (`https://fonts.google.com/specimen/Nombre+De+Fuente`) y Fontshare (`https://www.fontshare.com/fonts/nombre-de-fuente`), las dos gratuitas para uso comercial. Comprueba que cada enlace funcione.
- **Evita las fuentes que delatan "hecho con IA"**, salvo que el BRIEF las pida: Inter, Poppins, Montserrat, Roboto, Open Sans, Lato, Playfair Display, Space Grotesk, Bricolage Grotesque, Syne, Outfit, Plus Jakarta Sans, DM Sans, Cormorant Garamond.
- Nada de fuentes decorativas, caligráficas o "temáticas" para títulos. Preferimos fuentes sobrias, con buen dibujo y varios pesos.
- Prueba la legibilidad del texto en 16 px y de los títulos en móvil.

## Logo
- Si el usuario da un logo (en `assets-raw/`, indicado en el BRIEF), úsalo tal cual: no lo redibujes ni lo "mejores".
- **Si no hay logo: el logo es SOLO TEXTO** (wordmark tipográfico): el nombre del negocio con la fuente de títulos o la de texto, jugando solo con el peso, el tamaño, el espaciado y mayúsculas o minúsculas. Puede llevar un subtítulo pequeño.
- **Prohibido inventar** monogramas, símbolos, iconos junto al nombre, mascotas o ilustraciones como logo.
- Es texto HTML real en `src/components/Logo.tsx`, con variantes para el header y el footer, no una imagen.

## Iconos
- **Prohibido usar emojis** en la interfaz, los textos, los botones o los títulos. Prohibido usar iconos genéricos "por defecto".
- **Librería principal: `@phosphor-icons/react`** con `weight="light"`, con el mismo tamaño y grosor en toda la web. En Server Components usa `@phosphor-icons/react/dist/ssr`.
- Primero verifica si el icono existe en Phosphor. Si no existe, dibújalo como SVG de línea fina en `src/components/icons/`, con el mismo grosor de trazo que Phosphor light.

## Imágenes
Por orden de preferencia:
1. **Fotos del usuario** (en `assets-raw/`, indicadas en el BRIEF): se usan tal cual, solo optimizadas y recortadas.
2. **Unsplash / Pexels** (las buscas y descargas tú en la Fase 2):
   - Descárgalas a `public/img/` (nada de enlaces remotos en producción) y optimízalas con el script de sharp.
   - Verifica cada una: que responda, sin logos ni marcas visibles, sin texto, y que cuadre con la paleta y la luz de la dirección de arte.
   - **Coherencia:** aplica a todas el mismo tratamiento de color con sharp (temperatura, contraste y un leve tinte hacia la paleta), para que parezcan de una misma sesión de fotos.
   - Registra en `images.ts` la fuente y el autor.
3. **Código (SVG/CSS):** patrones, texturas, fondos con grano, formas, separadores, ilustraciones de línea y mockups simples.
4. **IA (solo si el BRIEF dice `Imágenes con IA: sí`):** imágenes fijas, con sus prompts en DIRECCION.md (en inglés, con una línea en español de qué debe salir y con qué nombre guardarla).
- Todo lo que esté fuera de la primera pantalla va con `loading="lazy"`. La imagen del hero, con `fetchpriority="high"`.
- Si falta una imagen, **no te detengas**: usa un placeholder con la misma proporción, márcalo en `images.ts` con `placeholder: true` y avísalo al final.

## Responsive
- Diseña desde móvil. Puntos de quiebre: 360, 768, 1024 y 1440.
- En móvil las animaciones se adaptan: secciones horizontales fijadas → carrusel con `scroll-snap`; sin parallax; sin efecto magnético; Lenis desactivado en pantallas táctiles.
- Elementos táctiles de 44 px como mínimo. Nada desborda a lo ancho con 360 px. Header fijo con `scroll-margin-top` en las anclas.

## Metas de rendimiento
- **PageSpeed en escritorio: 98+. En móvil: 90+ como mínimo, 95+ como objetivo.** (Sin video ni secuencias, estas metas son alcanzables.)
- LCP por debajo de 2 s en móvil, CLS = 0, TBT por debajo de 150 ms.
- JS de la primera carga lo más bajo posible (referencia: por debajo de 150 KB gzip, incluido el runtime de Next). GSAP, SplitText y Lenis solo en los componentes que los usan.
- Nada bloquea el render salvo el CSS.

## Accesibilidad
- Contraste AA, foco visible con el color de acento, HTML semántico, `alt` en todas las imágenes con contenido.
- SplitText mantiene el texto accesible (`aria-label` en el título original o `aria: "auto"`).
- Los formularios tienen label visible, mensajes de error junto al campo y un mensaje de éxito anunciado (`aria-live`).
- Los badges y estados no dependen solo del color.

## Estructura del proyecto
```
CLAUDE.md  BRIEF.md  DIRECCION.md  AUDITORIA.md  muestrario.html
referencias/            # imágenes, videos y urls.md (no se publican)
assets-raw/             # logo y fotos del usuario (no se publica)
public/img/             # imágenes optimizadas
scripts/optimize-images.mjs
src/app/                # layout.tsx, page.tsx, preview/page.tsx, globals.css
src/components/ui/  src/components/motion/  src/components/icons/  src/sections/
src/data/images.ts
```

## Prohibido
- Emojis, lorem ipsum, degradados morados genéricos, sombras pesadas.
- Logos, monogramas o símbolos inventados. Las fuentes de la lista "Evita" de Tipografías.
- Ofrecer dos paletas oscuras (o dos claras) cuando el BRIEF no lo pidió.
- Hex sueltos en componentes. Más de 2 familias tipográficas.
- Más de un efecto llamativo por sección. Animar todo por animar. Rebotes, giros y animaciones que se repiten cada vez que subes y bajas.
- Contenido que queda invisible si falla el JS. El elemento LCP empezando con `opacity: 0`.
- Copiar imágenes, textos, marcas o la paleta exacta de las referencias.
