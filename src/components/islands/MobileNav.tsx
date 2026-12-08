import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { AnalyticsEvents } from "@lib/analytics";

export type MobileNavLink = {
  label: string;
  href: string;
};

type Props = {
  links: MobileNavLink[];
  conocenosUrl: string;
  postularUrl: string;
};

function padIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export default function MobileNav({ links, conocenosUrl, postularUrl }: Props) {
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    if (open) {
      headerEl.classList.add("is-nav-open", "is-solid");
    } else {
      headerEl.classList.remove("is-nav-open", "is-solid");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  const panel = (
    <nav
      id={panelId}
      aria-label="Menú móvil"
      className={`mobile-nav-panel fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col bg-white ${
        open ? "is-open" : ""
      }`}
      {...(!open ? { inert: true as const } : {})}
    >
      <div className="flex min-h-0 flex-1 flex-col px-6 pt-8 sm:px-10 sm:pt-10">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-brand-dark/40">
          Mujeres Tech Huánuco · Laboratoria
        </p>

        <ul className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto">
          {links.map((link, index) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group flex items-baseline gap-4 py-3.5 text-brand-dark transition-colors duration-200"
                onClick={() => {
                  AnalyticsEvents.trackNavClick(link.label, link.href, "mobile_nav");
                  close();
                }}
              >
                <span className="w-7 shrink-0 text-[0.68rem] font-medium tracking-[0.18em] text-brand-dark/45">
                  {padIndex(index)}
                </span>
                <span className="text-[1.2rem] font-medium leading-snug tracking-tight decoration-brand-dark decoration-1 underline-offset-8 group-hover:underline sm:text-[1.35rem]">
                  {link.label}
                </span>
              </a>
            </li>
          ))}
          <li>
            <a
              href={conocenosUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline gap-4 py-3.5 text-brand-dark transition-colors duration-200"
              onClick={() => {
                AnalyticsEvents.trackOutboundClick("Conócenos", conocenosUrl, "mobile_nav");
                close();
              }}
            >
              <span className="w-7 shrink-0 text-[0.68rem] font-medium tracking-[0.18em] text-brand-dark/45">
                {padIndex(links.length)}
              </span>
              <span className="text-[1.2rem] font-medium leading-snug tracking-tight decoration-brand-dark decoration-1 underline-offset-8 group-hover:underline sm:text-[1.35rem]">
                Conócenos
              </span>
            </a>
          </li>
        </ul>

        <div className="pb-8 pt-4">
          <a
            href={postularUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-postular w-full"
            onClick={() => {
              AnalyticsEvents.trackCtaClick("mobile_nav", "Postular", postularUrl);
              close();
            }}
          >
            Postular
          </a>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className={`relative z-[60] inline-flex h-10 w-10 items-center justify-center rounded-md transition ${
          open ? "text-brand-dark" : "text-brand-neutral-white"
        }`}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">Menú</span>
        {open ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="h-6 w-6"
            aria-hidden="true"
          >
            <path strokeLinecap="round" d="M4 8h16M4 16h16" />
          </svg>
        )}
      </button>

      {mounted ? createPortal(panel, document.body) : null}
    </div>
  );
}
