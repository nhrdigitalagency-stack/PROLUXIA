import gsap from 'gsap';
import {
  Award,
  Car,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Info,
  Lock,
  Pause,
  Play,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  clientTestimonials,
  qualityStandardBadges,
  type QualityStandardBadge,
} from '../../data/testimonials';
import { useLanguage } from '../../hooks/useLanguage';

function BadgeIcon({ iconKey }: { iconKey: QualityStandardBadge['iconKey'] }) {
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className="h-5 w-5 text-[#8C7343]" aria-hidden="true" />;
    case 'car':
      return <Car className="h-5 w-5 text-[#8C7343]" aria-hidden="true" />;
    case 'lock':
      return <Lock className="h-5 w-5 text-[#8C7343]" aria-hidden="true" />;
    case 'file':
      return <FileCheck2 className="h-5 w-5 text-[#8C7343]" aria-hidden="true" />;
  }
}

export function TestimonialsSection() {
  const { lang, pick, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % clientTestimonials.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !cardRef.current) return;
    const tween = gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' }
    );
    return () => {
      tween.kill();
    };
  }, [activeIndex, prefersReducedMotion]);

  const current = clientTestimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + clientTestimonials.length) % clientTestimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % clientTestimonials.length);
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-[#E8E2D9] bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
              {lang === 'fr' ? 'Confiance & Engagements qualité' : 'Trust & Quality Standards'}
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3 font-display text-3xl font-medium text-[#141414] sm:text-5xl"
            >
              {lang === 'fr'
                ? 'Standards vérifiés & retours d’expérience'
                : 'Verified standards & client perspective'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {!prefersReducedMotion && (
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={
                  isPaused
                    ? lang === 'fr'
                      ? 'Reprendre le défilement des témoignages'
                      : 'Resume testimonial rotation'
                    : lang === 'fr'
                      ? 'Mettre en pause le défilement des témoignages'
                      : 'Pause testimonial rotation'
                }
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#E8E2D9] bg-[#FAF9F6] text-[#141414] transition-colors hover:border-[#141414]"
              >
                {isPaused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.common.previous}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#E8E2D9] bg-[#FAF9F6] text-[#141414] transition-colors hover:border-[#141414]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t.common.next}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#E8E2D9] bg-[#FAF9F6] text-[#141414] transition-colors hover:border-[#141414]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 4 Grounded Operational & Certification Standard Badges */}
        <div
          data-gsap-group="badges"
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {qualityStandardBadges.map((badge) => (
            <div
              key={badge.id}
              data-gsap-item
              className="flex flex-col justify-between border border-[#E8E2D9] bg-[#FAF9F6] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-[#E8E2D9] bg-[#FFFFFF]">
                    <BadgeIcon iconKey={badge.iconKey} />
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#8C7343] uppercase tabular-nums">
                    {badge.code}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-medium text-[#141414]">
                  {pick(badge.title)}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5A56]">
                  {pick(badge.detail)}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 border-t border-[#E8E2D9] pt-3 text-[11px] font-semibold tracking-wider text-[#8C7343] uppercase">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {lang === 'fr' ? 'Charte opérationnelle PROLUXIA' : 'PROLUXIA Operating Standard'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Testimonial Carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={lang === 'fr' ? 'Témoignages clients' : 'Client testimonials'}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'ArrowRight') handleNext();
          }}
          tabIndex={0}
          className="mt-10 border border-[#E8E2D9] bg-[#141414] text-[#FAF9F6] focus:outline-none"
        >
          {/* Transparency disclosure bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FAF9F6]/12 bg-[#1B1A18] px-6 py-3 text-xs text-[#E8E2D9]/85 sm:px-10">
            <div className="flex items-center gap-2">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#B59A68]" aria-hidden="true" />
              <span>
                {lang === 'fr'
                  ? 'Aperçu éditorial : ces exemples illustrent le format d’affichage en attendant la publication d’avis clients signés et vérifiés par PROLUXIA.'
                  : 'Editorial preview: illustrative templates shown until signed, verified client testimonials are published by PROLUXIA.'}
              </span>
            </div>
            <span className="border border-[#B59A68]/50 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#B59A68] uppercase">
              {lang === 'fr' ? 'Contenu provisoire à remplacer' : 'Placeholder to replace'}
            </span>
          </div>

          <div ref={cardRef} className="p-6 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="border border-[#B59A68]/50 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#B59A68] uppercase">
                  {pick(current.serviceLabel)}
                </span>
                <span className="text-xs tracking-wider text-[#E8E2D9]/70 uppercase">
                  {current.city}
                </span>
              </div>

              <div
                className="flex items-center gap-1"
                aria-label={
                  lang === 'fr'
                    ? `Note illustrative : ${current.rating} sur 5`
                    : `Illustrative rating: ${current.rating} out of 5`
                }
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < current.rating
                        ? 'fill-[#B59A68] text-[#B59A68]'
                        : 'text-[#FAF9F6]/25'
                    }`}
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-2 text-xs font-semibold tabular-nums text-[#E8E2D9]">
                  {current.rating}.0 / 5
                </span>
              </div>
            </div>

            <blockquote className="mt-7 max-w-4xl font-display text-2xl leading-[1.35] font-normal text-[#FAF9F6] sm:text-3xl lg:text-[2.1rem]">
              {pick(current.quote)}
            </blockquote>

            <div className="mt-8 flex flex-col justify-between gap-6 border-t border-[#FAF9F6]/12 pt-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold text-[#FAF9F6]">
                  {pick(current.authorLabel)}
                </p>
                <p className="mt-1 text-xs text-[#E8E2D9]/70">
                  {pick(current.contextLabel)}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#B59A68] uppercase tabular-nums">
                  0{activeIndex + 1} / 0{clientTestimonials.length}
                </span>
                <div className="flex items-center gap-2">
                  {clientTestimonials.map((item, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`${lang === 'fr' ? 'Afficher le témoignage' : 'Show testimonial'} ${idx + 1}`}
                        aria-current={selected ? 'true' : undefined}
                        className={`h-2 cursor-pointer transition-all ${
                          selected ? 'w-8 bg-[#B59A68]' : 'w-3 bg-[#FAF9F6]/25 hover:bg-[#FAF9F6]/50'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
