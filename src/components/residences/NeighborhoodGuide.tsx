import { ArrowRight, MapPin } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { prestigeNeighborhoods } from '../../data/neighborhoods';
import { getVisibleResidences } from '../../data/residences';
import { useCurrency } from '../../hooks/useCurrency';
import { useLanguage } from '../../hooks/useLanguage';
import { buildConciergeWhatsAppMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon';

interface NeighborhoodGuideProps {
  onSelectCityFilter?: (city: 'Yaoundé' | 'Douala') => void;
}

export function NeighborhoodGuide({ onSelectCityFilter }: NeighborhoodGuideProps) {
  const { lang, pick, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const residences = useMemo(() => getVisibleResidences(), []);

  const [selectedCity, setSelectedCity] = useState<'Yaoundé' | 'Douala'>('Yaoundé');
  const cityDistricts = useMemo(
    () => prestigeNeighborhoods.filter((n) => n.city === selectedCity),
    [selectedCity]
  );

  const [selectedId, setSelectedId] = useState<string>(prestigeNeighborhoods[0].id);

  const activeNeighborhood =
    cityDistricts.find((n) => n.id === selectedId) ?? cityDistricts[0];

  const handleCityChange = (city: 'Yaoundé' | 'Douala') => {
    setSelectedCity(city);
    const firstInCity = prestigeNeighborhoods.find((n) => n.city === city);
    if (firstInCity) {
      setSelectedId(firstInCity.id);
    }
  };

  const cityResidences = useMemo(
    () => residences.filter((r) => r.city === activeNeighborhood.city),
    [residences, activeNeighborhood.city]
  );

  const districtWaUrl = buildWhatsAppUrl(
    buildConciergeWhatsAppMessage(
      {
        serviceName:
          lang === 'fr'
            ? `Orientation résidence — Quartier ${activeNeighborhood.name}`
            : `Residence guidance — ${activeNeighborhood.name} district`,
        desiredDate: lang === 'fr' ? 'À définir' : 'To be confirmed',
        location: `${activeNeighborhood.city} (${activeNeighborhood.name})`,
        clientName: lang === 'fr' ? 'Visiteur du site' : 'Website visitor',
        description:
          lang === 'fr'
            ? `Je souhaite être orienté vers une résidence située à ${activeNeighborhood.name} (${activeNeighborhood.city}).`
            : `I would like guidance on residences in ${activeNeighborhood.name} (${activeNeighborhood.city}).`,
      },
      lang
    )
  );

  return (
    <section
      aria-labelledby="neighborhood-guide-heading"
      className="border-t border-[#E8E2D9] bg-[#FAF9F6] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
              {lang === 'fr' ? 'Repères géographiques' : 'Location guide'}
            </p>
            <h2
              id="neighborhood-guide-heading"
              className="mt-3 font-display text-3xl font-medium text-[#141414] sm:text-5xl"
            >
              {lang === 'fr'
                ? 'Choisir votre quartier à Yaoundé et Douala'
                : 'Selecting your district in Yaoundé & Douala'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
              {lang === 'fr'
                ? 'Explorez nos secteurs de référence pour aligner votre résidence avec vos rendez-vous professionnels, diplomatiques ou privés.'
                : 'Explore our flagship neighborhoods to align your residence with your executive, diplomatic, or private schedule.'}
            </p>
          </div>

          {/* City toggle */}
          <div
            role="tablist"
            aria-label={lang === 'fr' ? 'Choisir la ville' : 'Select city'}
            className="inline-grid grid-cols-2 border border-[#E8E2D9] bg-[#FFFFFF] p-1 self-start lg:self-auto"
          >
            {(['Yaoundé', 'Douala'] as const).map((city) => {
              const active = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCityChange(city)}
                  className={`min-h-[42px] cursor-pointer px-6 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#141414] text-[#FAF9F6]'
                      : 'text-[#5C5A56] hover:text-[#141414]'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Panel */}
        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Neighborhood selector cards */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            {cityDistricts.map((district, index) => {
              const isSelected = district.id === activeNeighborhood.id;
              return (
                <button
                  key={district.id}
                  type="button"
                  onClick={() => setSelectedId(district.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-1 cursor-pointer flex-col justify-between border p-6 text-left transition-colors ${
                    isSelected
                      ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]'
                      : 'border-[#E8E2D9] bg-[#FFFFFF] text-[#141414] hover:border-[#B59A68]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold tracking-[0.2em] ${
                          isSelected ? 'text-[#B59A68]' : 'text-[#8C7343]'
                        }`}
                      >
                        0{index + 1} · {district.city}
                      </span>
                      <MapPin
                        className={`h-4 w-4 ${
                          isSelected ? 'text-[#B59A68]' : 'text-[#66635E]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 font-display text-3xl font-medium">{district.name}</h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isSelected ? 'text-[#E8E2D9]/85' : 'text-[#5C5A56]'
                      }`}
                    >
                      {pick(district.tagline)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Neighborhood Details & Matching Residences */}
          <div className="flex flex-col justify-between border border-[#E8E2D9] bg-[#FFFFFF] p-7 sm:p-9 lg:col-span-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
                {activeNeighborhood.city} · {activeNeighborhood.name}
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium text-[#141414] sm:text-4xl">
                {pick(activeNeighborhood.tagline)}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
                {pick(activeNeighborhood.description)}
              </p>

              <div className="mt-7 grid gap-6 border-t border-[#E8E2D9] pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-[#141414] uppercase">
                    {lang === 'fr' ? 'Atouts de localisation' : 'Location advantages'}
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-[#5C5A56]">
                    {activeNeighborhood.highlights.map((item, i) => (
                      <li key={i}>· {pick(item)}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#141414] uppercase">
                      {lang === 'fr' ? 'Profil de séjour recommandé' : 'Recommended for'}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#5C5A56]">
                      {pick(activeNeighborhood.recommendedFor)}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold tracking-wider text-[#141414] uppercase">
                      {lang === 'fr' ? 'Accès aéroport' : 'Airport access'}
                    </h4>
                    <p className="mt-1.5 text-sm text-[#5C5A56]">
                      {pick(activeNeighborhood.airportAccess)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Matching city residences */}
              <div className="mt-8 border-t border-[#E8E2D9] pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-xs font-semibold tracking-wider text-[#141414] uppercase">
                    {lang === 'fr'
                      ? `Résidences PROLUXIA disponibles à ${activeNeighborhood.city}`
                      : `PROLUXIA residences available in ${activeNeighborhood.city}`}
                  </h4>
                  <span className="text-[11px] text-[#66635E]">
                    {lang === 'fr'
                      ? 'Localisation exacte communiquée lors de la confirmation'
                      : 'Exact street address shared upon booking confirmation'}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {cityResidences.map((res) => (
                    <Link
                      key={res.id}
                      to={`/residences/${res.slug}`}
                      className="border border-[#E8E2D9] bg-[#FAF9F6] p-4 transition-colors hover:border-[#B59A68]"
                    >
                      <span className="block font-display text-lg font-medium text-[#141414]">
                        {res.name}
                      </span>
                      <span className="mt-1 block text-xs font-semibold tabular-nums text-[#8C7343]">
                        {formatPrice(res.pricePerNightXAF, lang)} {t.common.perNight}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E8E2D9] pt-6">
              {onSelectCityFilter ? (
                <button
                  type="button"
                  onClick={() => onSelectCityFilter(activeNeighborhood.city)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[#141414] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
                >
                  <span>
                    {lang === 'fr'
                      ? `Filtrer les résidences à ${activeNeighborhood.city}`
                      : `Filter ${activeNeighborhood.city} residences`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <Link
                  to={`/residences?city=${encodeURIComponent(activeNeighborhood.city)}`}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#141414] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
                >
                  <span>
                    {lang === 'fr'
                      ? `Voir les résidences à ${activeNeighborhood.city}`
                      : `Explore ${activeNeighborhood.city} residences`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}

              <a
                href={districtWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-[#141414] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#141414] uppercase transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>
                  {lang === 'fr'
                    ? `Conseil sur ${activeNeighborhood.name}`
                    : `Ask about ${activeNeighborhood.name}`}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
