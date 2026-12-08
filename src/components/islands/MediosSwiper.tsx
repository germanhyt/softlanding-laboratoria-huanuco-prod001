import { useEffect, useRef, useState } from "react";
import { Autoplay, Keyboard, Mousewheel, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperClass } from "swiper";
import { AnalyticsEvents } from "@lib/analytics";
import "swiper/css";
import "swiper/css/pagination";

export type Article = {
  id: string;
  outlet: string;
  label: string;
  title: string;
  excerpt: string;
  url: string;
  image: {
    src: string;
    alt: string;
  };
};

type Props = {
  articles: Article[];
  ctaLabel: string;
  className?: string;
};

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

export default function MediosSwiper({
  articles,
  ctaLabel,
  className,
}: Props) {
  const reducedMotion = usePrefersReducedMotion();

  // carousel_slide_change solo cuando el usuario cambió de slide (swipe, paginación o
  // teclado). El autoplay no cuenta.
  const userInteracted = useRef(false);
  const markUserInteraction = () => {
    userInteracted.current = true;
  };

  const handleSlideChange = (swiper: SwiperClass) => {
    if (!userInteracted.current) return;
    userInteracted.current = false;
    const article = articles[swiper.activeIndex];
    if (!article) return;
    AnalyticsEvents.trackCarouselSlideChange(swiper.activeIndex, article.title, article.outlet);
  };

  return (
    <div
      className={`medios-swiper-container relative ${className ?? ""}`}
      onKeyDown={markUserInteraction}
      onPointerDownCapture={(event) => {
        if ((event.target as HTMLElement).closest(".swiper-pagination")) markUserInteraction();
      }}
    >
      <Swiper
        modules={[Pagination, Autoplay, Mousewheel, Keyboard]}
        slidesPerView={1}
        spaceBetween={24}
        speed={reducedMotion ? 0 : 500}
        grabCursor={true}
        touchEventsTarget="container"
        mousewheel={{
          forceToAxis: true,
          releaseOnEdges: true,
        }}
        keyboard={{
          enabled: true,
          onlyInViewport: true,
        }}
        autoplay={
          reducedMotion
            ? false
            : {
                delay: 6500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
        }
        initialSlide={0}
        pagination={{ clickable: true }}
        onSliderFirstMove={markUserInteraction}
        onSlideChange={handleSlideChange}
        className="!px-1 !py-2"
      >
        {articles.map((article) => (
          <SwiperSlide key={article.id} className="!h-auto select-none">
            <article className="medios-card grid h-full overflow-hidden rounded-[20px] bg-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] lg:h-[378px] lg:grid-cols-[minmax(0,1fr)_670px]">
              <div className="order-2 flex flex-col px-6 pb-8 pt-7 lg:order-1 lg:px-[41px] lg:pb-0 lg:pt-[51px]">
                <div className="flex max-w-[630px] items-center justify-between gap-4">
                  <p className="text-[14px] font-semibold uppercase text-text-muted sm:text-[16px]">{article.outlet}</p>
                  <p className="shrink-0 text-[14px] text-black sm:text-[16px]">{article.label}</p>
                </div>
                <h3 className="mt-6 max-w-[504px] text-[21px] font-semibold leading-[1.17] text-black sm:text-[26px] lg:mt-[55px] lg:line-clamp-2">
                  {article.title}
                </h3>
                <p className="mt-[14px] line-clamp-3 max-w-[420px] text-[15px] text-black sm:text-[16px] lg:line-clamp-2">{article.excerpt}</p>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => AnalyticsEvents.trackOutboundClick(article.title, article.url, "medios", "media")}
                  className="mt-8 inline-flex w-fit items-center gap-2 text-[16px] text-black transition-colors hover:text-mth-blue lg:mt-auto lg:mb-[52px]"
                >
                  <img
                    src="/assets/decoradores/flecha-articulo.svg"
                    alt=""
                    aria-hidden="true"
                    width="18"
                    height="15"
                    className="h-[12px] w-auto -rotate-45"
                    draggable={false}
                  />
                  <span>{ctaLabel}</span>
                </a>
              </div>
              <div className="relative order-1 h-[210px] overflow-hidden rounded-[20px] sm:h-[280px] lg:order-2 lg:mt-px lg:h-[377px]">
                <img
                  src={article.image.src}
                  alt={article.image.alt}
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
                  loading="lazy"
                  width="670"
                  height="377"
                  draggable={false}
                />
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
