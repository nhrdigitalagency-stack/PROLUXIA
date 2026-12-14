import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { QuickBookingModule } from '../components/booking/QuickBookingModule';
import { ResidenceCard } from '../components/cards/ResidenceCard';
import { HeroShowcase } from '../components/home/HeroShowcase';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { NeighborhoodGuide } from '../components/residences/NeighborhoodGuide';
import { AccordionList } from '../components/ui/Accordion';
import { SafeImage } from '../components/ui/SafeImage';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { getVisibleConciergeServices } from '../data/concierge';
import { faqItems } from '../data/faq';
import { mediaRegistry } from '../data/media';
import { getVisibleResidences } from '../data/residences';
import { getVisibleVehicles } from '../data/vehicles';
import { useCurrency } from '../hooks/useCurrency';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { useGsapScrollReveal } from '../lib/useGsapScrollReveal';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import type { FAQItem } from '../types';

export function HomePage() {
  const { lang, pick, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const pageRef = useRef<HTMLDivElement>(null);

  const [homeFaqTheme, setHomeFaqTheme] = useState<'all' | FAQItem['category']>('all');
  const [homeFaqQuery, setHomeFaqQuery] = useState('');

  useGsapScrollReveal(pageRef);

  useDocumentTitle({
    title:
      lang === 'fr'
        ? 'Résidences de prestige, mobilité VIP & conciergerie'
        : 'Prestige residences, VIP mobility & concierge',
    description:
      lang === 'fr'
        ? 'PROLUXIA Cameroun : résidences sélectionnées à Yaoundé et Douala, véhicules avec chauffeur VIP et conciergerie privée sur mesure.'
        : 'PROLUXIA Cameroon: curated residences in Yaoundé and Douala, VIP chauffeur-driven vehicles, and bespoke private concierge.',
    path: '/',
  });

  const featuredResidences = getVisibleResidences();
  const featuredVehicles = getVisibleVehicles().filter((v) => v.featured).slice(0, 4);
  const featuredConcierge = getVisibleConciergeServices().slice(0, 3);
  const generalWaUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  const homeFaqThemes: { key: 'all' | FAQItem['category']; label: string }[] = [
    { key: 'all', label: lang === 'fr' ? 'Essentielles' : 'Key topics' },
    { key: 'residences', label: lang === 'fr' ? 'Résidences' : 'Residences' },
    { key: 'vehicules', label: lang === 'fr' ? 'Chauffeurs VIP' : 'VIP Chauffeurs' },
    { key: 'conciergerie', label: lang === 'fr' ? 'Conciergerie' : 'Concierge' },
  ];

  const homeFaqs = useMemo(() => {
    const q = homeFaqQuery.trim().toLowerCase();
    if (q || homeFaqTheme !== 'all') {
      return faqItems
        .filter((item) => {
          if (homeFaqTheme !== 'all' && item.category !== homeFaqTheme) return false;
          if (q) {
            const hay = `${pick(item.question)} ${pick(item.answer)}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        })
        .slice(0, 6);
    }
    return faqItems.filter((item) => item.showOnHome).slice(0, 6);
  }, [homeFaqQuery, homeFaqTheme, pick]);

  return (
    <div ref={pageRef}>
      {/* Section 1 — Hero animé Three.js + Slide & Ken Burns Zoom */}
      <HeroShowcase />

      {/* Section 2 — Quick Booking */}
      <QuickBookingModule />

      {/* Section 3 — Nos trois univers */}
      <section id="univers" className="mx-auto max-w-[1320px] px-4 py-20 sm:px-8 lg:py-28">
        <div data-gsap-reveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
            {t.home.universesEyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium text-[#141414] sm:text-5xl">
            {t.home.universesTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
            {t.home.universesDesc}
          </p>
        </div>

        <div data-gsap-group="universes" className="mt-12 grid gap-8 lg:grid-cols-3">
          {[
            {
              num: '01',
              title: t.home.universes.residencesTitle,
              desc: t.home.universes.residencesDesc,
              cta: t.home.universes.residencesLink,
              to: '/residences',
              asset: mediaRegistry.residenceNandi,
            },
            {
              num: '02',
              title: t.home.universes.vehiclesTitle,
              desc: t.home.universes.vehiclesDesc,
              cta: t.home.universes.vehiclesLink,
              to: '/vehicules',
              asset: mediaRegistry.vehicleFleet,
            },
            {
              num: '03',
              title: t.home.universes.conciergeTitle,
              desc: t.home.universes.conciergeDesc,
              cta: t.home.universes.conciergeLink,
              to: '/conciergerie',
              asset: mediaRegistry.conciergeTable,
            },
          ].map((u) => (
            <article
              key={u.num}
              data-gsap-item
              className="group flex flex-col border border-[#E8E2D9] bg-[#FFFFFF]"
            >
              <Link to={u.to} className="block overflow-hidden">
                <SafeImage asset={u.asset} aspectClassName="aspect-[4/3]" hoverZoom />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#8C7343]">
                    {u.num}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-medium text-[#141414]">
                    {u.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">{u.desc}</p>
                </div>
                <Link
                  to={u.to}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#141414] uppercase underline-offset-4 transition-colors hover:text-[#8C7343] hover:underline"
                >
                  <span>{u.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 4 — Résidences à découvrir */}
      <section className="border-t border-[#E8E2D9] bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div data-gsap-reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
                {t.home.residencesEyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-[#141414] sm:text-5xl">
                {t.home.residencesTitle}
              </h2>
            </div>
            <Link
              to="/residences"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#141414] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#141414] uppercase whitespace-nowrap transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
            >
              <span>{t.home.residencesAll}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div data-gsap-group="residences" className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {featuredResidences.map((res) => (
              <div key={res.id} data-gsap-item>
                <ResidenceCard residence={res} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4b — Quartiers de prestige */}
      <NeighborhoodGuide />

      {/* Section 5 — Mobilité premium */}
      <section className="border-t border-[#E8E2D9] bg-[#FAF9F6] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div data-gsap-reveal className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
                  {t.home.vehiclesEyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium text-[#141414] sm:text-5xl">
                  {t.home.vehiclesTitle}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#5C5A56]">
                  {t.home.vehiclesDesc}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E8E2D9] pt-6">
                <ul className="divide-y divide-[#E8E2D9]">
                  {featuredVehicles.map((v) => (
                    <li key={v.id}>
                      <Link
                        to={`/vehicules/${v.slug}`}
                        className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#8C7343]"
                      >
                        <div>
                          <span className="block font-display text-xl font-medium text-[#141414]">
                            {v.name}
                          </span>
                          <span className="text-xs text-[#66635E]">
                            {pick(v.categoryLabel)} · {v.seats} {t.common.seats}
                          </span>
                        </div>
                        <span className="text-sm font-semibold tabular-nums text-[#141414] whitespace-nowrap">
                          {formatPrice(v.pricePerDayXAF, lang)}{' '}
                          <span className="text-xs font-normal text-[#66635E]">{t.common.perDay}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    to="/vehicules"
                    className="inline-flex min-h-[46px] items-center gap-2 bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
                  >
                    <span>{t.home.vehiclesAll}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/reservation?type=vehicle"
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#141414] uppercase transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
                  >
                    <span>{t.common.book}</span>
                  </Link>
                </div>
              </div>
            </div>

            <div data-gsap-reveal className="lg:col-span-7">
              <div className="h-full border border-[#E8E2D9] bg-[#FFFFFF] p-3">
                <SafeImage
                  asset={mediaRegistry.vehicleFleet}
                  aspectClassName="aspect-[4/3] lg:h-full lg:min-h-[440px] lg:aspect-auto"
                  showDemoBadge
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Conciergerie éditoriale */}
      <section className="border-t border-[#E8E2D9] bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid items-stretch gap-12 lg:grid-cols-12">
            <div data-gsap-reveal className="order-2 lg:order-1 lg:col-span-6">
              <div className="h-full border border-[#E8E2D9] bg-[#FAF9F6] p-3">
                <SafeImage
                  asset={mediaRegistry.conciergeTable}
                  aspectClassName="aspect-[4/3] lg:h-full lg:min-h-[440px] lg:aspect-auto"
                  showDemoBadge
                />
              </div>
            </div>

            <div data-gsap-reveal className="order-1 flex flex-col justify-between lg:order-2 lg:col-span-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
                  {t.home.conciergeEyebrow}
                </p>
                <h2 className="mt-3 font-display text-3xl font-medium text-[#141414] sm:text-5xl">
                  {t.home.conciergeTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
                  {t.home.conciergeDesc}
                </p>
              </div>

              <div className="mt-8 divide-y divide-[#E8E2D9] border-t border-b border-[#E8E2D9]">
                {featuredConcierge.map((srv) => (
                  <div key={srv.id} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-medium text-[#141414]">
                        <Link
                          to={`/conciergerie/${srv.slug}`}
                          className="transition-colors hover:text-[#8C7343]"
                        >
                          {pick(srv.title)}
                        </Link>
                      </h3>
                      <span className="text-xs font-semibold tracking-wide text-[#8C7343] tabular-nums">
                        {srv.startingPriceXAF
                          ? `${lang === 'fr' ? 'Dès' : 'From'} ${formatPrice(srv.startingPriceXAF, lang)} / ${
                              lang === 'fr' ? 'mois' : 'month'
                            }`
                          : pick(srv.pricingLabel)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C5A56]">
                      {pick(srv.shortDescription)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/conciergerie"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#141414] uppercase transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
                >
                  <span>{t.home.conciergeAll}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — L'expérience Proluxia */}
      <section className="bg-[#141414] py-20 text-[#FAF9F6] lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div data-gsap-reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B59A68] uppercase">
              {t.home.experienceEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#FAF9F6] sm:text-5xl">
              {t.home.experienceTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#E8E2D9]/80">
              {t.home.experienceDesc}
            </p>
          </div>

          <div
            data-gsap-group="pillars"
            className="mt-14 grid gap-8 border-t border-[#FAF9F6]/15 pt-12 md:grid-cols-3"
          >
            {t.home.pillars.map((pillar) => (
              <div key={pillar.num} data-gsap-item className="space-y-3">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#B59A68]">
                  {pillar.num}
                </span>
                <h3 className="font-display text-2xl font-medium text-[#FAF9F6]">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-[#E8E2D9]/75">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8 — Comment réserver ? */}
      <section className="border-t border-[#E8E2D9] bg-[#FAF9F6] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div data-gsap-reveal className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
              {t.home.stepsEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#141414] sm:text-5xl">
              {t.home.stepsTitle}
            </h2>
          </div>

          <div data-gsap-group="steps" className="mt-12 grid gap-8 md:grid-cols-3">
            {t.home.steps.map((step) => (
              <div
                key={step.num}
                data-gsap-item
                className="border border-[#E8E2D9] bg-[#FFFFFF] p-7 sm:p-8"
              >
                <span className="font-display text-3xl font-medium text-[#B59A68]">
                  {step.num}
                </span>
                <h3 className="mt-4 font-display text-2xl font-medium text-[#141414]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9 — Badges de qualité & Carrousel de témoignages */}
      <TestimonialsSection />

      {/* Section 10 — FAQ interactive */}
      <section className="border-t border-[#E8E2D9] bg-[#FAF9F6] py-20 lg:py-28">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
          <div data-gsap-reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
                {t.home.faqEyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium text-[#141414] sm:text-4xl">
                {t.home.faqTitle}
              </h2>
            </div>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#141414] uppercase underline-offset-4 hover:text-[#8C7343] hover:underline"
            >
              <span>{t.home.faqAll}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Home FAQ Filter & Keyword Bar */}
          <div className="mt-8 flex flex-col gap-3 border border-[#E8E2D9] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {homeFaqThemes.map((theme) => {
                const active = homeFaqTheme === theme.key;
                return (
                  <button
                    key={theme.key}
                    type="button"
                    onClick={() => setHomeFaqTheme(theme.key)}
                    aria-pressed={active}
                    className={`min-h-[36px] cursor-pointer px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#141414] text-[#FAF9F6]'
                        : 'border border-[#E8E2D9] bg-[#FAF9F6] text-[#5C5A56] hover:border-[#141414] hover:text-[#141414]'
                    }`}
                  >
                    {theme.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:max-w-[260px]">
              <label htmlFor="home-faq-search" className="sr-only">
                {lang === 'fr' ? 'Filtrer la FAQ par mot-clé' : 'Filter FAQ by keyword'}
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#66635E]"
                aria-hidden="true"
              />
              <input
                id="home-faq-search"
                type="text"
                value={homeFaqQuery}
                onChange={(e) => setHomeFaqQuery(e.target.value)}
                placeholder={lang === 'fr' ? 'Mot-clé (ex. Bastos, vol...)' : 'Keyword (e.g. Bastos, flight...)'}
                className="min-h-[38px] w-full border border-[#E8E2D9] bg-[#FAF9F6] pl-9 pr-8 text-xs text-[#141414] placeholder:text-[#66635E] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none"
              />
              {homeFaqQuery && (
                <button
                  type="button"
                  onClick={() => setHomeFaqQuery('')}
                  aria-label={lang === 'fr' ? 'Effacer' : 'Clear'}
                  className="absolute right-1.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center text-[#66635E] hover:text-[#141414]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 bg-[#FFFFFF] px-5 sm:px-7">
            {homeFaqs.length > 0 ? (
              <AccordionList items={homeFaqs} showCategoryLabel />
            ) : (
              <div className="py-10 text-center">
                <p className="text-sm text-[#5C5A56]">
                  {lang === 'fr'
                    ? 'Aucune question ne correspond à ce filtre.'
                    : 'No questions match this filter.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setHomeFaqTheme('all');
                    setHomeFaqQuery('');
                  }}
                  className="mt-3 cursor-pointer text-xs font-semibold tracking-wider text-[#8C7343] uppercase underline underline-offset-4"
                >
                  {t.common.resetFilters}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 11 — Appel à l'action final */}
      <section className="border-t border-[#E8E2D9] bg-[#E8E2D9]/45 py-20 lg:py-24">
        <div data-gsap-reveal className="mx-auto max-w-[920px] px-4 text-center sm:px-8">
          <h2 className="font-display text-3xl font-medium text-[#141414] sm:text-5xl">
            {t.home.finalCtaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5C5A56]">
            {t.home.finalCtaSubtitle}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#141414] px-8 py-3.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>{t.home.finalCtaButton}</span>
            </a>
            <Link
              to="/reservation"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#141414] px-8 py-3.5 text-xs font-semibold tracking-wider text-[#141414] uppercase transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.book}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
