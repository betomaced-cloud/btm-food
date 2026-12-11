import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, UtensilsCrossed } from 'lucide-react';
import type { Configuracao } from '../types/btm.ts';
import {
  CAROUSEL_ADS_CONFIG_KEY,
  CAROUSEL_ADS_UPDATED_EVENT,
  type FoodCarouselSlide,
  getDefaultCarouselSlides,
  loadCarouselAdsFromFirestoreOnce,
  readCarouselAdsCache,
  resolveActiveCarouselSlides,
  saveCarouselAdsCache,
} from '../lib/carousel-ads.ts';

export type { FoodCarouselSlide };
export const CLIENT_FOOD_SLIDES: FoodCarouselSlide[] = getDefaultCarouselSlides();

const AUTOPLAY_MS = 3500;

interface ClientFoodCarouselProps {
  variant: 'fullscreen-prelogin' | 'empty-region';
  onOrderNow?: () => void;
  bottomSlot?: React.ReactNode;
  configuracoes?: Configuracao[] | null;
  slides?: FoodCarouselSlide[];
}

export const ClientFoodCarousel: React.FC<ClientFoodCarouselProps> = ({
  variant,
  bottomSlot,
  configuracoes,
  slides: explicitSlides,
}) => {
  const [remoteSlides, setRemoteSlides] = useState<FoodCarouselSlide[] | null>(
    () => readCarouselAdsCache()
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const hasSavedConfigInProps = useMemo(() => {
    if (!Array.isArray(configuracoes)) return false;
    return configuracoes.some((c) => c.chave === CAROUSEL_ADS_CONFIG_KEY);
  }, [configuracoes]);

  const slidesFromConfigs = useMemo(() => {
    if (!hasSavedConfigInProps) return null;
    return resolveActiveCarouselSlides(configuracoes);
  }, [configuracoes, hasSavedConfigInProps]);

  // Sincroniza cache local quando o bootstrap trouxer a configuração salva do ADM
  useEffect(() => {
    if (slidesFromConfigs !== null) {
      saveCarouselAdsCache(slidesFromConfigs);
      setRemoteSlides(slidesFromConfigs);
    }
  }, [slidesFromConfigs]);

  // Se o componente for montado sem `configuracoes` com a lista, tenta carregar 1x do Firestore
  useEffect(() => {
    if (explicitSlides || hasSavedConfigInProps) return;
    let active = true;
    void loadCarouselAdsFromFirestoreOnce().then((loaded) => {
      if (active && loaded !== null) {
        setRemoteSlides(loaded);
      }
    });
    return () => {
      active = false;
    };
  }, [explicitSlides, hasSavedConfigInProps]);

  // Ouve atualizações em tempo real disparadas quando o ADM salva alterações
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleUpdated = (ev: Event) => {
      const custom = ev as CustomEvent<FoodCarouselSlide[]>;
      if (Array.isArray(custom.detail)) {
        setRemoteSlides(custom.detail);
      } else {
        const cached = readCarouselAdsCache();
        if (cached) setRemoteSlides(cached);
      }
    };
    window.addEventListener(CAROUSEL_ADS_UPDATED_EVENT, handleUpdated);
    return () => {
      window.removeEventListener(CAROUSEL_ADS_UPDATED_EVENT, handleUpdated);
    };
  }, []);

  const slides = useMemo<FoodCarouselSlide[]>(() => {
    if (explicitSlides) return explicitSlides;
    if (slidesFromConfigs !== null) return slidesFromConfigs;
    if (remoteSlides !== null) return remoteSlides;
    return CLIENT_FOOD_SLIDES;
  }, [explicitSlides, slidesFromConfigs, remoteSlides]);

  const total = slides.length;

  useEffect(() => {
    if (total === 0) {
      setActiveIndex(0);
    } else if (activeIndex >= total) {
      setActiveIndex(0);
    }
  }, [total, activeIndex]);

  const scheduleNext = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (total <= 1) return;
    timerRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_MS);
  }, [total]);

  useEffect(() => {
    scheduleNext();
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, [scheduleNext]);

  const goTo = useCallback(
    (index: number) => {
      if (total <= 0) return;
      setActiveIndex(((index % total) + total) % total);
      scheduleNext();
    },
    [total, scheduleNext]
  );

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) >= 42) {
      if (delta < 0) handleNext();
      else handlePrev();
    }
  };

  if (total === 0) {
    return bottomSlot ? <div className="w-full">{bottomSlot}</div> : null;
  }

  const safeIndex = activeIndex < total ? activeIndex : 0;
  const activeSlide = slides[safeIndex];
  const isFullscreen = variant === 'fullscreen-prelogin';

  return (
    <div className={isFullscreen ? 'w-full' : 'w-full space-y-0'}>
      <section
        aria-roledescription="carousel"
        aria-label="Publicidades e pratos em destaque no BTM Food"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={
          isFullscreen
            ? 'relative w-full min-h-[calc(100dvh-56px)] overflow-hidden bg-neutral-950 select-none flex flex-col justify-end'
            : 'relative w-full h-[60vh] min-h-[420px] sm:min-h-[480px] max-h-[660px] rounded-3xl overflow-hidden bg-neutral-950 shadow-xl select-none flex flex-col justify-end'
        }
      >
        {/* Slides empilhados com crossfade e zoom cinematográfico suave */}
        {slides.map((slide, idx) => {
          const isActive = idx === safeIndex;
          const imgFailed = !slide.image || Boolean(failedImages[slide.id]);
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div
                className={`w-full h-full bg-gradient-to-br ${slide.fallbackGradient} relative overflow-hidden`}
              >
                {!imgFailed ? (
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    loading={
                      isActive || idx === (safeIndex + 1) % total
                        ? 'eager'
                        : 'lazy'
                    }
                    decoding="async"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className={`w-full h-full object-cover ${
                      slide.objectPosition ?? 'object-center'
                    } transition-transform duration-[3600ms] ease-out motion-reduce:transition-none ${
                      isActive ? 'scale-[1.06]' : 'scale-100'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/40 gap-3">
                    <UtensilsCrossed className="w-12 h-12" />
                    <span className="font-display text-lg font-semibold text-white/60">
                      {slide.name}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Scrim de contraste medido para legibilidade WCAG AA sobre qualquer foto */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-black/90 via-black/35 to-black/25"
        />

        {/* Selo Disponível na Play Store no canto superior direito */}
        {isFullscreen && (
          <div
            aria-label="Disponível na Play Store"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[4] inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-black/75 backdrop-blur-md border border-white/25 shadow-lg shadow-black/40"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-6 h-6 shrink-0"
            >
              <path
                d="M3.609 1.814L13.792 12 3.61 22.186a1.73 1.73 0 0 1-.61-1.325V3.14c0-.515.23-.99.609-1.326z"
                fill="#00D2FF"
              />
              <path
                d="M17.206 8.586L13.792 12l3.414 3.414 3.854-2.201c.78-.445.78-1.981 0-2.426l-3.854-2.201z"
                fill="#FFC900"
              />
              <path
                d="M3.609 22.186L13.792 12l3.414 3.414-12.14 6.935c-.553.316-1.08.165-1.457-.163z"
                fill="#FF3A44"
              />
              <path
                d="M3.609 1.814c.377-.328.904-.479 1.457-.163l12.14 6.935L13.792 12 3.609 1.814z"
                fill="#00F076"
              />
            </svg>
            <div className="flex flex-col text-left leading-none">
              <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/80">
                Disponível na
              </span>
              <span className="mt-0.5 font-display text-xs sm:text-sm font-extrabold tracking-tight text-white">
                Play Store
              </span>
            </div>
          </div>
        )}

        {/* Botões discretos anterior / próximo */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Ver publicidade anterior"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[4] w-11 h-11 rounded-full bg-black/40 hover:bg-black/65 text-white backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Ver próxima publicidade"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[4] w-11 h-11 rounded-full bg-black/40 hover:bg-black/65 text-white backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        {/* Conteúdo inferior: nome do prato + subtítulo + barra de progresso */}
        <div
          className={`relative z-[3] w-full ${
            isFullscreen
              ? 'max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-12 pt-24'
              : 'px-5 sm:px-8 pb-6 sm:pb-8 pt-20'
          }`}
        >
          <div
            className={
              isFullscreen
                ? 'flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6'
                : 'space-y-3'
            }
          >
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-white/80">
                <span>BTM Food</span>
                <span aria-hidden="true" className="mx-2 text-white/45">
                  ·
                </span>
                <span>Sabores da sua região na sua mesa</span>
              </p>

              <h1
                key={activeSlide.id}
                className={`font-display font-extrabold tracking-tight text-white [text-wrap:balance] leading-[1.06] drop-shadow-sm ${
                  isFullscreen
                    ? 'text-4xl sm:text-5xl lg:text-6xl'
                    : 'text-3xl sm:text-4xl lg:text-5xl'
                }`}
              >
                {activeSlide.name}
              </h1>

              {activeSlide.subtitle && (
                <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl font-normal">
                  {activeSlide.subtitle}
                </p>
              )}
            </div>
          </div>

          {/* Indicadores de progresso clicáveis e adaptáveis a qualquer quantidade de slides */}
          {total > 1 && (
            <div
              className="mt-7 sm:mt-8 flex items-stretch gap-1.5 sm:gap-2.5"
              role="tablist"
              aria-label="Selecionar publicidade do carrossel"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Mostrar ${slide.name}`}
                    onClick={() => goTo(idx)}
                    className="group flex-1 min-w-0 text-left py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md cursor-pointer"
                  >
                    <div className="h-1 w-full rounded-full bg-white/25 overflow-hidden">
                      <div
                        key={isActive ? `${slide.id}-active-${safeIndex}` : slide.id}
                        className={`h-full rounded-full transition-all ${
                          isActive
                            ? 'bg-[#FF6A00] btm-carousel-progress'
                            : idx < safeIndex
                            ? 'bg-white/75 w-full'
                            : 'bg-transparent w-0'
                        }`}
                      />
                    </div>
                    <span
                      className={`mt-2 hidden md:block text-[11px] font-semibold truncate transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-white/60 group-hover:text-white/85'
                      }`}
                    >
                      {slide.name}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {bottomSlot && <div className="mt-5">{bottomSlot}</div>}
    </div>
  );
};
