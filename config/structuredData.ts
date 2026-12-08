import { faq } from "@content/content";
import { seoConfig } from "./seoConfig";
import { siteConfig } from "./site.config";

function absoluteUrl(path: string): string {
  return new URL(path, `${siteConfig.siteUrl}/`).toString();
}

/**
 * Schema.org JSON-LD (SEO / GEO): organizaciones, programa (Course +
 * CourseInstance), WebPage, BreadcrumbList, FAQPage y HowTo de postulación.
 */
export function buildStructuredData(canonicalUrl: string) {
  const { program } = siteConfig;

  const huanuco = {
    "@type": "AdministrativeArea",
    name: program.region,
    containedInPlace: { "@type": "Country", name: program.country },
  };

  const orgLaboratoria = {
    "@type": "EducationalOrganization",
    "@id": `${siteConfig.siteUrl}/#organization-laboratoria`,
    name: siteConfig.brand,
    url: siteConfig.links.laboratoria,
    logo: absoluteUrl("/assets/logos/laboratoria-negro.svg"),
    sameAs: [siteConfig.links.laboratoria],
    description:
      "Organización de América Latina en empleabilidad y empoderamiento económico de mujeres. Desde 2014 ha acompañado a más de 10,000 mujeres en 11 países.",
  };

  const orgCamara = {
    "@type": "Organization",
    "@id": `${siteConfig.siteUrl}/#organization-camara-huanuco`,
    name: siteConfig.partner,
    logo: absoluteUrl("/assets/logos/camara-comercio-huanuco.webp"),
    address: {
      "@type": "PostalAddress",
      addressLocality: program.city,
      addressRegion: program.region,
      addressCountry: program.countryCode,
    },
    description: `Impulsa Mujeres Tech Huánuco en el marco del proyecto ${siteConfig.framework}.`,
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteConfig.siteUrl}/#website`,
    url: siteConfig.siteUrl,
    name: siteConfig.name,
    inLanguage: siteConfig.lang,
    publisher: { "@id": orgLaboratoria["@id"] },
  };

  const course = {
    "@type": "Course",
    "@id": `${siteConfig.siteUrl}/#course`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: canonicalUrl,
    inLanguage: siteConfig.lang,
    provider: [{ "@id": orgLaboratoria["@id"] }, { "@id": orgCamara["@id"] }],
    isAccessibleForFree: true,
    educationalLevel: "Principiante",
    teaches: [
      "Autoconfianza y sentido de agencia",
      "Claridad profesional",
      "Habilidades digitales",
      "Inteligencia artificial aplicada (ChatGPT, Claude)",
    ],
    audience: {
      "@type": "EducationalAudience",
      audienceType: `Mujeres de ${program.ageRange} que viven en la ${program.region}, Perú`,
      geographicArea: huanuco,
    },
    offers: {
      "@type": "Offer",
      category: "Beca 100%",
      price: 0,
      priceCurrency: "PEN",
      availability: "https://schema.org/InStock",
      url: siteConfig.postularUrl,
      validFrom: program.applicationStart,
      validThrough: program.applicationEnd,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: ["online", "blended"],
      courseWorkload: `PT${program.totalHours}H`,
      timeRequired: `P${program.durationWeeks}W`,
      startDate: program.startDate,
      endDate: program.endDate,
      location: {
        "@type": "Place",
        name: `${program.city}, ${program.country}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: program.city,
          addressRegion: program.region,
          addressCountry: program.countryCode,
        },
      },
      organizer: [{ "@id": orgLaboratoria["@id"] }, { "@id": orgCamara["@id"] }],
    },
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: seoConfig.title,
    description: seoConfig.description,
    inLanguage: siteConfig.lang,
    isPartOf: { "@id": website["@id"] },
    about: { "@id": course["@id"] },
    primaryImageOfPage: absoluteUrl(seoConfig.openGraph.imagePath),
  };

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteConfig.brand, item: siteConfig.links.laboratoria },
      { "@type": "ListItem", position: 2, name: siteConfig.name, item: canonicalUrl },
    ],
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer.replace(/\n+/g, " ") },
    })),
  };

  const howTo = {
    "@type": "HowTo",
    name: `Cómo postular a ${siteConfig.name}`,
    step: [
      { "@type": "HowToStep", position: 1, name: "Completa tu postulación", url: siteConfig.postularUrl },
      { "@type": "HowToStep", position: 2, name: "Revisaremos tu perfil" },
      { "@type": "HowToStep", position: 3, name: "Conoce el resultado" },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [orgLaboratoria, orgCamara, website, course, webpage, breadcrumbs, faqPage, howTo],
  };
}
