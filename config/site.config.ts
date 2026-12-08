/**
 * Datos editables del sitio: URLs, idioma y datos del programa.
 * Los IDs de GTM / GA4 viven en `analytics.config.ts`.
 */
export const siteConfig = {
  name: "Mujeres Tech Huánuco",
  campaign: "Mujeres Tech Huánuco",
  brand: "Laboratoria",
  partner: "Cámara de Comercio e Industrias de Huánuco",
  framework: "DER 2.0",
  description:
    "Mujeres Tech Huánuco: programa 100% becado de la Cámara de Comercio e Industrias de Huánuco y Laboratoria para que mujeres de Huánuco fortalezcan su confianza, descubran oportunidades y aprendan a usar inteligencia artificial. No necesitas experiencia previa.",
  /**
   * TODO(dominio): dominio definitivo pendiente. `.example` es un dominio
   * reservado que se usa solo como marcador. Cámbialo aquí (canonical, OG,
   * sitemap y JSON-LD lo toman de esta línea) y en `public/robots.txt` y
   * `public/llms.txt`.
   */
  siteUrl: "https://dominio-pendiente.example",
  lang: "es-PE",
  locale: "es_PE",
  language: "es-PE",
  postularUrl: "https://platform.laboratoria.la/apply/b2b-huanuco-ene-2027",
  conocenosUrl: "https://laboratoria.la",
  links: {
    laboratoria: "https://laboratoria.la",
  },
  program: {
    scholarship: "100% becado",
    modality: "Virtual (sesiones en vivo por Zoom) + ceremonia de cierre presencial en Huánuco",
    totalHours: 40,
    durationWeeks: 6,
    liveSessionHours: 36,
    groupMentoringHours: 4,
    participants: "Entre 50 y 80 mujeres",
    ageRange: "18 a 40 años",
    applicationStart: "2026-12-08",
    applicationEnd: "2027-01-05",
    startDate: "2027-01-19",
    endDate: "2027-02-25",
    city: "Huánuco",
    region: "Región Huánuco",
    country: "Perú",
    countryCode: "PE",
    geoRegion: "PE-HUC",
  },
} as const;

export type SiteConfig = typeof siteConfig;
