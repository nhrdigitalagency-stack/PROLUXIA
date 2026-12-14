import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { AccordionList } from '../components/ui/Accordion';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { faqItems } from '../data/faq';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';
import type { FAQItem } from '../types';

export function FaqPage() {
  const { lang, pick, t } = useLanguage();
  const [category, setCategory] = useState<'all' | FAQItem['category']>('all');
  const [search, setSearch] = useState('');

  useDocumentTitle({
    title: lang === 'fr' ? 'Questions fréquentes (FAQ)' : 'Frequently Asked Questions',
    description:
      lang === 'fr'
        ? 'Réponses aux questions courantes sur les résidences, chauffeurs VIP, conciergerie et réservations PROLUXIA.'
        : 'Answers to common questions about PROLUXIA residences, VIP chauffeurs, concierge, and bookings.',
    path: '/faq',
  });

  const categories: { key: 'all' | FAQItem['category']; label: string }[] = [
    { key: 'all', label: lang === 'fr' ? 'Toutes' : 'All' },
    { key: 'residences', label: lang === 'fr' ? 'Résidences' : 'Residences' },
    { key: 'vehicules', label: lang === 'fr' ? 'Chauffeurs VIP' : 'VIP Chauffeurs' },
    { key: 'conciergerie', label: lang === 'fr' ? 'Conciergerie' : 'Concierge' },
    { key: 'reservation', label: lang === 'fr' ? 'Réservation' : 'Booking' },
    { key: 'general', label: lang === 'fr' ? 'Informations générales' : 'General' },
  ];

  const popularKeywords = useMemo(
    () =>
      lang === 'fr'
        ? ['Bastos', 'Bonapriso', 'Nsimalen', 'Chauffeur VIP', 'Euros', 'WhatsApp', 'Devis']
        : ['Bastos', 'Bonapriso', 'Nsimalen', 'VIP Chauffeur', 'Euros', 'WhatsApp', 'Quote'],
    [lang]
  );

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = { all: faqItems.length };
    for (const item of faqItems) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faqItems.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (q) {
        const hay = `${pick(item.question)} ${pick(item.answer)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [category, search, pick]);

  const waUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  return (
    <div className="mx-auto max-w-[1040px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[{ label: t.common.breadcrumbHome, to: '/' }, { label: t.nav.faq }]}
      />

      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
          {lang === 'fr' ? 'Centre d’assistance PROLUXIA' : 'PROLUXIA Help Desk'}
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
          {lang === 'fr' ? 'Questions fréquentes' : 'Frequently asked questions'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
          {lang === 'fr'
            ? 'Recherchez par mot-clé ou filtrez par thématique : résidences, chauffeurs VIP, conciergerie et modalités de réservation.'
            : 'Search by keyword or filter by topic: residences, VIP chauffeurs, concierge, and booking terms.'}
        </p>
      </div>

      {/* Search, Quick Keywords & Thematic filters */}
      <div className="mt-10 space-y-5 border border-[#E8E2D9] bg-[#FFFFFF] p-5 sm:p-7">
        <div className="relative">
          <label htmlFor="faq-search" className="sr-only">
            {lang === 'fr' ? 'Rechercher une question par mot-clé' : 'Search a question by keyword'}
          </label>
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66635E]"
            aria-hidden="true"
          />
          <input
            id="faq-search"
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              lang === 'fr'
                ? 'Ex. : Bastos, aéroport Nsimalen, chauffeur, devis, Euros...'
                : 'E.g., Bastos, Nsimalen airport, chauffeur, quote, Euros...'
            }
            className="min-h-[46px] w-full border border-[#E8E2D9] bg-[#FAF9F6] pl-10 pr-11 text-sm text-[#141414] placeholder:text-[#66635E] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label={lang === 'fr' ? 'Effacer la recherche' : 'Clear search'}
              className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center text-[#66635E] hover:text-[#141414]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Popular keyword shortcuts */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-semibold tracking-[0.14em] text-[#66635E] uppercase">
            {lang === 'fr' ? 'Mots-clés fréquents :' : 'Popular keywords:'}
          </span>
          {popularKeywords.map((kw) => {
            const isSelected = search.toLowerCase() === kw.toLowerCase();
            return (
              <button
                key={kw}
                type="button"
                onClick={() => setSearch(isSelected ? '' : kw)}
                className={`cursor-pointer border px-2.5 py-1 text-xs transition-colors ${
                  isSelected
                    ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]'
                    : 'border-[#E8E2D9] bg-[#FAF9F6] text-[#5C5A56] hover:border-[#8C7343] hover:text-[#141414]'
                }`}
              >
                {kw}
              </button>
            );
          })}
        </div>

        {/* Thematic filters */}
        <div
          role="group"
          aria-label={lang === 'fr' ? 'Filtrer par thématique' : 'Filter by topic'}
          className="flex flex-wrap gap-2 border-t border-[#E8E2D9] pt-4"
        >
          {categories.map((cat) => {
            const active = category === cat.key;
            const count = countsByCategory[cat.key] ?? 0;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategory(cat.key)}
                aria-pressed={active}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-[#141414] text-[#FAF9F6]'
                    : 'border border-[#E8E2D9] bg-[#FAF9F6] text-[#5C5A56] hover:border-[#141414] hover:text-[#141414]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`tabular-nums text-[11px] ${
                    active ? 'text-[#B59A68]' : 'text-[#8C7343]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#66635E]">
          <span className="tabular-nums">
            {filtered.length}{' '}
            {lang === 'fr'
              ? filtered.length > 1
                ? 'réponses trouvées'
                : 'réponse trouvée'
              : filtered.length === 1
                ? 'answer found'
                : 'answers found'}
          </span>
          {(category !== 'all' || search.trim() !== '') && (
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearch('');
              }}
              className="cursor-pointer font-semibold text-[#8C7343] underline underline-offset-4 hover:text-[#141414]"
            >
              {t.common.resetFilters}
            </button>
          )}
        </div>
      </div>

      <div className="mt-10">
        {filtered.length > 0 ? (
          <AccordionList items={filtered} showCategoryLabel />
        ) : (
          <div className="border border-[#E8E2D9] bg-[#FFFFFF] px-6 py-12 text-center">
            <p className="font-display text-2xl text-[#141414]">
              {lang === 'fr'
                ? 'Aucune question ne correspond à votre recherche'
                : 'No matching questions'}
            </p>
            <p className="mt-2 text-sm text-[#5C5A56]">
              {lang === 'fr'
                ? 'Essayez un autre mot-clé ou réinitialisez les filtres thématiques.'
                : 'Try another keyword or reset the topic filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearch('');
              }}
              className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center justify-center bg-[#141414] px-5 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase"
            >
              {t.common.resetFilters}
            </button>
          </div>
        )}
      </div>

      <div className="mt-14 border border-[#E8E2D9] bg-[#FFFFFF] p-7 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Vous avez une question spécifique ?' : 'Have a specific question?'}
          </h2>
          <p className="mt-1.5 text-sm text-[#5C5A56]">
            {lang === 'fr'
              ? 'Notre équipe vous répond directement sur WhatsApp pour toute précision complémentaire.'
              : 'Our advisory desk will assist you directly on WhatsApp with any additional details.'}
          </p>
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[44px] shrink-0 items-center gap-2.5 bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343] sm:mt-0"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
          <span>{t.home.finalCtaButton}</span>
        </a>
      </div>
    </div>
  );
}
