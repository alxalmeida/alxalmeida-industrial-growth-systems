# Convenciones del proyecto

- Stack: Astro + TypeScript (strict) + CSS plano. Única dependencia extra: `@fontsource-variable/inter` (fuente autoalojada; nada de Google Fonts ni CDNs).
- Idioma de la web: neerlandés flamenco (`nl-BE`), tratamiento formal ("u"). Vocabulario: offerte, huuraanvraag, verhuurder, hoogwerker, opvolging, Demo aanvragen.
- TODO el texto visible vive en `src/content/site.ts`. No escribir copy en los componentes.
- Estilos: usar variables de `src/styles/tokens.css`; estilos de componente con `<style>` de Astro.
- Reglas estrictas de contenido: sin testimonios, estadísticas, direcciones, KBO/btw, e-mails ni teléfonos inventados (usar `[PLACEHOLDER]`). Sin afirmaciones de disponibilidad ni precios.
- Sin auth, pagos, marketplace, integraciones ni secretos.
- Formulario: `src/scripts/demo-form.ts` no debe hacer peticiones de red ni usar storage/cookies.
- Imágenes: ilustraciones SVG propias en `.media-slot`; sin fotos de stock.
- Animaciones sutiles y siempre respetando `prefers-reduced-motion`.
- Accesibilidad: labels visibles, `aria-live` en errores, foco visible, objetivos táctiles >= 44px.
- Antes de commitear: `npm run build` (incluye `astro check`) sin errores.
- No desplegar sin petición explícita.
