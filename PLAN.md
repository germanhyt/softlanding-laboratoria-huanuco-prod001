# PLAN — Mujeres Tech Huánuco

## Hecho (refactor desde L'Oréal México)
- Copy completo según Figma 2375:5959 y FAQ del cliente (`src/content/content.ts`).
- Secciones rehechas con el layout del Figma; se reutilizan Header, Footer, MobileNav, PostularCta, FaqAccordion, MediosSwiper, MotionReveal/MotionScope y la lógica de UTMs.
- Nueva sección `Alianza.astro`. Eliminadas: `Experience`, `ExperienciasExclusivas`, `ClosedCallNotice`, `SemanaAccordion`, `SectionSwiper`, `ResultadosStats`.
- Convocatoria abierta: se quitó el aviso de "convocatoria cerrada"; todos los CTA abren el formulario.
- Assets reorganizados en `public/assets/{hero,logos,secciones,decoradores,iconos,og}`; imágenes de `src/news_resources` movidas allí.
- SEO: title/description/keywords/OG/Twitter, es-PE, geo PE-HUC, JSON-LD (Organization ×2, Course + CourseInstance, WebPage, Breadcrumb, FAQPage, HowTo), `llms.txt`, `robots.txt`, sitemap.

## Retroalimentación de Amanda (Laboratoria) — 08/12/2026
- Marca siempre "Mujeres Tech Huánuco".
- Duración: 6 semanas en todo el sitio (se quitaron los "4 semanas" del FAQ y del Paso 2 de la beca).
- Hero: título en negrita solo "¡Tu talento tiene mucho por descubrir!"; párrafo sin negrita.
- FAQ 5 (duración) y 7 (horarios) actualizados: del 19 de enero al 25 de febrero de 2027, 3 sesiones semanales martes a jueves de 6:00 p. m. a 8:00 p. m., 2 h por sesión, 6 h semanales.

## Pendientes
1. Dominio definitivo → `config/site.config.ts` (`siteUrl`), `public/robots.txt`, `public/llms.txt`.
2. ~~IDs GTM / GA4 heredados de la campaña anterior~~ → Reemplazados por los de Huánuco: GTM-MQGG7DSD y G-H6W8G8Z0PQ en `config/analytics.config.ts`. Ver `ANALYTICS.md`.
3. Sección de prensa: el Figma trae una tarjeta de ejemplo (Forbes México / "Beauty Intech"); se usan notas reales sobre Laboratoria. Confirmar cuáles mostrar.
4. Horarios: se usaron los del Figma (martes a jueves 6–8 p. m.) porque el texto del cliente sobre horarios llegó cortado. Confirmar.
