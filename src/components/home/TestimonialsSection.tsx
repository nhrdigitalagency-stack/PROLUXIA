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
      className="border-t border-[#E5E3DD] bg-[#FFFFFF] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#856B3A] uppercase">
              {lang === 'fr' ? 'Confiance & Engagements qualité' : 'Trust & Quality Standards'}
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3 font-display text-3xl font-light text-[#0B0B0B] sm:text-5xl"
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
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#E5E3DD] bg-[#FFFFFF] text-[#0B0B0B] transition-colors hover:border-[#0B0B0B]"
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
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#E5E3DD] bg-[#FFFFFF] text-[#0B0B0B] transition-colors hover:border-[#0B0B0B]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t.common.next}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#E5E3DD] bg-[#FFFFFF] text-[#0B0B0B] transition-colors hover:border-[#0B0B0B]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 4 Grounded Operational Standards — Hairline Architectural Divider Row */}
        <div
          data-gsap-group="badges"
          className="mt-14 grid divide-y divide-[#E5E3DD] border-y border-[#E5E3DD] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {qualityStandardBadges.map((badge) => (
            <div
              key={badge.id}
              data-gsap-item
              className="flex flex-col justify-between py-7 sm:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <BadgeIcon iconKey={badge.iconKey} />
                  <span className="text-[11px] font-medium tracking-[0.18em] text-[#856B3A] uppercase tabular-nums">
                    {badge.code}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-light text-[#0B0B0B]">
                  {pick(badge.title)}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#4A4A48]">
                  {pick(badge.detail)}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-[#856B3A] uppercase">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {lang === 'fr' ? 'Charte opérationnelle PROLUXIA' : 'PROLUXIA Operating Standard'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Testimonial Carousel — Serene Quintessentially Pull-Quote */}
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
          className="mt-14 bg-[#0B0B0B] text-[#FFFFFF] focus:outline-none"
        >
          <div ref={cardRef} className="p-8 sm:p-12 lg:p-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] uppercase">
                <span className="text-[#B89B5E]">{pick(current.serviceLabel)}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-white/70">{current.city}</span>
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
                    className={`h-3.5 w-3.5 ${
                      i < current.rating
                        ? 'fill-[#B89B5E] text-[#B89B5E]'
                        : 'text-white/25'
                    }`}
                    aria-hidden="true"
                  />
                ))}
                <span className="ml-2 text-xs font-medium tabular-nums text-white/80">
                  {current.rating}.0 / 5
                </span>
              </div>
            </div>

            <blockquote className="mt-8 max-w-4xl font-display text-2xl leading-[1.35] font-light text-[#FFFFFF] sm:text-3xl lg:text-[2.35rem]">
              « {pick(current.quote)} »
            </blockquote>

            <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/12 pt-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#FFFFFF]">
                  {pick(current.authorLabel)}
                </p>
                <p className="mt-1 text-xs text-white/65">
                  {pick(current.contextLabel)}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs font-medium tracking-[0.18em] text-[#B89B5E] uppercase tabular-nums">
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
                        className={`h-[2px] cursor-pointer transition-all ${
                          selected ? 'w-8 bg-[#B89B5E]' : 'w-4 bg-white/25 hover:bg-white/50'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-white/55">
              <div className="flex items-center gap-2">
                <Info className="h-3.5 w-3.5 shrink-0 text-[#B89B5E]" aria-hidden="true" />
                <span>
                  {lang === 'fr'
                    ? 'Contenu provisoire à remplacer : exemples éditoriaux présentés en attendant la publication d’avis clients signés et vérifiés.'
                    : 'Provisional placeholder to replace: illustrative editorial format pending signed, verified client testimonials.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
