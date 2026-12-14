import { useMemo, useState } from 'react';
import { ConciergeCard } from '../components/cards/ConciergeCard';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CurrencySelector } from '../components/ui/CurrencySelector';
import { getVisibleConciergeServices } from '../data/concierge';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import type { ConciergeCategory } from '../types';

export function ConciergePage() {
  const { lang, t } = useLanguage();
  const services = useMemo(() => getVisibleConciergeServices(), []);
  const [selectedCategory, setSelectedCategory] = useState<'all' | ConciergeCategory>('all');

  useDocumentTitle({
    title: lang === 'fr' ? 'Conciergerie privée & protocole VIP' : 'Private concierge & VIP protocol',
    description:
      lang === 'fr'
        ? 'Intendance quotidienne, accueil aéroport VIP, transferts privés, cortèges officiels et événements de prestige au Cameroun.'
        : 'Daily stewardship, VIP airport welcome, private transfers, official convoys, and prestige events in Cameroon.',
    path: '/conciergerie',
  });

  const categories: { key: 'all' | ConciergeCategory; label: string }[] = [
    { key: 'all', label: lang === 'fr' ? 'Toutes les prestations' : 'All services' },
    { key: 'intendance', label: lang === 'fr' ? 'Intendance & Résidence' : 'Stewardship & Residence' },
    { key: 'aeroport', label: lang === 'fr' ? 'Aéroport & Protocole' : 'Airport & Protocol' },
    { key: 'protocole', label: lang === 'fr' ? 'Délégations & Événements' : 'Delegations & Events' },
  ];

  const filtered =
    selectedCategory === 'all'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[{ label: t.common.breadcrumbHome, to: '/' }, { label: t.nav.concierge }]}
      />

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
            Yaoundé · Douala · Kribi
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
            {lang === 'fr' ? 'Conciergerie & services personnalisés' : 'Concierge & bespoke services'}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
            {lang === 'fr'
              ? 'Un point de contact unique pour coordonner vos arrivées aéroportuaires, votre intendance quotidienne, vos cortèges officiels et vos événements privés.'
              : 'A single point of contact coordinating airport arrivals, daily stewardship, official convoys, and private events.'}
          </p>
        </div>

        <CurrencySelector showRateHint />
      </div>

      {/* Category tabs */}
      <div
        role="tablist"
        aria-label={lang === 'fr' ? 'Catégories de conciergerie' : 'Concierge categories'}
        className="mt-10 flex flex-wrap gap-2 border-b border-[#E8E2D9] pb-4"
      >
        {categories.map((cat) => {
          const active = selectedCategory === cat.key;
          return (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat.key)}
              className={`min-h-[42px] cursor-pointer px-4 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#141414] text-[#FAF9F6]'
                  : 'border border-[#E8E2D9] bg-[#FFFFFF] text-[#5C5A56] hover:border-[#141414] hover:text-[#141414]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((srv) => (
          <ConciergeCard key={srv.id} service={srv} />
        ))}
      </div>
    </div>
  );
}
