import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnalyticsEvents } from "@lib/analytics";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

type Props = {
  items: FaqItem[];
  className?: string;
};

/** Cada salto de línea del texto es un párrafo. */
function renderAnswer(answer: string) {
  return answer
    .split(/\n+/)
    .filter((paragraph) => paragraph.trim() !== "")
    .map((paragraph, index) => (
      <p key={`faq-p-${index}`} className="pt-3 text-[15px] leading-relaxed text-black/80 first:pt-4 sm:text-base">
        {paragraph}
      </p>
    ));
}

/** Acordeón FAQ (Figma: lista de 678 px, gap 20, chevron 24 px, separador #C0C0C0). */
export default function FaqAccordion({ items, className }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string, question: string, index: number) => {
    const isExpanding = openId !== id;
    setOpenId((prev) => (prev === id ? null : id));
    if (isExpanding) AnalyticsEvents.trackFaqOpen(question, index);
  };

  return (
    <div className={`mx-auto flex w-full max-w-[678px] flex-col gap-5 ${className ?? ""}`}>
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="flex flex-col gap-5">
            <div>
              <button
                type="button"
                onClick={() => toggleItem(item.id, item.question, index)}
                aria-expanded={isOpen}
                aria-controls={`answer-${item.id}`}
                className="group flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="text-[15px] font-semibold text-black transition-colors group-hover:text-mth-blue sm:text-base">
                  {item.question}
                </span>
                <img
                  src="/assets/decoradores/chevron-up.svg"
                  alt=""
                  aria-hidden="true"
                  width="24"
                  height="24"
                  className={`h-6 w-6 shrink-0 transition-transform duration-300 ${isOpen ? "" : "rotate-180"}`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`answer-${item.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    {renderAnswer(item.answer)}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="h-px w-full bg-mth-line" aria-hidden="true" />
          </div>
        );
      })}
    </div>
  );
}
