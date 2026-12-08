/**
 * Google tags — Mujeres Tech Huánuco.
 *
 * gtmId  → GTM-MQGG7DSD (contenedor de Google Tag Manager de Huánuco)
 * ga4Id  → G-H6W8G8Z0PQ (propiedad GA4 de Huánuco)
 *
 * Arquitectura: la página instala SOLO Google Tag Manager (snippet en <head> +
 * <noscript> al inicio del <body>). GA4 NO se carga directamente con gtag.js para
 * evitar un doble page_view. La etiqueta de Google (GA4) con el ID ga4Id se
 * configura DENTRO del contenedor GTM, y los eventos personalizados llegan a GA4
 * mediante una etiqueta "GA4 Event" en GTM (ver ANALYTICS.md).
 *
 * ga4Id queda aquí como referencia/documentación; no se inyecta en el HTML.
 */
export const analyticsConfig = {
  gtmId: "GTM-MQGG7DSD",
  ga4Id: "G-H6W8G8Z0PQ",
  googleSiteVerification: "",
} as const;

export type AnalyticsConfig = typeof analyticsConfig;

export const hasGtm = Boolean(analyticsConfig.gtmId);
export const hasGoogleSiteVerification = Boolean(
  analyticsConfig.googleSiteVerification,
);
