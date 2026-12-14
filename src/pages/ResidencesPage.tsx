import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ResidenceCard } from '../components/cards/ResidenceCard';
import { NeighborhoodGuide } from '../components/residences/NeighborhoodGuide';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CurrencySelector } from '../components/ui/CurrencySelector';
import { getVisibleResidences } from '../data/residences';
import { useCurrency } from '../hooks/useCurrency';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';

type SortOption = 'relevance' | 'price-asc' | 'price-desc' | 'capacity-desc';

export function ResidencesPage() {
  const { lang, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const [searchParams, setSearchParams] = useSearchParams();
  const allResidences = useMemo(() => getVisibleResidences(), []);

  useDocumentTitle({
    title: lang === 'fr' ? 'Résidences de prestige au Cameroun' : 'Prestige residences in Cameroon',
    description:
      lang === 'fr'
        ? 'Catalogue des résidences et hébergements sélectionnés PROLUXIA à Yaoundé et Douala.'
        : 'Catalog of selected PROLUXIA residences and furnished accommodations in Yaoundé and Douala.',
    path: '/residences',
  });

  const [search, setSearch] = useState('');
  const [city, setCity] = useState<string>(() => searchParams.get('city') ?? 'all');
  const [minCapacity, setMinCapacity] = useState<number>(0);
  const [minBedrooms, setMinBedrooms] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(0);
  const [sort, setSort] = useState<SortOption>('relevance');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const paramCity = searchParams.get('city');
    if (paramCity && (paramCity === 'Yaoundé' || paramCity === 'Douala')) {
      setCity(paramCity);
    }
  }, [searchParams]);

  const cities = useMemo(
    () => Array.from(new Set(allResidences.map((r) => r.city))),
    [allResidences]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = allResidences.filter((res) => {
      if (q) {
        const hay = `${res.name} ${res.city} ${res.district ?? ''} ${res.shortDescription[lang]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (city !== 'all' && res.city !== city) return false;
      if (minCapacity > 0 && (res.capacity === null || res.capacity < minCapacity)) return false;
      if (minBedrooms > 0 && (res.bedrooms === null || res.bedrooms < minBedrooms)) return false;
      if (maxPrice > 0 && (res.pricePerNightXAF === null || res.pricePerNightXAF > maxPrice)) {
        return false;
      }
      return true;
    });

    if (sort === 'price-asc') {
      return [...list].sort(
        (a, b) => (a.pricePerNightXAF ?? Infinity) - (b.pricePerNightXAF ?? Infinity)
      );
    }
    if (sort === 'price-desc') {
      return [...list].sort(
        (a, b) => (b.pricePerNightXAF ?? 0) - (a.pricePerNightXAF ?? 0)
      );
    }
    if (sort === 'capacity-desc') {
      return [...list].sort((a, b) => (b.capacity ?? 0) - (a.capacity ?? 0));
    }
    return list;
  }, [allResidences, search, city, minCapacity, minBedrooms, maxPrice, sort, lang]);

  const hasActiveFilters =
    search !== '' || city !== 'all' || minCapacity > 0 || minBedrooms > 0 || maxPrice > 0 || sort !== 'relevance';

  const resetAll = () => {
    setSearch('');
    setCity('all');
    setMinCapacity(0);
    setMinBedrooms(0);
    setMaxPrice(0);
    setSort('relevance');
    setSearchParams({});
  };

  const controlClass =
    'mt-1.5 w-full min-h-[42px] border border-[#E8E2D9] bg-[#FAF9F6] px-3 py-2 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[{ label: t.common.breadcrumbHome, to: '/' }, { label: t.nav.residences }]}
      />

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
            Yaoundé · Douala
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
            {lang === 'fr' ? 'Résidences & hébergements' : 'Residences & accommodations'}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
            {lang === 'fr'
              ? 'Des résidences sélectionnées pour la qualité de leur cadre, leur sécurité et leur autonomie technique. Tarifs publics indicatifs en FCFA, reconfirmés avant réservation.'
              : 'Residences selected for their calm setting, security, and technical autonomy. Indicative public rates in XAF, reconfirmed prior to booking.'}
          </p>
        </div>

        <CurrencySelector showRateHint />
      </div>

      {/* Filter Toolbar */}
      <div className="mt-10 border border-[#E8E2D9] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <label htmlFor="res-search" className="sr-only">
              {lang === 'fr' ? 'Rechercher une résidence' : 'Search a residence'}
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#66635E]"
              aria-hidden="true"
            />
            <input
              id="res-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                lang === 'fr'
                  ? 'Rechercher par nom ou ville (ex. Nandi, Douala...)'
                  : 'Search by name or city (e.g. Nandi, Douala...)'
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
          className={`mt-5 grid gap-4 border-t border-[#E8E2D9] pt-5 sm:grid-cols-2 lg:grid lg:grid-cols-5 ${
            mobileFiltersOpen ? 'grid' : 'hidden'
          }`}
        >
          <div>
            <label htmlFor="filter-city" className="block text-xs font-semibold uppercase text-[#141414]">
              {lang === 'fr' ? 'Localisation' : 'City'}
            </label>
            <select
              id="filter-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={controlClass}
            >
              <option value="all">{lang === 'fr' ? 'Toutes les villes' : 'All cities'}</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-capacity" className="block text-xs font-semibold uppercase text-[#141414]">
              {lang === 'fr' ? 'Capacité minimale' : 'Min capacity'}
            </label>
            <select
              id="filter-capacity"
              value={minCapacity}
              onChange={(e) => setMinCapacity(Number(e.target.value))}
              className={controlClass}
            >
              <option value={0}>{lang === 'fr' ? 'Toutes' : 'Any'}</option>
              <option value={2}>2+ {t.common.guests}</option>
              <option value={4}>4+ {t.common.guests}</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-bedrooms" className="block text-xs font-semibold uppercase text-[#141414]">
              {lang === 'fr' ? 'Chambres' : 'Bedrooms'}
            </label>
            <select
              id="filter-bedrooms"
              value={minBedrooms}
              onChange={(e) => setMinBedrooms(Number(e.target.value))}
              className={controlClass}
            >
              <option value={0}>{lang === 'fr' ? 'Toutes' : 'Any'}</option>
              <option value={2}>2+ {lang === 'fr' ? 'chambres' : 'bedrooms'}</option>
              <option value={4}>4+ {lang === 'fr' ? 'chambres' : 'bedrooms'}</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-price" className="block text-xs font-semibold uppercase text-[#141414]">
              {lang === 'fr' ? 'Budget max / nuit' : 'Max rate / night'}
            </label>
            <select
              id="filter-price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className={controlClass}
            >
              <option value={0}>{lang === 'fr' ? 'Tous les tarifs' : 'Any rate'}</option>
              <option value={90000}>≤ {formatPrice(90000, lang)}</option>
              <option value={100000}>≤ {formatPrice(100000, lang)}</option>
            </select>
          </div>

          <div>
            <label htmlFor="filter-sort" className="block text-xs font-semibold uppercase text-[#141414]">
              {lang === 'fr' ? 'Trier par' : 'Sort by'}
            </label>
            <select
              id="filter-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className={controlClass}
            >
              <option value="relevance">{lang === 'fr' ? 'Pertinence' : 'Relevance'}</option>
              <option value="price-asc">{lang === 'fr' ? 'Tarif croissant' : 'Price: low to high'}</option>
              <option value="price-desc">{lang === 'fr' ? 'Tarif décroissant' : 'Price: high to low'}</option>
              <option value="capacity-desc">{lang === 'fr' ? 'Capacité décroissante' : 'Capacity'}</option>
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

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((res) => (
            <ResidenceCard key={res.id} residence={res} />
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

      <div className="mt-20">
        <NeighborhoodGuide
          onSelectCityFilter={(selected) => {
            setCity(selected);
            setSearchParams({ city: selected });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      </div>
    </div>
  );
}
