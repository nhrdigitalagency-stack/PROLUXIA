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
      fr: 'Résidences de prestige · Bastos & Bonapriso',
      en: 'Prestige Residences · Bastos & Bonapriso',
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

  const heroRef = useRef<HTMLElement>(null);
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

  // Initial GSAP hero editorial typography entrance
  useEffect(() => {
    if (prefersReducedMotion || !contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-stagger]',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, contentRef);
    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // GSAP Ken Burns zoom & slide transition on active slide
  useEffect(() => {
    const imgEl = slideRefs.current[activeIndex];
    if (!imgEl || prefersReducedMotion) return;

    const direction = HERO_SLIDES[activeIndex].zoomDirection;
    const startScale = direction === 'in' ? 1.0 : 1.1;
    const endScale = direction === 'in' ? 1.1 : 1.01;
    const startX = direction === 'in' ? '-1%' : '1%';
    const endX = direction === 'in' ? '1%' : '-1%';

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

  // Auto-advance timer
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
      ref={heroRef}
      aria-label={lang === 'fr' ? 'Présentation PROLUXIA' : 'PROLUXIA Showcase'}
      className="relative flex min-h-[84vh] items-end overflow-hidden bg-[#141414] pb-20 pt-28 text-[#FAF9F6] sm:min-h-[88vh] sm:pb-28"
    >
      {/* Animated Slide & Ken Burns Zoom Background */}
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
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding={index === 0 ? 'sync' : 'async'}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center will-change-transform"
              />
            </div>
          );
        })}

        {/* Editorial obsidian vignette scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-t from-[#141414] via-[#141414]/60 to-[#141414]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-r from-[#141414]/75 via-transparent to-[#141414]/25"
        />
      </div>

      {/* Subtle Three.js Architectural Light Field */}
      <HeroCanvas />

      {/* Main Content & Slide Controls */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div ref={contentRef} className="max-w-3xl">
            <p
              data-hero-stagger
              className="text-xs font-semibold tracking-[0.22em] text-[#B59A68] uppercase"
            >
              {t.hero.eyebrow}
            </p>
            <h1
              data-hero-stagger
              className="mt-4 font-display text-[clamp(2.5rem,5.2vw,4.6rem)] leading-[1.04] font-medium tracking-tight text-[#FAF9F6]"
            >
              {t.hero.title}
            </h1>
            <p
              data-hero-stagger
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#E8E2D9] sm:text-lg"
            >
              {t.hero.subtitle}
            </p>

            <div
              data-hero-stagger
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href="#univers"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#B59A68] px-7 py-3.5 text-xs font-semibold tracking-wider text-[#141414] uppercase whitespace-nowrap transition-colors hover:bg-[#C6AC7A]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#FAF9F6]/40 bg-[#141414]/65 px-7 py-3.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase whitespace-nowrap transition-colors hover:border-[#FAF9F6] hover:bg-[#141414]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Architectural Slide Navigator */}
          <div className="w-full max-w-xs border border-[#FAF9F6]/20 bg-[#141414]/80 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-[#B59A68] uppercase tabular-nums">
                0{activeIndex + 1} / 0{HERO_SLIDES.length}
              </span>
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
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#FAF9F6]/20 text-[#FAF9F6]/80 transition-colors hover:border-[#B59A68] hover:text-[#B59A68]"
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
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#FAF9F6]/20 text-[#FAF9F6] transition-colors hover:border-[#B59A68] hover:text-[#B59A68]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label={t.common.next}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#FAF9F6]/20 text-[#FAF9F6] transition-colors hover:border-[#B59A68] hover:text-[#B59A68]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <p className="mt-3 text-[11px] tracking-[0.14em] text-[#E8E2D9]/70 uppercase">
              {pick(currentSlide.locationTag)}
            </p>
            <p className="mt-1 font-display text-lg leading-snug text-[#FAF9F6]">
              {pick(currentSlide.caption)}
            </p>

            {/* Slide selector bars */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`${lang === 'fr' ? 'Diapositive' : 'Slide'} ${idx + 1}: ${pick(slide.caption)}`}
                    aria-current={isSelected ? 'true' : undefined}
                    className="group relative h-2 cursor-pointer overflow-hidden bg-[#FAF9F6]/20"
                  >
                    {isSelected && !isPaused && !prefersReducedMotion ? (
                      <div
                        ref={progressBarRef}
                        className="h-full w-full origin-left bg-[#B59A68]"
                      />
                    ) : (
                      <div
                        className={`h-full w-full transition-colors ${
                          isSelected ? 'bg-[#B59A68]' : 'bg-transparent group-hover:bg-[#FAF9F6]/40'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
