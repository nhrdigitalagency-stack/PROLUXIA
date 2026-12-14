import { Check, Copy, Expand } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { VehicleCard } from '../components/cards/VehicleCard';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CurrencySelector } from '../components/ui/CurrencySelector';
import { Lightbox } from '../components/ui/Lightbox';
import { SafeImage } from '../components/ui/SafeImage';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { getVehicleBySlug, getVisibleVehicles } from '../data/vehicles';
import { useCurrency } from '../hooks/useCurrency';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { formatDateDisplay, getTodayISO, sanitizeText } from '../lib/formatting';
import { validateVehicleBooking, type ValidationErrors } from '../lib/validation';
import { buildVehicleWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';

export function VehicleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, pick, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const vehicle = slug ? getVehicleBySlug(slug) : undefined;

  const similar = useMemo(
    () => getVisibleVehicles().filter((v) => v.slug !== slug).slice(0, 3),
    [slug]
  );

  useDocumentTitle({
    title: vehicle
      ? `${vehicle.name} — ${t.common.chauffeurIncluded}`
      : lang === 'fr'
        ? 'Véhicule introuvable'
        : 'Vehicle not found',
    description: vehicle ? pick(vehicle.shortDescription) : '',
    path: `/vehicules/${slug ?? ''}`,
  });

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const today = getTodayISO();
  const [clientName, setClientName] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [pickupTime, setPickupTime] = useState('09:00');
  const [returnDate, setReturnDate] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [destination, setDestination] = useState('');
  const [passengers, setPassengers] = useState(2);
  const [tripType, setTripType] = useState(
    lang === 'fr' ? 'Mise à disposition à la journée' : 'Full-day chauffeur disposal'
  );
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [readyMsg, setReadyMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!vehicle) {
    return (
      <div className="mx-auto max-w-[920px] px-4 py-24 text-center sm:px-8">
        <h1 className="font-display text-4xl font-medium text-[#141414]">
          {lang === 'fr' ? 'Véhicule introuvable' : 'Vehicle not found'}
        </h1>
        <Link
          to="/vehicules"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase"
        >
          {t.common.backToCatalog}
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateVehicleBooking(
      {
        vehicleName: vehicle.name,
        departureDate,
        pickupTime,
        returnDate: returnDate || undefined,
        pickupLocation,
        destination,
        passengers,
        maxSeats: vehicle.seats,
        clientName,
      },
      lang
    );

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setReadyUrl(null);
      setReadyMsg(null);
      return;
    }

    setErrors({});
    const msg = buildVehicleWhatsAppMessage(
      {
        vehicleName: vehicle.name,
        departureDate: formatDateDisplay(departureDate, lang),
        pickupTime,
        returnDate: returnDate ? formatDateDisplay(returnDate, lang) : undefined,
        pickupLocation: sanitizeText(pickupLocation),
        destination: sanitizeText(destination),
        passengers,
        tripType,
        clientName: sanitizeText(clientName),
        notes: sanitizeText(notes),
      },
      lang
    );
    const url = buildWhatsAppUrl(msg);
    setReadyMsg(msg);
    setReadyUrl(url);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const handleCopy = async () => {
    if (!readyMsg) return;
    try {
      await navigator.clipboard.writeText(readyMsg);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const inputClass =
    'mt-1.5 w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-8 lg:py-14">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: t.nav.vehicles, to: '/vehicules' },
          { label: vehicle.name },
        ]}
      />

      {/* Gallery */}
      <div className="grid gap-3 lg:grid-cols-12">
        <div className="relative lg:col-span-8">
          <button
            type="button"
            onClick={() => {
              setPhotoIndex(0);
              setLightboxOpen(true);
            }}
            className="group relative block w-full cursor-pointer text-left"
          >
            <SafeImage
              asset={vehicle.images[0]}
              aspectClassName="aspect-[16/10]"
              priority
              showDemoBadge
              hoverZoom
            />
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-[#141414]/85 px-3 py-1.5 text-xs font-medium text-[#FAF9F6]">
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {photoIndex + 1} / {vehicle.images.length}
              </span>
            </span>
          </button>
        </div>

        <div className="grid gap-3 lg:col-span-4">
          {vehicle.images.slice(1).map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setPhotoIndex(i + 1);
                setLightboxOpen(true);
              }}
              className="group block w-full cursor-pointer overflow-hidden text-left"
            >
              <SafeImage asset={img} aspectClassName="aspect-[16/10]" hoverZoom />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          <div className="border-b border-[#E8E2D9] pb-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
              {vehicle.brand} · {pick(vehicle.categoryLabel)} · {t.common.chauffeurIncluded}
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
              {vehicle.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
              {pick(vehicle.fullDescription)}
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Caractéristiques' : 'Specifications'}
            </h2>
            <dl className="mt-4 divide-y divide-[#E8E2D9] border-t border-b border-[#E8E2D9]">
              {vehicle.specs.map((spec, idx) => (
                <div key={idx} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <dt className="text-[#66635E]">{pick(spec.label)}</dt>
                  <dd className="font-medium text-[#141414]">{pick(spec.value)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Équipements & prestation' : 'Equipment & service'}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {vehicle.equipment.map((eq, idx) => (
                <li
                  key={idx}
                  className="border border-[#E8E2D9] bg-[#FFFFFF] px-4 py-3 text-sm text-[#141414]"
                >
                  {pick(eq)}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Conditions de réservation' : 'Booking conditions'}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5C5A56]">
              {vehicle.bookingConditions.map((cond, idx) => (
                <li key={idx}>· {pick(cond)}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Booking Form */}
        <aside className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="border-b border-[#E8E2D9] pb-5">
              <div className="mb-4 flex justify-end">
                <CurrencySelector compact showRateHint />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-3xl font-medium tabular-nums text-[#141414]">
                  {formatPrice(vehicle.pricePerDayXAF, lang)}
                </span>
                <span className="text-xs text-[#66635E]">{t.common.perDay}</span>
              </div>
              <p className="mt-1.5 text-xs text-[#66635E]">{pick(vehicle.priceNote)}</p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="veh-name" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.clientName}
                </label>
                <input
                  id="veh-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className={inputClass}
                />
                {errors.clientName && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.clientName}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="veh-dep" className="block text-xs font-semibold uppercase text-[#141414]">
                    {lang === 'fr' ? 'Date de départ' : 'Departure date'}
                  </label>
                  <input
                    id="veh-dep"
                    type="date"
                    min={today}
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className={inputClass}
                  />
                  {errors.departureDate && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.departureDate}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="veh-time" className="block text-xs font-semibold uppercase text-[#141414]">
                    {t.quickBooking.fields.time}
                  </label>
                  <input
                    id="veh-time"
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className={inputClass}
                  />
                  {errors.pickupTime && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.pickupTime}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="veh-ret" className="block text-xs font-semibold uppercase text-[#141414]">
                    {lang === 'fr' ? 'Date de retour (opt.)' : 'Return date (opt.)'}
                  </label>
                  <input
                    id="veh-ret"
                    type="date"
                    min={departureDate || today}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className={inputClass}
                  />
                  {errors.returnDate && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.returnDate}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="veh-pax" className="block text-xs font-semibold uppercase text-[#141414]">
                    {t.quickBooking.fields.passengers} (max {vehicle.seats})
                  </label>
                  <input
                    id="veh-pax"
                    type="number"
                    min={1}
                    max={vehicle.seats}
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className={`${inputClass} tabular-nums`}
                  />
                  {errors.passengers && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.passengers}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="veh-trip" className="block text-xs font-semibold uppercase text-[#141414]">
                  {lang === 'fr' ? 'Type de déplacement' : 'Trip type'}
                </label>
                <select
                  id="veh-trip"
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className={inputClass}
                >
                  {vehicle.serviceTypes.map((st, idx) => {
                    const label = pick(st);
                    return (
                      <option key={idx} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div>
                <label htmlFor="veh-pickup" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.pickup}
                </label>
                <input
                  id="veh-pickup"
                  type="text"
                  value={pickupLocation}
                  onChange={(e) => setPickupLocation(e.target.value)}
                  placeholder={lang === 'fr' ? 'Aéroport, hôtel, quartier...' : 'Airport, hotel, district...'}
                  className={inputClass}
                />
                {errors.pickupLocation && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.pickupLocation}</p>
                )}
              </div>

              <div>
                <label htmlFor="veh-dest" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.destination}
                </label>
                <input
                  id="veh-dest"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder={lang === 'fr' ? 'Yaoundé, Douala, Kribi...' : 'Yaoundé, Douala, Kribi...'}
                  className={inputClass}
                />
                {errors.destination && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.destination}</p>
                )}
              </div>

              <div>
                <label htmlFor="veh-notes" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.notes}
                </label>
                <textarea
                  id="veh-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[#141414] px-6 py-3.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>
                  {lang === 'fr' ? 'Demander une réservation' : 'Request a reservation'}
                </span>
              </button>

              {readyUrl && readyMsg && (
                <div className="space-y-2 border border-[#B59A68] bg-[#FAF9F6] p-3.5">
                  <a
                    href={readyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#141414] px-4 py-2 text-xs font-semibold text-[#FAF9F6] uppercase"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>{lang === 'fr' ? 'Ouvrir WhatsApp' : 'Open WhatsApp'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex w-full items-center justify-center gap-1.5 border border-[#141414] px-3 py-2 text-xs font-medium text-[#141414]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#1D7A46]" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? t.common.copiedFeedback : t.common.copyTextFallback}</span>
                  </button>
                </div>
              )}

              <p className="text-[11px] leading-relaxed text-[#66635E]">{t.common.whatsappNote}</p>
            </form>
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="mt-20 border-t border-[#E8E2D9] pt-16">
          <h2 className="font-display text-3xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Autres véhicules de la flotte' : 'Other vehicles in the fleet'}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {similar.map((item) => (
              <VehicleCard key={item.id} vehicle={item} />
            ))}
          </div>
        </section>
      )}

      <Lightbox
        images={vehicle.images}
        currentIndex={photoIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setPhotoIndex}
      />
    </div>
  );
}
