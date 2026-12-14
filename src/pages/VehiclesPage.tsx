import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { VehicleCard } from '../components/cards/VehicleCard';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CurrencySelector } from '../components/ui/CurrencySelector';
import { getVisibleVehicles } from '../data/vehicles';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'seats-desc';

export function VehiclesPage() {
  const { lang, t } = useLanguage();
  const allVehicles = useMemo(() => getVisibleVehicles(), []);

  useDocumentTitle({
    title:
      lang === 'fr'
        ? 'Véhicules avec chauffeur VIP au Cameroun'
        : 'VIP chauffeur-driven vehicles in Cameroon',
    description:
      lang === 'fr'
        ? 'Flotte PROLUXIA de berlines et SUV avec chauffeur VIP inclus à Yaoundé et Douala : Mercedes-Benz GLS, GLE, Classe E, Toyota Land Cruiser.'
        : 'PROLUXIA fleet of VIP sedans and SUVs with chauffeur included in Yaoundé and Douala.',
    path: '/vehicules',
  });

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [brand, setBrand] = useState('all');
  const [minSeats, setMinSeats] = useState(0);
  const [sort, setSort] = useState<SortOption>('relevance');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(allVehicles.map((v) => v.category))),
    [allVehicles]
  );
  const brands = useMemo(
    () => Array.from(new Set(allVehicles.map((v) => v.brand))),
    [allVehicles]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = allVehicles.filter((v) => {
      if (q) {
        const hay = `${v.name} ${v.brand} ${v.category} ${v.shortDescription[lang]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (category !== 'all' && v.category !== category) return false;
      if (brand !== 'all' && v.brand !== brand) return false;
      if (minSeats > 0 && v.seats < minSeats) return false;
      return true;
    });

    if (sort === 'price-asc') {
      return [...list].sort(
        (a, b) => (a.pricePerDayXAF ?? Infinity) - (b.pricePerDayXAF ?? Infinity)
      );
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => (b.pricePerDayXAF ?? 0) - (a.pricePerDayXAF ?? 0));
    }
    if (sort === 'seats-desc') {
      return [...list].sort((a, b) => b.seats - a.seats);
    }
    return list;
  }, [allVehicles, search, category, brand, minSeats, sort, lang]);

  const hasActiveFilters =
    search !== '' || category !== 'all' || brand !== 'all' || minSeats > 0 || sort !== 'relevance';

  const resetAll = () => {
    setSearch('');
    setCategory('all');
    setBrand('all');
    setMinSeats(0);
    setSort('relevance');
  };

  const controlClass =
    'mt-1.5 w-full min-h-[42px] border border-[#E8E2D9] bg-[#FAF9F6] px-3 py-2 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[{ label: t.common.breadcrumbHome, to: '/' }, { label: t.nav.vehicles }]}
      />

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
            {t.common.chauffeurIncluded}
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
            {lang === 'fr' ? 'Flotte & mobilité avec chauffeur' : 'Chauffeur-driven fleet'}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
            {lang === 'fr'
              ? 'Chaque véhicule est mis à disposition avec un chauffeur PROLUXIA inclus à la journée. Tarifs publics indicatifs en FCFA, à reconfirmer selon votre itinéraire.'
              : 'Every vehicle is provided with a PROLUXIA VIP chauffeur included by the day. Indicative public daily rates in XAF, reconfirmed based on itinerary.'}
          </p>
        </div>

        <CurrencySelector showRateHint />
      </div>

      {/* Filters */}
      <div className="mt-10 border border-[#E8E2D9] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="veh-search" className="sr-only">
              {lang === 'fr' ? 'Rechercher un véhicule' : 'Search a vehicle'}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66635E]"
              aria-hidden="true"
            />
            <input
              id="veh-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'fr'
                  ? 'Rechercher un modèle (ex. Mercedes GLS, Land Cruiser...)'
                  : 'Search model (e.g. Mercedes GLS, Land Cruiser...)'
              }
              className="min-h-[44px] w-full border border-[#E8E2D9] bg-[#FAF9F6] pl-10 pr-4 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between gap-3 lg:justify-end">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#141414] px-4 py-2 text-xs font-semibold tracking-wider text-[#141414] uppercase lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Filtres' : 'Filters'}</span>
            </button>
            <p className="text-xs font-medium text-[#5C5A56] tabular-nums">
              {filtered.length} {t.common.resultsCount}
            </p>
          </div>
        </div>

        <div
          className={`mt-5 grid gap-4 border-t border-[#E8E2D9] pt-5 sm:grid-cols-2 lg:grid lg:grid-cols-4 ${
            mobileFiltersOpen ? 'grid' : 'hidden'
          }`}
        >
          <div>
            <label htmlFor="veh-cat" className="block text-xs font-semibold uppercase text-[#141414]">
              {lang === 'fr' ? 'Catégorie' : 'Category'}
            </label>
            <select
              id="veh-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={controlClass}
            >
              <option value="all">{lang === 'fr' ? 'Toutes les catégories' : 'All categories'}</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="veh-brand" className="block text-xs font-semibold uppercase text-[#141414]">
              {lang === 'fr' ? 'Marque' : 'Brand'}
            </label>
            <select
              id="veh-brand"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className={controlClass}
            >
              <option value="all">{lang === 'fr' ? 'Toutes les marques' : 'All brands'}</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="veh-seats" className="block text-xs font-semibold uppercase text-[#141414]">
              {lang === 'fr' ? 'Places passagers min.' : 'Min passenger seats'}
            </label>
            <select
              id="veh-seats"
              value={minSeats}
              onChange={(e) => setMinSeats(Number(e.target.value))}
              className={controlClass}
            >
              <option value={0}>{lang === 'fr' ? 'Toutes' : 'Any'}</option>
              <option value={3}>3+ {lang === 'fr' ? 'places' : 'seats'}</option>
              <option value={5}>5+ {lang === 'fr' ? 'places' : 'seats'}</option>
              <option value={6}>6 {lang === 'fr' ? 'places' : 'seats'}</option>
            </select>
          </div>

          <div>
            <label htmlFor="veh-sort" className="block text-xs font-semibold uppercase text-[#141414]">
              {lang === 'fr' ? 'Trier par' : 'Sort by'}
            </label>
            <select
              id="veh-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className={controlClass}
            >
              <option value="relevance">{lang === 'fr' ? 'Pertinence' : 'Relevance'}</option>
              <option value="price-asc">{lang === 'fr' ? 'Tarif croissant' : 'Rate: low to high'}</option>
              <option value="price-desc">{lang === 'fr' ? 'Tarif décroissant' : 'Rate: high to low'}</option>
              <option value="seats-desc">{lang === 'fr' ? 'Capacité décroissante' : 'Passenger capacity'}</option>
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mt-4 flex justify-end border-t border-[#E8E2D9] pt-4">
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C7343] hover:text-[#141414]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.common.resetFilters}</span>
            </button>
          </div>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((veh) => (
            <VehicleCard key={veh.id} vehicle={veh} />
          ))}
        </div>
      ) : (
        <div className="mt-12 border border-[#E8E2D9] bg-[#FFFFFF] px-6 py-16 text-center">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {t.common.emptyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5A56]">{t.common.emptyDesc}</p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-6 inline-flex min-h-[44px] items-center justify-center bg-[#141414] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase"
          >
            {t.common.resetFilters}
          </button>
        </div>
      )}
    </div>
  );
}
