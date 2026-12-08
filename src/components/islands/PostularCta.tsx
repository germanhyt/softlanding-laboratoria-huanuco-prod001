import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@config/site.config";
import { AnalyticsEvents } from "@lib/analytics";
import { springSoft } from "@lib/motion";

type Props = {
  href?: string;
  label?: string;
  location?: string;
  className?: string;
};

/**
 * CTA "Postular": abre el formulario de Laboratoria en una pestaña nueva.
 * Los UTM de la visita se agregan al hacer clic (ver Layout.astro → getOutboundUrlWithUtms).
 */
export default function PostularCta({
  href = siteConfig.postularUrl,
  label = "Postular",
  location = "generic",
  className,
}: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className ?? "btn-postular"} cursor-pointer select-none`}
      onClick={() => AnalyticsEvents.trackCtaClick(location, label, href)}
      whileHover={reduceMotion ? undefined : { scale: 1.02, y: -1 }}
      whileTap={reduceMotion ? undefined : { scale: 0.99 }}
      transition={springSoft}
      data-cta-location={location}
    >
      {label}
    </motion.a>
  );
}
