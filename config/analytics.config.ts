/**
 * Google tags. Los snippets solo se renderizan si el ID está definido.
 *
 * gtmId  → GTM-XXXXXXX
 * ga4Id  → G-XXXXXXXXXX
 *
 * TODO(analytics): estos IDs vienen de la campaña anterior (L'Oréal × Laboratoria
 * México). Confirmar con Laboratoria si Mujeres Tech Huánuco usa un contenedor /
 * propiedad nuevos y reemplazarlos aquí.
 */
export const analyticsConfig = {
  gtmId: "GTM-MWCH92ZF",
  ga4Id: "G-6S3JSD0PEE",
  googleSiteVerification: "",
} as const;

export type AnalyticsConfig = typeof analyticsConfig;

export const hasGtm = Boolean(analyticsConfig.gtmId);
export const hasGa4 = Boolean(analyticsConfig.ga4Id);
export const hasGoogleSiteVerification = Boolean(
  analyticsConfig.googleSiteVerification,
);
