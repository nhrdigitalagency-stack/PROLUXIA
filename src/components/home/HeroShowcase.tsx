import gsap from 'gsap';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { mediaRegistry } from '../../data/media';
import { useLanguage } from '../../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon';
import { HeroCanvas } from './HeroCanvas';

interface HeroSlide {
  id: string;
  image: string;
  alt: { fr: string; en: string };
  locationTag: { fr: string; en: string };
  caption: { fr: string; en: string };
  zoomDirection: 'in' | 'out';
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'arrival-vip',
    image: mediaRegistry.heroArrival.src,
    alt: mediaRegistry.heroArrival.alt,
    locationTag: {
      fr: 'Mobilité VIP · Yaoundé & Douala',
      en: 'VIP Mobility · Yaoundé & Douala',
    },
    caption: {
      fr: 'Accueil aéroport & berlines avec chauffeur',
      en: 'Airport protocol & chauffeur-driven sedans',
    },
    zoomDirection: 'in',
  },
  {
    id: 'residence-nandi',
    image: mediaRegistry.residenceNandi.src,
    alt: mediaRegistry.residenceNandi.alt,
    locationTag: {
      fr: 'Estates · Bastos & Bonapriso',
      en: 'Estates · Bastos & Bonapriso',
    },
    caption: {
      fr: 'Villas et suites sélectionnées avec intendance',
      en: 'Curated villas and suites with private stewardship',
    },
    zoomDirection: 'out',
  },
  {
    id: 'fleet-executive',
    image: mediaRegistry.vehicleFleet.src,
    alt: mediaRegistry.vehicleFleet.alt,
    locationTag: {
      fr: 'Flotte exécutive · Protocole officiel',
      en: 'Executive Fleet · Official Protocol',
    },
    caption: {
      fr: 'SUV de standing et coordination sur mesure',
      en: 'Executive SUVs and tailored itinerary control',
    },
    zoomDirection: 'in',
  },
];

const SLIDE_DURATION_MS = 6800;

export function HeroShowcase() {
  const { lang, pick, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const contentRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLImageElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const generalWaUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-stagger]',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, contentRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    const imgEl = slideRefs.current[activeIndex];
    if (!imgEl || prefersReducedMotion) return;

    const direction = HERO_SLIDES[activeIndex].zoomDirection;
    const startScale = direction === 'in' ? 1.0 : 1.09;
    const endScale = direction === 'in' ? 1.09 : 1.01;
    const startX = direction === 'in' ? '-0.8%' : '0.8%';
    const endX = direction === 'in' ? '0.8%' : '-0.8%';

    const tween = gsap.fromTo(
      imgEl,
      { scale: startScale, x: startX },
      {
        scale: endScale,
        x: endX,
        duration: SLIDE_DURATION_MS / 1000 + 0.6,
        ease: 'none',
      }
    );

    let progressTween: gsap.core.Tween | null = null;
    if (progressBarRef.current && !isPaused) {
      progressTween = gsap.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: SLIDE_DURATION_MS / 1000,
          ease: 'none',
          transformOrigin: 'left center',
        }
      );
    }

    return () => {
      tween.kill();
      progressTween?.kill();
    };
  }, [activeIndex, isPaused, prefersReducedMotion]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label={lang === 'fr' ? 'Présentation PROLUXIA' : 'PROLUXIA Showcase'}
      className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden bg-[#0B0B0B] pt-28 pb-10 text-[#FFFFFF] sm:min-h-[94vh] sm:pt-36 sm:pb-12"
    >
      {/* Full-Bleed Animated Slide & Ken Burns Zoom Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                ref={(el) => {
                  slideRefs.current[index] = el;
                }}
                src={slide.image}
                alt={pick(slide.alt)}
                loading="eager"
                decoding={index === 0 ? 'sync' : 'async'}
                className="block h-full w-full object-cover object-center will-change-transform"
              />
            </div>
          );
        })}

        {/* Quintessentially measured dark editorial scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-[#0B0B0B]/48"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-t from-[#0B0B0B]/92 via-transparent to-[#0B0B0B]/55"
        />
      </div>

      {/* Subtle Three.js Architectural Light Field */}
      <HeroCanvas />

      <div aria-hidden="true" className="h-4" />

      {/* Centered Quintessentially Editorial Statement */}
      <div ref={contentRef} className="relative z-10 mx-auto w-full max-w-[1040px] px-4 text-center sm:px-8">
        <p
          data-hero-stagger
          className="text-[11px] font-semibold tracking-[0.28em] text-[#B89B5E] uppercase"
        >
          {t.hero.eyebrow}
        </p>

        <h1
          data-hero-stagger
          className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2.85rem,6.4vw,5.4rem)] leading-[1.02] font-normal tracking-tight text-[#FFFFFF]"
        >
          {lang === 'fr' ? (
            <>
              L’excellence, <em className="italic font-normal">à votre service.</em>
            </>
          ) : (
            <>
              Excellence, <em className="italic font-normal">at your service.</em>
            </>
          )}
        </h1>

        <p
          data-hero-stagger
          className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#FFFFFF]/85 sm:text-base sm:leading-relaxed"
        >
          {t.hero.subtitle}
        </p>

        <div
          data-hero-stagger
          className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-5"
        >
          <a
            href="#univers"
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#FFFFFF] bg-transparent px-8 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#FFFFFF] uppercase whitespace-nowrap transition-colors hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
          >
            <span>{t.hero.primaryCta}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#FFFFFF]/35 bg-[#0B0B0B]/55 px-8 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#FFFFFF] uppercase whitespace-nowrap transition-colors hover:border-[#B89B5E] hover:text-[#B89B5E]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>{t.hero.secondaryCta}</span>
          </a>
        </div>
      </div>

      {/* Minimalist Architectural Bottom Slide Bar */}
      <div className="relative z-10 mx-auto mt-14 w-full max-w-[1380px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-t border-[#FFFFFF]/18 pt-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="font-semibold tracking-[0.22em] text-[#B89B5E] uppercase tabular-nums">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <span aria-hidden="true" className="text-[#FFFFFF]/30">
              ·
            </span>
            <span className="text-[11px] tracking-[0.16em] text-[#FFFFFF]/70 uppercase">
              {pick(currentSlide.locationTag)}
            </span>
            <span aria-hidden="true" className="hidden text-[#FFFFFF]/30 sm:inline">
              —
            </span>
            <span className="hidden font-display text-base italic text-[#FFFFFF]/90 sm:inline">
              {pick(currentSlide.caption)}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${lang === 'fr' ? 'Diapositive' : 'Slide'} ${idx + 1}: ${pick(slide.caption)}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className="group relative h-[3px] w-12 cursor-pointer overflow-hidden bg-[#FFFFFF]/22"
                  >
                    {isSelected && !isPaused && !prefersReducedMotion ? (
                      <div
                        ref={progressBarRef}
                        className="h-full w-full origin-left bg-[#FFFFFF]"
                      />
                    ) : (
                      <div
                        className={`h-full w-full transition-colors ${
                          isSelected ? 'bg-[#FFFFFF]' : 'bg-transparent group-hover:bg-[#FFFFFF]/55'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={
                    isPaused
                      ? lang === 'fr'
                        ? 'Reprendre le diaporama'
                        : 'Resume slideshow'
                      : lang === 'fr'
                        ? 'Mettre le diaporama en pause'
                        : 'Pause slideshow'
                  }
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#FFFFFF]/25 text-[#FFFFFF]/80 transition-colors hover:border-[#FFFFFF] hover:text-[#FFFFFF]"
                >
                  {isPaused ? (
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={goPrev}
                aria-label={t.common.previous}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#FFFFFF]/25 text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={t.common.next}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#FFFFFF]/25 text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
