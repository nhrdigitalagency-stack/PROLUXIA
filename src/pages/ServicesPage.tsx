import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CurrencySelector } from '../components/ui/CurrencySelector';
import { SafeImage } from '../components/ui/SafeImage';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { siteConfig } from '../config/site';
import { getVisibleConciergeServices } from '../data/concierge';
import { mediaRegistry } from '../data/media';
import { getVisibleResidences } from '../data/residences';
import { getVisibleVehicles } from '../data/vehicles';
import { useCurrency } from '../hooks/useCurrency';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';

export function ServicesPage() {
  const { lang, pick, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const [activeCategory, setActiveCategory] = useState<'all' | 'stays' | 'mobility' | 'concierge'>('all');

  useDocumentTitle({
    title: lang === 'fr' ? 'Nos services — PROLUXIA Cameroun' : 'Our Services — PROLUXIA Cameroon',
    description:
      lang === 'fr'
        ? 'Panorama complet des services PROLUXIA au Cameroun : résidences sélectionnées, véhicules avec chauffeur VIP, accueil aéroport et conciergerie privée.'
        : 'Complete overview of PROLUXIA services in Cameroon: curated residences, VIP chauffeur mobility, airport welcome, and private concierge.',
    path: '/services',
  });

  const residences = getVisibleResidences();
  const vehicles = getVisibleVehicles();
  const conciergeList = getVisibleConciergeServices();

  const pillars = [
    {
      id: 'stays',
      category: 'stays' as const,
      eyebrow: lang === 'fr' ? '01 · Hébergement' : '01 · Stays',
      title: lang === 'fr' ? 'Résidences & Villas sélectionnées' : 'Curated Residences & Villas',
      desc:
        lang === 'fr'
          ? `${residences.length} adresses vérifiées à Yaoundé (Bastos, Golf) et Douala (Bonapriso, Akwa), adaptées aux séjours d'affaires et privés.`
          : `${residences.length} verified addresses in Yaoundé (Bastos, Golf) and Douala (Bonapriso, Akwa), tailored for executive and private stays.`,
      priceHint:
        lang === 'fr'
          ? `À partir de ${formatPrice(87000, lang)} ${t.common.perNight}`
          : `From ${formatPrice(87000, lang)} ${t.common.perNight}`,
      to: '/residences',
      cta: lang === 'fr' ? 'Explorer les résidences' : 'Explore residences',
      media: mediaRegistry.residenceNandi,
    },
    {
      id: 'mobility',
      category: 'mobility' as const,
      eyebrow: lang === 'fr' ? '02 · Mobilité VIP' : '02 · VIP Mobility',
      title: lang === 'fr' ? 'Véhicules avec chauffeur inclus' : 'Chauffeur-Driven Fleet',
      desc:
        lang === 'fr'
          ? `${vehicles.length} modèles Mercedes-Benz et Toyota mis à disposition exclusivement avec chauffeur PROLUXIA formé au protocole.`
          : `${vehicles.length} Mercedes-Benz and Toyota models provided exclusively with protocol-trained PROLUXIA chauffeurs.`,
      priceHint:
        lang === 'fr'
          ? `À partir de ${formatPrice(100000, lang)} ${t.common.perDay}`
          : `From ${formatPrice(100000, lang)} ${t.common.perDay}`,
      to: '/vehicules',
      cta: lang === 'fr' ? 'Découvrir la flotte' : 'View the fleet',
      media: mediaRegistry.vehicleFleet,
    },
    {
      id: 'concierge',
      category: 'concierge' as const,
      eyebrow: lang === 'fr' ? '03 · Conciergerie' : '03 · Concierge',
      title: lang === 'fr' ? 'Intendance, Aéroport & Événements' : 'Stewardship, Airport & Events',
      desc:
        lang === 'fr'
          ? `${conciergeList.length} prestations dédiées : intendance résidentielle, accueil passerelle Nsimalen & Douala, transferts, cortèges et galas.`
          : `${conciergeList.length} tailored services: residential stewardship, Nsimalen & Douala airport welcome, transfers, convoys, and prestige events.`,
      priceHint: lang === 'fr' ? 'Intendance dès 250 000 FCFA / mois ou sur devis' : 'From 250,000 XAF / month or on quote',
      to: '/conciergerie',
      cta: lang === 'fr' ? 'Voir la conciergerie' : 'Explore concierge',
      media: mediaRegistry.conciergeTable,
    },
  ];

  const visiblePillars = pillars.filter(
    (p) => activeCategory === 'all' || p.category === activeCategory
  );

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: lang === 'fr' ? 'Services' : 'Services' },
        ]}
      />

      <div className="flex flex-col justify-between gap-6 border-b border-[#E8E2D9] pb-10 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
            Yaoundé · Douala · Kribi
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
            {lang === 'fr'
              ? 'Tous les services PROLUXIA Cameroun'
              : 'All PROLUXIA Cameroon Services'}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
            {lang === 'fr'
              ? 'Une architecture complète de prestations pensées pour les dirigeants, diplomates, organisations internationales, voyageurs privés et partenaires.'
              : 'A complete suite of services tailored for executives, diplomats, international organizations, private travelers, and B2B partners.'}
          </p>
        </div>

        <CurrencySelector compact showRateHint />
      </div>

      {/* Category Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {(
          [
            { key: 'all', label: lang === 'fr' ? 'Tous les univers' : 'All pillars' },
            { key: 'stays', label: lang === 'fr' ? 'Résidences' : 'Residences' },
            { key: 'mobility', label: lang === 'fr' ? 'Véhicules VIP' : 'VIP Vehicles' },
            { key: 'concierge', label: lang === 'fr' ? 'Conciergerie & Protocole' : 'Concierge & Protocol' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveCategory(tab.key)}
            className={`min-h-[40px] cursor-pointer border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
              activeCategory === tab.key
                ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]'
                : 'border-[#E8E2D9] bg-[#FFFFFF] text-[#5C5A56] hover:border-[#B59A68] hover:text-[#141414]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main 3 Pillars */}
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        {visiblePillars.map((pillar) => (
          <article
            key={pillar.id}
            className="flex flex-col border border-[#E8E2D9] bg-[#FFFFFF] transition-colors hover:border-[#B59A68]"
          >
            <Link to={pillar.to} className="group block">
              <SafeImage
                asset={pillar.media}
                aspectClassName="aspect-[16/10]"
                hoverZoom
                showDemoBadge
              />
            </Link>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#8C7343] uppercase">
                  {pillar.eyebrow}
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium text-[#141414]">
                  {pillar.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">{pillar.desc}</p>
              </div>

              <div className="mt-6 space-y-4 border-t border-[#E8E2D9] pt-4">
                <p className="text-xs font-semibold text-[#141414] tabular-nums">{pillar.priceHint}</p>
                <Link
                  to={pillar.to}
                  className="inline-flex min-h-[44px] w-full items-center justify-between bg-[#141414] px-5 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
                >
                  <span>{pillar.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Detailed Concierge Matrix */}
      {(activeCategory === 'all' || activeCategory === 'concierge') && (
        <section className="mt-16 border-t border-[#E8E2D9] pt-12">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8C7343] uppercase">
            {lang === 'fr' ? 'Prestations spécialisées' : 'Specialized services'}
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium text-[#141414]">
            {lang === 'fr'
              ? 'Conciergerie, accueil aéroport & protocole sur devis'
              : 'Concierge, airport welcome & protocol on quote'}
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {conciergeList.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between border border-[#E8E2D9] bg-[#FFFFFF] p-6"
              >
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#8C7343] uppercase">
                    {pick(service.categoryLabel)}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#141414]">
                    {pick(service.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5A56]">
                    {pick(service.shortDescription)}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#E8E2D9] pt-4">
                  <span className="text-xs font-semibold text-[#141414]">
                    {service.startingPriceXAF
                      ? `${lang === 'fr' ? 'Dès' : 'From'} ${formatPrice(service.startingPriceXAF, lang)} / ${
                          lang === 'fr' ? 'mois' : 'mo'
                        }`
                      : pick(service.pricingLabel)}
                  </span>
                  <Link
                    to={`/conciergerie/${service.slug}`}
                    className="text-xs font-semibold tracking-wider text-[#8C7343] uppercase hover:text-[#141414]"
                  >
                    {t.common.learnMore} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* B2B White-Label Partnership Band (PDF Authentic Offer) */}
      <section className="mt-16 border border-[#141414] bg-[#141414] p-8 text-[#FAF9F6] sm:p-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B59A68] uppercase">
              {lang === 'fr' ? 'Offre Entreprises & Partenaires' : 'Corporate & Partner Program'}
            </p>
            <h2 className="font-display text-3xl font-medium">
              {lang === 'fr'
                ? 'Service en marque blanche & accompagnement de délégations'
                : 'White-label coordination & executive delegation support'}
            </h2>
            <p className="text-sm leading-relaxed text-[#E8E2D9]/85">
              {lang === 'fr'
                ? 'PROLUXIA accompagne agences, hôtels partenaires et directions générales avec une prestation discrète en marque blanche ou via un accès espace partenaire dédié.'
                : 'PROLUXIA supports partner agencies, hotels, and corporate teams with discreet white-label delivery and a dedicated partner portal.'}
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4">
            <a
              href={buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#B59A68] px-5 py-3 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#C6AC7A]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{siteConfig.contact.whatsappDisplay}</span>
            </a>
            <Link
              to="/connexion"
              className="inline-flex min-h-[44px] items-center justify-center border border-[#FAF9F6]/30 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:border-[#B59A68] hover:text-[#B59A68]"
            >
              {lang === 'fr' ? 'Accès Partenaire B2B' : 'Partner B2B Portal'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
