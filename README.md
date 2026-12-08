# Industrial Growth Systems — Web V1

Landing page (en neerlandés flamenco) para **Rental Lead & Quote Assistant**: una herramienta para alquiladoras de plataformas elevadoras (*hoogwerkers*) y maquinaria en Bélgica.

> Es una **demo**: el formulario NO envía ni guarda nada. Los datos de empresa están como `[PLACEHOLDER]`.

## Cómo verlo en tu ordenador (pasos simples)

1. Instala **Node.js** (versión 20 o superior): https://nodejs.org
2. Abre una terminal dentro de esta carpeta.
3. Instala las dependencias (solo la primera vez):
   ```
   npm install
   ```
4. Arranca la web en modo desarrollo:
   ```
   npm run dev
   ```
   Abre http://localhost:4321 en el navegador.
5. Para comprobar que todo compila (y generar la versión final en `dist/`):
   ```
   npm run build
   ```
   Para verla: `npm run preview`.

## Cómo cambiar los textos

**Todos los textos** están en un solo archivo: `src/content/site.ts`. Edítalo, guarda, y la web se actualiza.
Busca `[PLACEHOLDER]` para encontrar lo que falta (dirección, KBO, IVA/btw, e-mail, teléfono, política de privacidad).

## Cómo cambiar las imágenes

Las ilustraciones son SVG originales (`src/components/Illustration.astro`) dentro de un "hueco de imagen" (`.media-slot`). Para poner una foto real: guarda la foto en `public/images/` y sustituye el `<Illustration ... />` por `<img src="/images/foto.jpg" alt="Descripción">`.

## Estructura

```
src/content/site.ts      todos los textos
src/layouts/             BaseLayout (SEO, Open Graph, idioma nl-BE)
src/components/          Header, Hero, Problem, Solution, HowItWorks, Features, DemoForm, Footer, Icon, Illustration
src/scripts/demo-form.ts validación del formulario (sin red, sin almacenamiento)
src/styles/              tokens.css (colores, espacios) + global.css
src/pages/               index, privacy (provisional), 404
public/                  favicon.svg, robots.txt
```

## Pendiente antes de publicar

- Sustituir todos los `[PLACEHOLDER]` (datos legales y de contacto).
- Texto de privacidad revisado por un jurista.
- Decidir adónde irán los datos del formulario (hoy no van a ningún sitio).
- Dominio, `site:` en `astro.config.mjs` (para canonical/OG), imagen OG y fotos reales.
- No hay despliegue configurado (a propósito).
