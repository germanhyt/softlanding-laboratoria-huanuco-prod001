import { siteConfig } from "./site.config";

const title = "Mujeres Tech Huánuco | Programa 100% becado de Laboratoria y la Cámara de Comercio de Huánuco";
const description = siteConfig.description;
const ogImagePath = "/og/mujeres-tech-huanuco.jpg";
const ogImage = `${siteConfig.siteUrl}${ogImagePath}`;
const shareTitle = "Mujeres Tech Huánuco | Laboratoria + Cámara de Comercio e Industrias de Huánuco";
const shareDescription =
  "Programa virtual 100% becado para mujeres de 18 a 40 años de la región Huánuco: autoconfianza, claridad profesional, habilidades digitales e inteligencia artificial. Sin experiencia previa.";

/** Metadatos SEO / GEO de la landing Mujeres Tech Huánuco. */
export const seoConfig = {
  title,
  description,
  lang: siteConfig.lang,
  canonical: siteConfig.siteUrl,
  robots: {
    index: true,
    follow: true,
  },
  themeColor: "#FFE521",
  author: `${siteConfig.brand} + ${siteConfig.partner}`,
  keywords: [
    "Mujeres Tech Huánuco",
    "Laboratoria Huánuco",
    "Laboratoria Perú",
    "Cámara de Comercio e Industrias de Huánuco",
    "DER 2.0",
    "programa para mujeres Huánuco",
    "beca para mujeres Huánuco",
    "curso de inteligencia artificial para mujeres",
    "inteligencia artificial Huánuco",
    "habilidades digitales para mujeres",
    "mujeres en tecnología Perú",
    "empoderamiento económico de mujeres",
    "desarrollo profesional Huánuco",
    "programa virtual gratuito Perú",
    "ChatGPT para principiantes",
  ],
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    url: siteConfig.siteUrl,
    type: "website" as const,
    locale: siteConfig.locale,
    siteName: `${siteConfig.name} | ${siteConfig.brand}`,
    image: ogImage,
    imagePath: ogImagePath,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: "image/jpeg",
    imageAlt: "Mujeres Tech Huánuco: mujer de Huánuco aprendiendo con su laptop, con los logos de los aliados del programa",
  },
  twitter: {
    card: "summary_large_image" as const,
    title: shareTitle,
    description: shareDescription,
    image: ogImage,
  },
  hreflang: [
    { lang: "es-PE", href: siteConfig.siteUrl },
    { lang: "x-default", href: siteConfig.siteUrl },
  ],
} as const;

export type SeoConfig = typeof seoConfig;
