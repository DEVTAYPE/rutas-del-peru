# Los 3 prompts del flujo (landing con GSAP)

**Antes de empezar (en cada proyecto):**
1. Copia la carpeta `plantilla-landing-gsap` y cámbiale el nombre por el del proyecto.
2. Llena `BRIEF.md` (sobre todo el logo, los colores, las tipografías y el nivel de animación).
3. Pon tus referencias en `referencias/` y, si tienes, tu logo o tus fotos en `assets-raw/`.
4. Abre la carpeta con Claude Code (`claude` en la terminal, dentro de la carpeta). `CLAUDE.md` se lee solo.

Aquí no hay paso manual de assets: las imágenes las consigue Claude.

---

## Prompt 1: Dirección de arte
```
Fase 1. Lee BRIEF.md y analiza todo lo que hay en referencias/. Crea DIRECCION.md y muestrario.html siguiendo CLAUDE.md. No escribas código del proyecto todavía.
```
Abre `muestrario.html` (doble clic) y mira las paletas, las tipografías y la demo de la intro. Puedes revisar cada fuente en sus enlaces y cada paleta en Coolors.

Después respondes con tu elección, por ejemplo: `Paleta A, tipografía B.`
Si quieres ajustar algo:
- `Paleta A pero el acento un poco más verde.`
- `Ninguna paleta me convence: dame 2 más tirando a azul petróleo.`
- `Cambia la fuente de títulos de la opción B por una menos redondeada.`

---

## Prompt 2: Construcción
```
Fase 2. Construye la web según DIRECCION.md con la paleta y tipografía elegidas, empezando por /preview.
```

---

## Prompt 3: Pulido y auditoría
```
Fase 3. Revisa en móvil, tablet y escritorio, mide el rendimiento y corrige hasta cumplir las metas de CLAUDE.md. Resume en AUDITORIA.md.
```

---

## Cierre (para el video)
1. Sube a Vercel: `npx vercel` en la carpeta del proyecto (o conecta el repo de GitHub en vercel.com).
2. Pega el link en https://pagespeed.web.dev y graba el resultado en móvil y escritorio.
3. Muestra la web en las tres medidas (en las herramientas de desarrollo de Chrome, modo dispositivo).
4. Muestra `/preview` como "el sistema de diseño detrás de la web".

## Ajustes rápidos
- `Las animaciones van muy lentas; hazlas un 20 % más rápidas.`
- `Quita el parallax, se siente mareador.`
- `Cambia la pieza firma de Servicios por una galería horizontal fijada.`
- `Reemplaza la foto del hero por otra más luminosa.`
- `Cambia las fotos de Unsplash por las mías de assets-raw/.`

## Para grabar rápido
- Graba cada prompt mientras Claude trabaja y luego acelera a 8–16x en la edición.
- Las tomas más fuertes: las referencias, `muestrario.html`, `/preview`, la intro del hero, la pieza firma y la nota de PageSpeed.
