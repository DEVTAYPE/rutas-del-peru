# Instalación (una sola vez por computadora)

Si ya instalaste todo para la plantilla de webs animadas, no tienes que hacer nada: es lo mismo.

## 1. Programas base
- **Node.js 22 LTS** (o 20.19 o superior): https://nodejs.org
- **Google Chrome** estable (lo usa Chrome DevTools MCP).
- **ffmpeg** (opcional aquí: solo si pones videos en `referencias/`):
  - Mac: `brew install ffmpeg`
  - Windows: `winget install Gyan.FFmpeg`
- **Claude Code**: https://code.claude.com

## 2. Herramientas dentro de Claude Code

### Frontend Design (oficial de Anthropic): mejor criterio visual
```
/plugin install frontend-design@claude-plugins-official
/reload-plugins
```

### Chrome DevTools MCP (oficial de Google): capturas, emulación de dispositivos y rendimiento
```
/plugin marketplace add ChromeDevTools/chrome-devtools-mcp
/plugin install chrome-devtools-mcp@chrome-devtools-plugins
```
Luego reinicia Claude Code. O solo el MCP, desde la terminal:
```
claude mcp add chrome-devtools --scope user npx chrome-devtools-mcp@latest
```

### Context7 (opcional): documentación actualizada de Next.js, GSAP, Tailwind…
Sigue las instrucciones de instalación para Claude Code en https://github.com/upstash/context7

### Comprobar
- `/plugin`: deben aparecer frontend-design y chrome-devtools-mcp.
- `/mcp`: debe aparecer chrome-devtools conectado.

## 3. Para publicar
- Cuenta gratis en https://vercel.com
- `npx vercel` (sin instalar nada) o `npm i -g vercel`.
