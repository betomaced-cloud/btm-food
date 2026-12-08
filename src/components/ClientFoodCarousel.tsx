import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, UtensilsCrossed } from 'lucide-react';
import sushiAdWomanImg from '../assets/images/btm_sushi_ad_menu_1796770273763.jpg';
import moquecaImg from '../assets/images/dish_moqueca_capixaba_1796686872120.jpg';
import tortaImg from '../assets/images/dish_torta_capixaba_1796686875542.jpg';
import pizzaImg from '../assets/images/dish_pizza_artesanal_1796686874431.jpg';
import acaiImg from '../assets/images/dish_acai_bowl_1796686875791.jpg';
import japonesaImg from '../assets/images/dish_comida_japonesa_1796686877205.jpg';

export interface FoodCarouselSlide {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  alt: string;
  fallbackGradient: string;
  objectPosition?: string;
}

export const CLIENT_FOOD_SLIDES: FoodCarouselSlide[] = [
  {
    id: 'sushi-btm-app',
    name: 'BTMFood',
    subtitle: 'Peça sushi, pizza, hambúrguer, churrasco e muito mais direto pelo BTMFood com entrega rápida.',
    image: sushiAdWomanImg,
    alt: 'Cliente comprando pelo aplicativo BTMFood com pizza, hambúrguer, churrasco e sushi na tela e barca de sushi na mesa',
    fallbackGradient: 'from-[#2a1508] via-[#5c260a] to-[#120b07]',
    objectPosition: 'object-[55%_22%]',
  },
  {
    id: 'moqueca-capixaba',
    name: 'Moqueca Capixaba',
    subtitle: 'Panela de barro fumegante com peixe fresco, camarão, arroz soltinho e pirão.',
    image: moquecaImg,
    alt: 'Moqueca Capixaba servida em panela de barro com arroz, pirão e limão',
    fallbackGradient: 'from-[#3a1608] via-[#6e2a0d] to-[#1a0b05]',
  },
  {
    id: 'torta-capixaba',
    name: 'Torta Capixaba',
    subtitle: 'Assada na panela de barro, douradinha por cima e recheada com bacalhau, camarão e palmito.',
    image: tortaImg,
    alt: 'Torta Capixaba dourada na panela de barro com ovos, azeitonas e cebola',
    fallbackGradient: 'from-[#3b2109] via-[#704010] to-[#1b1006]',
  },
  {
    id: 'pizza',
    name: 'Pizza',
    subtitle: 'Massa artesanal assada no forno a lenha, borda crocante e queijo derretendo.',
    image: pizzaImg,
    alt: 'Pizza artesanal assada em forno a lenha com muçarela derretida e manjericão fresco',
    fallbackGradient: 'from-[#38100a] via-[#6b1f14] to-[#190907]',
  },
  {
    id: 'acai',
    name: 'Açaí',
    subtitle: 'Cremoso e bem gelado com morango fresco, banana, granola crocante e leite condensado.',
    image: acaiImg,
    alt: 'Tigela gelada de açaí cremoso com morangos, banana, granola e leite condensado',
    fallbackGradient: 'from-[#280b36] via-[#4c1566] to-[#14071c]',
  },
  {
    id: 'comida-japonesa',
    name: 'Comida Japonesa',
    subtitle: 'Sashimis frescos de salmão, niguiris maçaricados e combinados preparados na hora.',
    image: japonesaImg,
    alt: 'Combinado de comida japonesa com sashimi de salmão, niguiri e uramaki em pedra escura',
    fallbackGradient: 'from-[#161920] via-[#2c221d] to-[#0c0d10]',
  },
];

const AUTOPLAY_MS = 3500;

interface ClientFoodCarouselProps {
  variant: 'fullscreen-prelogin' | 'empty-region';
  onOrderNow?: () => void;
  bottomSlot?: React.ReactNode;
}

export const ClientFoodCarousel: React.FC<ClientFoodCarouselProps> = ({
  variant,
  bottomSlot,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  const total = CLIENT_FOOD_SLIDES.length;

  const scheduleNext = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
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

  const activeSlide = CLIENT_FOOD_SLIDES[activeIndex];
  const isFullscreen = variant === 'fullscreen-prelogin';

  return (
    <div className={isFullscreen ? 'w-full' : 'w-full space-y-0'}>
      <section
        aria-roledescription="carousel"
        aria-label="Pratos em destaque no BTM Food"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={
          isFullscreen
            ? 'relative w-full min-h-[calc(100dvh-56px)] overflow-hidden bg-neutral-950 select-none flex flex-col justify-end'
            : 'relative w-full h-[60vh] min-h-[420px] sm:min-h-[480px] max-h-[660px] rounded-3xl overflow-hidden bg-neutral-950 shadow-xl select-none flex flex-col justify-end'
        }
      >
        {/* Slides empilhados com crossfade e zoom cinematográfico suave */}
        {CLIENT_FOOD_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const imgFailed = Boolean(failedImages[slide.id]);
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
                      isActive || idx === (activeIndex + 1) % total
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
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Ver prato anterior"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[4] w-11 h-11 rounded-full bg-black/40 hover:bg-black/65 text-white backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Ver próximo prato"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[4] w-11 h-11 rounded-full bg-black/40 hover:bg-black/65 text-white backdrop-blur-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Conteúdo inferior: nome do prato + ação principal + barra de progresso */}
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

              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl font-normal">
                {activeSlide.subtitle}
              </p>
            </div>

          </div>

          {/* Indicadores de progresso clicáveis com nomes dos pratos */}
          <div
            className="mt-7 sm:mt-8 grid grid-cols-6 gap-2 sm:gap-3"
            role="tablist"
            aria-label="Selecionar prato do carrossel"
          >
            {CLIENT_FOOD_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Mostrar ${slide.name}`}
                  onClick={() => goTo(idx)}
                  className="group text-left py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md cursor-pointer"
                >
                  <div className="h-1 w-full rounded-full bg-white/25 overflow-hidden">
                    <div
                      key={isActive ? `${slide.id}-active-${activeIndex}` : slide.id}
                      className={`h-full rounded-full transition-all ${
                        isActive
                          ? 'bg-[#FF6A00] btm-carousel-progress'
                          : idx < activeIndex
                          ? 'bg-white/75 w-full'
                          : 'bg-transparent w-0'
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-2 hidden sm:block text-xs font-semibold truncate transition-colors ${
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
        </div>
      </section>

      {bottomSlot && <div className="mt-5">{bottomSlot}</div>}
    </div>
  );
};
