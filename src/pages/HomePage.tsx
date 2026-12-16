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
import { journalArticles } from '../data/journal';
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
    <div ref={pageRef} className="bg-[#FFFFFF] text-[#0B0B0B]">
      {/* 1. Full-Viewport Quintessentially Cinematic Hero */}
      <HeroShowcase />

      {/* 2. Pure White Editorial Manifesto */}
      <section className="bg-[#FFFFFF] pt-24 pb-14 sm:pt-32 sm:pb-16">
        <div data-gsap-reveal className="mx-auto max-w-3xl px-4 text-center sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#856B3A] uppercase">
            {t.home.universesEyebrow}
          </p>
          <h2 className="mt-5 font-display text-4xl leading-[1.08] font-light text-[#0B0B0B] sm:text-5xl lg:text-[3.5rem]">
            {lang === 'fr' ? (
              <>
                Une demande. <em className="italic font-light">Un seul interlocuteur.</em>
              </>
            ) : (
              <>
                One request. <em className="italic font-light">A single point of contact.</em>
              </>
            )}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#4A4A48]">
            {t.home.universesDesc}
          </p>
        </div>
      </section>

      <QuickBookingModule />

      {/* 3. Quintessentially Edge-to-Edge Dual Membership Split — Private & Corporate */}
      <section id="univers" className="border-t border-[#E5E3DD]">
        <div data-gsap-group="membership-split" className="grid lg:grid-cols-2">
          <article
            data-gsap-item
            className="flex flex-col justify-between bg-[#F5F4F0] px-6 py-16 sm:px-12 sm:py-24 lg:px-16 xl:px-24"
          >
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#856B3A] uppercase">
                {lang === 'fr' ? '01 · Adhésion Privée' : '01 · Private Membership'}
              </p>
              <h2 className="mt-5 font-display text-3xl leading-[1.1] font-light text-[#0B0B0B] sm:text-5xl">
                {lang === 'fr' ? (
                  <>
                    Accompagnement <em className="italic font-light">sur mesure</em>
                  </>
                ) : (
                  <>
                    Bespoke <em className="italic font-light">private stewardship</em>
                  </>
                )}
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#4A4A48] sm:text-base">
                {lang === 'fr'
                  ? 'Un interlocuteur dédié pour vos séjours à Yaoundé, Douala et Kribi : résidences auditées, intendance quotidienne dès 250 000 FCFA / mois et accueil aéroport.'
                  : 'A dedicated coordinator for your stays in Yaoundé, Douala, and Kribi: audited residences, daily stewardship from 250,000 XAF / month, and airport arrival.'}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#E5E3DD] pt-7">
              <Link
                to="/adhesion"
                className="inline-flex min-h-[46px] items-center gap-3 border border-[#0B0B0B] bg-transparent px-7 py-3 text-[11px] font-medium tracking-[0.2em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#0B0B0B] hover:text-[#FFFFFF]"
              >
                <span>{lang === 'fr' ? 'Découvrir l’adhésion' : 'Become a Member'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="text-[11px] font-medium tracking-[0.18em] text-[#0B0B0B] uppercase underline underline-offset-4 hover:text-[#856B3A]"
              >
                {t.nav.services}
              </Link>
            </div>
          </article>

          <article
            data-gsap-item
            className="flex flex-col justify-between bg-[#0B0B0B] px-6 py-16 text-[#FFFFFF] sm:px-12 sm:py-24 lg:px-16 xl:px-24"
          >
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#B89B5E] uppercase">
                {lang === 'fr' ? '02 · Corporate & Marque blanche' : '02 · Corporate Membership'}
              </p>
              <h2 className="mt-5 font-display text-3xl leading-[1.1] font-light text-[#FFFFFF] sm:text-5xl">
                {lang === 'fr' ? (
                  <>
                    Délégations, ambassades <em className="italic font-light">&amp; partenaires</em>
                  </>
                ) : (
                  <>
                    Corporate, embassies <em className="italic font-light">&amp; partners</em>
                  </>
                )}
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#FFFFFF]/75 sm:text-base">
                {lang === 'fr'
                  ? 'Coordination multi-véhicules, résidences pour dirigeants, facturation entreprise et prestations discrètes en marque blanche avec espace partenaire B2B.'
                  : 'Multi-vehicle protocol deployment, executive housing, corporate billing, and discreet white-label delivery backed by a dedicated B2B portal.'}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#FFFFFF]/15 pt-7">
              <Link
                to="/corporate"
                className="inline-flex min-h-[46px] items-center gap-3 border border-[#FFFFFF] px-7 py-3 text-[11px] font-medium tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
              >
                <span>{lang === 'fr' ? 'Programme Corporate' : 'Corporate Program'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/connexion"
                className="text-[11px] font-medium tracking-[0.18em] text-[#B89B5E] uppercase underline underline-offset-4 hover:text-[#FFFFFF]"
              >
                {lang === 'fr' ? 'Portail Partenaire' : 'Partner Portal'}
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 3b. Quintessentially Three-Pillar Visual Triptych */}
      <section className="bg-[#FFFFFF] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
          <div data-gsap-group="universes" className="grid gap-10 lg:grid-cols-3">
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
              <article key={u.num} data-gsap-item className="group flex flex-col">
                <Link to={u.to} className="block overflow-hidden">
                  <SafeImage asset={u.asset} aspectClassName="aspect-[4/5]" hoverZoom />
                </Link>
                <div className="flex flex-1 flex-col justify-between border-b border-[#E5E3DD] pt-7 pb-8">
                  <div>
                    <span className="text-[11px] font-medium tracking-[0.24em] text-[#856B3A] uppercase">
                      {u.num}
                    </span>
                    <h3 className="mt-2 font-display text-3xl font-light text-[#0B0B0B]">
                      {u.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A4A48]">{u.desc}</p>
                  </div>
                  <Link
                    to={u.to}
                    className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[#0B0B0B] uppercase underline-offset-4 transition-colors hover:text-[#856B3A] hover:underline"
                  >
                    <span>{u.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Estates · Résidences de prestige */}
      <section className="border-t border-[#E5E3DD] bg-[#F5F4F0] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
          <div data-gsap-reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#856B3A] uppercase">
                Estates · {t.home.residencesEyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-light text-[#0B0B0B] sm:text-5xl">
                {t.home.residencesTitle}
              </h2>
            </div>
            <Link
              to="/residences"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#0B0B0B] px-7 py-2.5 text-[11px] font-medium tracking-[0.2em] text-[#0B0B0B] uppercase whitespace-nowrap transition-colors hover:bg-[#0B0B0B] hover:text-[#FFFFFF]"
            >
              <span>{t.home.residencesAll}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div data-gsap-group="residences" className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {featuredResidences.map((res) => (
              <div key={res.id} data-gsap-item>
                <ResidenceCard residence={res} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4b. Quartiers de prestige (Bastos, Golf, Bonapriso, Akwa) */}
      <NeighborhoodGuide />

      {/* 5. Edge-to-Edge Dark Editorial Split — Travel & VIP Chauffeur Fleet */}
      <section className="bg-[#0B0B0B] text-[#FFFFFF]">
        <div className="grid items-stretch lg:grid-cols-12">
          <div
            data-gsap-reveal
            className="flex flex-col justify-between px-6 py-20 sm:px-12 sm:py-24 lg:col-span-5 lg:px-16 xl:px-20"
          >
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#B89B5E] uppercase">
                Travel &amp; {t.home.vehiclesEyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl leading-[1.08] font-light text-[#FFFFFF] sm:text-5xl">
                {lang === 'fr' ? (
                  <>
                    L’art de <em className="italic font-light">voyager autrement</em>
                  </>
                ) : (
                  <>
                    The art of <em className="italic font-light">traveling well</em>
                  </>
                )}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#FFFFFF]/75">
                {t.home.vehiclesDesc}
              </p>
            </div>

            <div className="mt-10 border-t border-[#FFFFFF]/15 pt-4">
              <ul className="divide-y divide-[#FFFFFF]/12">
                {featuredVehicles.map((v) => (
                  <li key={v.id}>
                    <Link
                      to={`/vehicules/${v.slug}`}
                      className="flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#B89B5E]"
                    >
                      <div>
                        <span className="block font-display text-xl font-normal text-[#FFFFFF]">
                          {v.name}
                        </span>
                        <span className="text-xs text-[#FFFFFF]/60">
                          {pick(v.categoryLabel)} · {v.seats} {t.common.seats}
                        </span>
                      </div>
                      <span className="text-sm font-medium tabular-nums text-[#FFFFFF] whitespace-nowrap">
                        {formatPrice(v.pricePerDayXAF, lang)}{' '}
                        <span className="text-xs font-normal text-[#FFFFFF]/55">{t.common.perDay}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link
                  to="/vehicules"
                  className="inline-flex min-h-[46px] items-center gap-3 border border-[#FFFFFF] bg-transparent px-7 py-3 text-[11px] font-medium tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
                >
                  <span>{t.home.vehiclesAll}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/voyages"
                  className="text-[11px] font-medium tracking-[0.18em] text-[#B89B5E] uppercase underline underline-offset-4 hover:text-[#FFFFFF]"
                >
                  {t.nav.travel}
                </Link>
              </div>
            </div>
          </div>

          <div data-gsap-reveal className="lg:col-span-7">
            <SafeImage
              asset={mediaRegistry.vehicleFleet}
              aspectClassName="aspect-[4/3] lg:h-full lg:min-h-[620px] lg:aspect-auto"
              showDemoBadge
            />
          </div>
        </div>
      </section>

      {/* 6. Edge-to-Edge Alabaster Split — Private Concierge & Prestige Events */}
      <section className="border-t border-[#E5E3DD] bg-[#F5F4F0]">
        <div className="grid items-stretch lg:grid-cols-12">
          <div data-gsap-reveal className="order-2 lg:order-1 lg:col-span-6">
            <SafeImage
              asset={mediaRegistry.conciergeTable}
              aspectClassName="aspect-[4/3] lg:h-full lg:min-h-[620px] lg:aspect-auto"
              showDemoBadge
            />
          </div>

          <div
            data-gsap-reveal
            className="order-1 flex flex-col justify-between px-6 py-20 sm:px-12 sm:py-24 lg:order-2 lg:col-span-6 lg:px-16 xl:px-20"
          >
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#856B3A] uppercase">
                {t.home.conciergeEyebrow}
              </p>
              <h2 className="mt-4 font-display text-3xl leading-[1.08] font-light text-[#0B0B0B] sm:text-5xl">
                {t.home.conciergeTitle}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4A4A48]">
                {t.home.conciergeDesc}
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#E5E3DD] border-t border-b border-[#E5E3DD]">
              {featuredConcierge.map((srv) => (
                <div key={srv.id} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-normal text-[#0B0B0B]">
                      <Link
                        to={`/conciergerie/${srv.slug}`}
                        className="transition-colors hover:text-[#856B3A]"
                      >
                        {pick(srv.title)}
                      </Link>
                    </h3>
                    <span className="text-xs font-medium tracking-wide text-[#856B3A] tabular-nums">
                      {srv.startingPriceXAF
                        ? `${lang === 'fr' ? 'Dès' : 'From'} ${formatPrice(srv.startingPriceXAF, lang)} / ${
                            lang === 'fr' ? 'mois' : 'month'
                          }`
                        : pick(srv.pricingLabel)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4A48]">
                    {pick(srv.shortDescription)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                to="/conciergerie"
                className="inline-flex min-h-[46px] items-center gap-3 border border-[#0B0B0B] bg-transparent px-7 py-3 text-[11px] font-medium tracking-[0.2em] text-[#0B0B0B] uppercase transition-colors hover:bg-[#0B0B0B] hover:text-[#FFFFFF]"
              >
                <span>{t.home.conciergeAll}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/evenements"
                className="text-[11px] font-medium tracking-[0.18em] text-[#0B0B0B] uppercase underline underline-offset-4 hover:text-[#856B3A]"
              >
                {t.nav.events}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NOTED. — Quintessentially Editorial Journal Preview */}
      <section className="border-t border-[#E5E3DD] bg-[#FFFFFF] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
          <div data-gsap-reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#856B3A] uppercase">
                Noted · {t.nav.journal}
              </p>
              <h2 className="mt-3 font-display text-3xl font-light text-[#0B0B0B] sm:text-5xl">
                {lang === 'fr' ? (
                  <>
                    Notes éditoriales <em className="italic font-light">&amp; art de recevoir</em>
                  </>
                ) : (
                  <>
                    Editorial briefs <em className="italic font-light">&amp; hospitality</em>
                  </>
                )}
              </h2>
            </div>
            <Link
              to="/journal"
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#0B0B0B] px-7 py-2.5 text-[11px] font-medium tracking-[0.2em] text-[#0B0B0B] uppercase whitespace-nowrap transition-colors hover:bg-[#0B0B0B] hover:text-[#FFFFFF]"
            >
              <span>{lang === 'fr' ? 'Lire le Journal' : 'Explore Noted'}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div data-gsap-group="noted" className="mt-14 grid gap-10 md:grid-cols-3">
            {journalArticles.map((article) => (
              <article
                key={article.id}
                data-gsap-item
                className="group flex flex-col justify-between border-b border-[#E5E3DD] pb-8"
              >
                <div>
                  <Link to={`/journal/${article.slug}`} className="block overflow-hidden">
                    <SafeImage asset={article.media} aspectClassName="aspect-[4/5]" hoverZoom />
                  </Link>
                  <div className="mt-6 flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#856B3A] uppercase">
                    <span>{pick(article.categoryLabel)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#666460]">{pick(article.readTime)}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-light text-[#0B0B0B]">
                    <Link
                      to={`/journal/${article.slug}`}
                      className="transition-colors hover:text-[#856B3A]"
                    >
                      {pick(article.title)}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4A48]">
                    {pick(article.excerpt)}
                  </p>
                </div>
                <Link
                  to={`/journal/${article.slug}`}
                  className="mt-6 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[#0B0B0B] uppercase underline-offset-4 hover:text-[#856B3A] hover:underline"
                >
                  <span>{lang === 'fr' ? 'Lire l’article' : 'Read brief'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Standards vérifiés & Carrousel de témoignages */}
      <TestimonialsSection />

      {/* 9. Comment réserver ? — Open Hairline Editorial Steps */}
      <section className="border-t border-[#E5E3DD] bg-[#F5F4F0] py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10">
          <div data-gsap-reveal className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#856B3A] uppercase">
              {t.home.stepsEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-light text-[#0B0B0B] sm:text-5xl">
              {t.home.stepsTitle}
            </h2>
          </div>

          <div data-gsap-group="steps" className="mt-14 grid gap-10 md:grid-cols-3">
            {t.home.steps.map((step) => (
              <div
                key={step.num}
                data-gsap-item
                className="border-t border-[#0B0B0B] pt-7"
              >
                <span className="font-display text-4xl font-light text-[#856B3A]">
                  {step.num}
                </span>
                <h3 className="mt-4 font-display text-2xl font-normal text-[#0B0B0B]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4A48]">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Interactive FAQ */}
      <section className="border-t border-[#E5E3DD] bg-[#FFFFFF] py-24 lg:py-32">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
          <div data-gsap-reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#856B3A] uppercase">
                {t.home.faqEyebrow}
              </p>
              <h2 className="mt-3 font-display text-3xl font-light text-[#0B0B0B] sm:text-4xl">
                {t.home.faqTitle}
              </h2>
            </div>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[#0B0B0B] uppercase underline-offset-4 hover:text-[#856B3A] hover:underline"
            >
              <span>{t.home.faqAll}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 flex flex-col gap-4 border-y border-[#E5E3DD] py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {homeFaqThemes.map((theme) => {
                const active = homeFaqTheme === theme.key;
                return (
                  <button
                    key={theme.key}
                    type="button"
                    onClick={() => setHomeFaqTheme(theme.key)}
                    aria-pressed={active}
                    className={`min-h-[36px] cursor-pointer px-4 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#0B0B0B] text-[#FFFFFF]'
                        : 'text-[#4A4A48] hover:text-[#0B0B0B]'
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
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#666460]"
                aria-hidden="true"
              />
              <input
                id="home-faq-search"
                type="text"
                value={homeFaqQuery}
                onChange={(e) => setHomeFaqQuery(e.target.value)}
                placeholder={lang === 'fr' ? 'Mot-clé (ex. Bastos, vol...)' : 'Keyword (e.g. Bastos, flight...)'}
                className="min-h-[38px] w-full border-b border-[#E5E3DD] bg-transparent pl-9 pr-8 text-xs text-[#0B0B0B] placeholder:text-[#666460] focus:border-[#0B0B0B] focus:outline-none"
              />
              {homeFaqQuery && (
                <button
                  type="button"
                  onClick={() => setHomeFaqQuery('')}
                  aria-label={lang === 'fr' ? 'Effacer' : 'Clear'}
                  className="absolute right-1.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center text-[#666460] hover:text-[#0B0B0B]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 bg-[#FFFFFF]">
            {homeFaqs.length > 0 ? (
              <AccordionList items={homeFaqs} showCategoryLabel />
            ) : (
              <div className="border-b border-[#E5E3DD] py-10 text-center">
                <p className="text-sm text-[#4A4A48]">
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
                  className="mt-3 cursor-pointer text-xs font-medium tracking-wider text-[#856B3A] uppercase underline underline-offset-4"
                >
                  {t.common.resetFilters}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 11. Closing Dark Editorial Gateway */}
      <section className="bg-[#0B0B0B] py-24 text-[#FFFFFF] lg:py-32">
        <div data-gsap-reveal className="mx-auto max-w-[920px] px-4 text-center sm:px-8">
          <p className="text-[11px] font-medium tracking-[0.28em] text-[#B89B5E] uppercase">
            PROLUXIA · Cameroun
          </p>
          <h2 className="mt-5 font-display text-3xl font-light text-[#FFFFFF] sm:text-5xl">
            {t.home.finalCtaTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#FFFFFF]/75">
            {t.home.finalCtaSubtitle}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-3 border border-[#FFFFFF] bg-transparent px-9 py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>{t.home.finalCtaButton}</span>
            </a>
            <Link
              to="/reservation"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border-b border-[#FFFFFF]/35 pb-1 text-[11px] font-medium tracking-[0.2em] text-[#FFFFFF] uppercase transition-colors hover:border-[#B89B5E] hover:text-[#B89B5E]"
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
