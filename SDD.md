# SDD — Landing "Mujeres Tech Huánuco" (Laboratoria × Cámara de Comercio e Industrias de Huánuco)

> Refactor de la landing anterior "Activa tu carrera" (L'Oréal × Laboratoria, México). Se reutilizó la base técnica y se reemplazaron copy, estilos, imágenes y SEO.

## Objetivo
Captar postulaciones de mujeres de 18 a 40 años de la región Huánuco (Perú) para el programa 100% becado Mujeres Tech Huánuco (DER 2.0). Conversión principal: clic en "Postular" → `https://platform.laboratoria.la/apply/b2b-huanuco-ene-2027` (con UTMs de la visita).

## Fuente de verdad
- Diseño: Figma `wxEnH7TSQ263B9DSTEYmy8` › página "WEB Laboratoria - Huanuco" › frame `Desktop - 32` (2375:5959, 1440×8736). No hay frame móvil: el responsive es propio (mobile-first con Tailwind).
- Copy: `src/content/content.ts` (FAQ literal entregado por el cliente).
- Configuración: `config/site.config.ts` (URL, idioma es-PE, fechas), `config/seoConfig.ts`, `config/structuredData.ts`, `config/analytics.config.ts`.

## Stack
Astro 5 estático + islas React 19, TypeScript, Tailwind 3.4, Framer Motion, Swiper. pnpm.

## Secciones (orden)
Header · Hero (+ franja de aliados) · Mercado laboral · ¿Te identificas? · Alianza · Experiencia (Etapas 1–3 + acompañamiento) · Crecimiento · Conecta (ecosistema) · Requisitos · Beca (3 pasos) · Experiencia respaldada (stats) · Conoce más sobre Laboratoria (prensa) · FAQ · Footer.

## Diseño
- Tipografía: Work Sans (400/500/600/700). Títulos 42 px semibold, cuerpo 16–18 px.
- Colores: amarillo `#FFE521`, azul `#0E90CC`, turquesa `#0DC7BE`, grafito `#3C3C3C`, gris `#F0F0F0`, separador `#C0C0C0`.
- Contenedor: 1440 px con 40 px de margen (`.wrap`).

## Pendientes conocidos
Ver PLAN.md › "Pendientes".
