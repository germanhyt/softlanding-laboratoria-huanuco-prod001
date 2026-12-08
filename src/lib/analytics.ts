declare global {
  interface Window {
    dataLayer?: Record<string, any>[];
    gtag?: (...args: any[]) => void;
  }
}

export type DataLayerEvent = { event: string } & Record<string, unknown>;

/**
 * Pushes a custom event to the GTM dataLayer as a plain object.
 *
 * Plain objects are only read by GTM (Custom Event triggers). We deliberately do NOT
 * call gtag("event", ...): if GA4 were also loaded directly with gtag.js, every event
 * would be counted twice. GA4 receives these events through a GA4 Event tag in GTM.
 *
 * Safe in SSR (no-op when there is no window).
 */
export function pushDataLayerEvent(eventName: string, params: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;

  const payload: DataLayerEvent = {
    event: eventName,
    ...params,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

/**
 * GA4 truncates event parameters at 100 characters; keep text params within that limit.
 */
function truncate(value: string, max = 100): string {
  const text = value.replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function domainOf(url: string): string {
  try {
    return new URL(url, window.location.origin).hostname;
  } catch {
    return "";
  }
}

/**
 * CTA "Postular" locations reported to analytics.
 * hero = banner principal, nav = barra superior (desktop y menú móvil),
 * seccion = botón dentro de una sección (beca / "¿Cómo participar?"), footer = pie.
 */
export type CtaLocation = "hero" | "nav" | "seccion" | "footer";

const CTA_LOCATION_MAP: Record<string, CtaLocation> = {
  hero: "hero",
  header: "nav",
  nav: "nav",
  mobile_nav: "nav",
  beca_section: "seccion",
  seccion: "seccion",
  footer: "footer",
};

export function normalizeCtaLocation(location: string): CtaLocation | string {
  return CTA_LOCATION_MAP[location] ?? location;
}

/**
 * Parameters the Laboratoria apply form stores on each application.
 * gclid / fbclid stay so paid clicks keep their click id when the form accepts them.
 */
export const UTM_KEYS = [
  "utm_id",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

const APPLY_LINK_MARKERS = ["platform.laboratoria.la", "app.laboratoria.la", "laboratoria.typeform.com"];

function readStoredUtm(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStoredUtm(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private mode or blocked storage: the current URL still applies on this visit.
  }
}

/**
 * Saves campaign parameters from the landing URL so a later Postular click
 * still carries them after the query string is gone.
 */
export function persistUtms(): void {
  if (typeof window === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  UTM_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) writeStoredUtm(key, value);
  });
}

export function isApplyLink(url: string): boolean {
  return APPLY_LINK_MARKERS.some((marker) => url.includes(marker));
}

/**
 * Copies stored campaign parameters onto an outbound apply URL.
 * Current-page parameters are saved first, so the latest visit wins.
 */
export function getOutboundUrlWithUtms(targetUrl: string): string {
  if (typeof window === "undefined" || !targetUrl || targetUrl.startsWith("#")) {
    return targetUrl;
  }

  try {
    persistUtms();
    const url = new URL(targetUrl, window.location.origin);
    const current = new URLSearchParams(window.location.search);
    UTM_KEYS.forEach((key) => {
      const value = current.get(key) || readStoredUtm(key);
      if (value) url.searchParams.set(key, value);
    });
    return url.toString();
  } catch {
    return targetUrl;
  }
}

/**
 * Pre-configured event trackers for the Mujeres Tech Huánuco landing page.
 * Event names are snake_case and are consumed by GTM Custom Event triggers.
 */
export const AnalyticsEvents = {
  /**
   * Primary conversion: click on any "Postular" CTA.
   * link_url includes the campaign UTMs forwarded to the apply form.
   */
  trackCtaClick: (location: string, label: string, destinationUrl: string) => {
    pushDataLayerEvent("cta_postular_click", {
      cta_location: normalizeCtaLocation(location),
      link_text: truncate(label),
      link_url: getOutboundUrlWithUtms(destinationUrl),
    });
  },

  /**
   * Internal navigation (header desktop, mobile menu, footer logo).
   */
  trackNavClick: (
    linkName: string,
    destinationUrl: string,
    navLocation: "header_desktop" | "mobile_nav" | "footer",
  ) => {
    pushDataLayerEvent("nav_click", {
      nav_location: navLocation,
      link_text: truncate(linkName),
      target_section: destinationUrl.startsWith("#") ? destinationUrl.slice(1) : destinationUrl,
    });
  },

  /**
   * Outbound links: Laboratoria ("Conócenos") and press articles.
   */
  trackOutboundClick: (
    linkTitle: string,
    destinationUrl: string,
    location: string,
    linkType: "partner" | "media" = "partner",
  ) => {
    pushDataLayerEvent("outbound_click", {
      link_text: truncate(linkTitle),
      link_url: destinationUrl,
      link_domain: domainOf(destinationUrl),
      outbound_location: location,
      link_type: linkType,
    });
  },

  /**
   * FAQ accordion: only when a question is opened.
   */
  trackFaqOpen: (question: string, index: number) => {
    pushDataLayerEvent("faq_open", {
      question_text: truncate(question),
      question_index: index + 1,
    });
  },

  /**
   * Section enters the viewport (once per section per page load).
   */
  trackSectionView: (sectionId: string, sectionTitle?: string) => {
    pushDataLayerEvent("section_view", {
      section_id: sectionId,
      section_name: truncate(sectionTitle || sectionId),
    });
  },

  /**
   * Scroll depth milestones (25, 50, 75, 90 %), once each per page load.
   */
  trackScrollDepth: (percent: number) => {
    pushDataLayerEvent("scroll_depth", {
      percent_scrolled: percent,
    });
  },

  /**
   * Press carousel: user moved to another slide (swipe, pagination or keyboard).
   */
  trackCarouselSlideChange: (index: number, articleTitle: string, outlet: string) => {
    pushDataLayerEvent("carousel_slide_change", {
      carousel_name: "medios",
      slide_index: index + 1,
      article_title: truncate(articleTitle),
      article_source: truncate(outlet),
    });
  },
};
