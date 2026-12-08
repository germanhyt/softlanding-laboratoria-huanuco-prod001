declare global {
  interface Window {
    dataLayer?: Record<string, any>[];
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Universal Analytics event helper for GA4 & GTM dataLayer.
 * Safe to execute in SSR (browser check built-in).
 */
export function trackEvent(eventName: string, params: Record<string, any> = {}) {
  if (typeof window === "undefined") return;

  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...params,
  };

  // Push to GTM dataLayer
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  // Send to GA4 directly if gtag script is loaded
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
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
 * Pre-configured type-safe event trackers for the Mujeres Tech Huánuco landing page.
 */
export const AnalyticsEvents = {
  /**
   * Primary Conversion: User clicks any "Postular" / "Quiero postular" CTA button.
   */
  trackCtaClick: (location: string, label: string, destinationUrl: string) => {
    trackEvent("cta_click", {
      event_category: "Conversion",
      cta_location: location,
      cta_label: label,
      destination_url: destinationUrl,
    });
    trackEvent("select_content", {
      content_type: "cta_button",
      item_id: `cta_${location}`,
      location,
    });
  },

  /**
   * Internal Header & Mobile Navigation link clicks.
   */
  trackNavClick: (
    linkName: string,
    destinationUrl: string,
    navLocation: "header_desktop" | "mobile_nav" | "footer",
  ) => {
    trackEvent("navigation_click", {
      event_category: "Navigation",
      link_name: linkName,
      destination_url: destinationUrl,
      nav_location: navLocation,
    });
  },

  /**
   * Outbound link clicks (Laboratoria main site, press articles, etc.).
   */
  trackOutboundClick: (
    linkTitle: string,
    destinationUrl: string,
    location: string,
  ) => {
    trackEvent("outbound_link_click", {
      event_category: "Outbound",
      link_title: linkTitle,
      destination_url: destinationUrl,
      location,
    });
  },

  /**
   * FAQ Accordion interaction (Expanding or collapsing a question).
   */
  trackFaqToggle: (question: string, isExpanding: boolean, index: number) => {
    trackEvent("faq_toggle", {
      event_category: "Engagement",
      question_title: question,
      action: isExpanding ? "expand" : "collapse",
      question_index: index + 1,
    });
  },

  /**
   * Etapas del Programa Accordion interaction.
   */
  trackStageToggle: (stageTitle: string, isExpanding: boolean, index: number) => {
    trackEvent("program_stage_toggle", {
      event_category: "Engagement",
      stage_title: stageTitle,
      action: isExpanding ? "expand" : "collapse",
      stage_index: index + 1,
    });
  },

  /**
   * Press / Media article link clicks.
   */
  trackMediaClick: (title: string, source: string, url: string) => {
    trackEvent("media_card_click", {
      event_category: "Media",
      article_title: title,
      article_source: source,
      article_url: url,
    });
  },

  /**
   * Section scroll / impression view.
   */
  trackSectionView: (sectionId: string, sectionTitle?: string) => {
    trackEvent("section_view", {
      event_category: "Scroll",
      section_id: sectionId,
      section_title: sectionTitle || sectionId,
    });
  },
};
