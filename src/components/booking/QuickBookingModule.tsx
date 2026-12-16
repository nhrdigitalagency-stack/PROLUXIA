import { Check, Copy } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { getVisibleConciergeServices } from '../../data/concierge';
import { getVisibleResidences } from '../../data/residences';
import { getVisibleVehicles } from '../../data/vehicles';
import { useCurrency } from '../../hooks/useCurrency';
import { useLanguage } from '../../hooks/useLanguage';
import {
  calculateNights,
  formatDateDisplay,
  getTodayISO,
  sanitizeText,
} from '../../lib/formatting';
import { CurrencySelector } from '../ui/CurrencySelector';
import {
  validateConciergeBooking,
  validateResidenceBooking,
  validateVehicleBooking,
  type ValidationErrors,
} from '../../lib/validation';
import {
  buildConciergeWhatsAppMessage,
  buildResidenceWhatsAppMessage,
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from '../../lib/whatsapp';
import type { ServiceType } from '../../types';
import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon';

export function QuickBookingModule() {
  const { lang, pick, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const residences = useMemo(() => getVisibleResidences(), []);
  const vehicles = useMemo(() => getVisibleVehicles(), []);
  const conciergeList = useMemo(() => getVisibleConciergeServices(), []);
  const today = getTodayISO();

  const [activeTab, setActiveTab] = useState<ServiceType>('residence');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [readyMessage, setReadyMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Residence state
  const [resSlug, setResSlug] = useState(residences[0]?.slug ?? '');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  // Vehicle state
  const [vehSlug, setVehSlug] = useState(vehicles[0]?.slug ?? '');
  const [depDate, setDepDate] = useState('');
  const [pickupTime, setPickupTime] = useState('09:00');
  const [pickupLoc, setPickupLoc] = useState('');
  const [destination, setDestination] = useState('');
  const [passengers, setPassengers] = useState(2);

  // Concierge state
  const [conSlug, setConSlug] = useState(conciergeList[0]?.slug ?? '');
  const [conDate, setConDate] = useState('');
  const [conCity, setConCity] = useState('Yaoundé');
  const [conNeed, setConNeed] = useState('');

  // Shared client name & notes
  const [clientName, setClientName] = useState('');
  const [notes, setNotes] = useState('');

  const selectedResidence = residences.find((r) => r.slug === resSlug);
  const selectedVehicle = vehicles.find((v) => v.slug === vehSlug);
  const selectedConcierge = conciergeList.find((c) => c.slug === conSlug);

  const nights = calculateNights(checkIn, checkOut);
  const estimateXAF =
    selectedResidence?.pricePerNightXAF && nights > 0
      ? selectedResidence.pricePerNightXAF * nights
      : null;

  const switchTab = (tab: ServiceType) => {
    setActiveTab(tab);
    setErrors({});
    setReadyUrl(null);
    setReadyMessage(null);
  };

  const triggerWhatsAppAnchor = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReadyUrl(null);
    setReadyMessage(null);

    if (activeTab === 'residence') {
      const validation = validateResidenceBooking(
        {
          residenceName: selectedResidence?.name ?? '',
          checkIn,
          checkOut,
          adults,
          children,
          clientName,
          maxCapacity: selectedResidence?.capacity,
        },
        lang
      );
      if (Object.keys(validation).length > 0) {
        setErrors(validation);
        return;
      }
      setErrors({});
      const msg = buildResidenceWhatsAppMessage(
        {
          residenceName: selectedResidence!.name,
          location: selectedResidence!.city,
          checkIn: formatDateDisplay(checkIn, lang),
          checkOut: formatDateDisplay(checkOut, lang),
          nights,
          adults,
          children,
          clientName: sanitizeText(clientName),
          notes: sanitizeText(notes),
        },
        lang
      );
      const url = buildWhatsAppUrl(msg);
      setReadyMessage(msg);
      setReadyUrl(url);
      triggerWhatsAppAnchor(url);
      return;
    }

    if (activeTab === 'vehicle') {
      const validation = validateVehicleBooking(
        {
          vehicleName: selectedVehicle?.name ?? '',
          departureDate: depDate,
          pickupTime,
          pickupLocation: pickupLoc,
          destination,
          passengers,
          maxSeats: selectedVehicle?.seats,
          clientName,
        },
        lang
      );
      if (Object.keys(validation).length > 0) {
        setErrors(validation);
        return;
      }
      setErrors({});
      const msg = buildVehicleWhatsAppMessage(
        {
          vehicleName: selectedVehicle!.name,
          departureDate: formatDateDisplay(depDate, lang),
          pickupTime,
          pickupLocation: sanitizeText(pickupLoc),
          destination: sanitizeText(destination),
          passengers,
          clientName: sanitizeText(clientName),
          notes: sanitizeText(notes),
        },
        lang
      );
      const url = buildWhatsAppUrl(msg);
      setReadyMessage(msg);
      setReadyUrl(url);
      triggerWhatsAppAnchor(url);
      return;
    }

    const validation = validateConciergeBooking(
      {
        serviceName: selectedConcierge ? pick(selectedConcierge.title) : '',
        desiredDate: conDate,
        location: conCity,
        clientName,
        description: conNeed,
      },
      lang
    );
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    const msg = buildConciergeWhatsAppMessage(
      {
        serviceName: pick(selectedConcierge!.title),
        desiredDate: formatDateDisplay(conDate, lang),
        location: sanitizeText(conCity),
        clientName: sanitizeText(clientName),
        description: sanitizeText(conNeed),
      },
      lang
    );
    const url = buildWhatsAppUrl(msg);
    setReadyMessage(msg);
    setReadyUrl(url);
    triggerWhatsAppAnchor(url);
  };

  const handleCopy = async () => {
    if (!readyMessage) return;
    try {
      await navigator.clipboard.writeText(readyMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const inputClass =
    'mt-1.5 w-full min-h-[44px] border border-[#E5E3DD] bg-[#F5F4F0] px-3.5 py-2.5 text-sm text-[#0B0B0B] transition-colors focus:border-[#0B0B0B] focus:bg-[#FFFFFF] focus:outline-none';
  const labelClass = 'block text-[11px] font-semibold tracking-[0.14em] text-[#0B0B0B] uppercase';

  return (
    <section
      aria-labelledby="quick-booking-heading"
      className="mx-auto max-w-[1240px] px-4 pb-12 sm:px-8"
    >
      <div className="border border-[#E5E3DD] bg-[#FFFFFF] p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E3DD] pb-6 lg:flex-row lg:items-end">
          <div>
            <h2
              id="quick-booking-heading"
              className="font-display text-2xl font-normal text-[#0B0B0B] sm:text-3xl"
            >
              {t.quickBooking.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#4A4A48]">{t.quickBooking.subtitle}</p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <CurrencySelector compact />
            <div
              role="tablist"
              aria-label={t.quickBooking.title}
              className="grid grid-cols-3 border border-[#E5E3DD] bg-[#F5F4F0] p-1"
            >
            {(['residence', 'vehicle', 'concierge'] as ServiceType[]).map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => switchTab(tab)}
                  className={`min-h-[40px] cursor-pointer px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap transition-colors ${
                    selected
                      ? 'bg-[#0B0B0B] text-[#FFFFFF]'
                      : 'text-[#4A4A48] hover:text-[#0B0B0B]'
                  }`}
                >
                  {t.quickBooking.tabs[tab]}
                </button>
              );
            })}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {activeTab === 'residence' && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <label htmlFor="qb-residence" className={labelClass}>
                  {t.quickBooking.fields.residence}
                </label>
                <select
                  id="qb-residence"
                  value={resSlug}
                  onChange={(e) => setResSlug(e.target.value)}
                  className={inputClass}
                >
                  {residences.map((res) => (
                    <option key={res.id} value={res.slug}>
                      {res.name} — {res.city} ({formatPrice(res.pricePerNightXAF, lang)})
                    </option>
                  ))}
                </select>
                {errors.residenceName && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.residenceName}</p>
                )}
              </div>

              <div>
                <label htmlFor="qb-checkin" className={labelClass}>
                  {t.quickBooking.fields.checkIn}
                </label>
                <input
                  id="qb-checkin"
                  type="date"
                  min={today}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className={inputClass}
                />
                {errors.checkIn && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.checkIn}</p>}
              </div>

              <div>
                <label htmlFor="qb-checkout" className={labelClass}>
                  {t.quickBooking.fields.checkOut}
                </label>
                <input
                  id="qb-checkout"
                  type="date"
                  min={checkIn || today}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className={inputClass}
                />
                {errors.checkOut && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.checkOut}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="qb-adults" className={labelClass}>
                    {t.quickBooking.fields.adults}
                  </label>
                  <input
                    id="qb-adults"
                    type="number"
                    min={1}
                    max={selectedResidence?.capacity ?? 12}
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
                <div>
                  <label htmlFor="qb-children" className={labelClass}>
                    {t.quickBooking.fields.children}
                  </label>
                  <input
                    id="qb-children"
                    type="number"
                    min={0}
                    max={10}
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
                {errors.adults && (
                  <p className="col-span-2 text-xs text-[#9E2A2B]">{errors.adults}</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'vehicle' && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="lg:col-span-2">
                <label htmlFor="qb-vehicle" className={labelClass}>
                  {t.quickBooking.fields.vehicle}
                </label>
                <select
                  id="qb-vehicle"
                  value={vehSlug}
                  onChange={(e) => setVehSlug(e.target.value)}
                  className={inputClass}
                >
                  {vehicles.map((veh) => (
                    <option key={veh.id} value={veh.slug}>
                      {veh.name} ({formatPrice(veh.pricePerDayXAF, lang)})
                    </option>
                  ))}
                </select>
                {errors.vehicleName && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.vehicleName}</p>
                )}
              </div>

              <div>
                <label htmlFor="qb-veh-date" className={labelClass}>
                  {t.quickBooking.fields.date}
                </label>
                <input
                  id="qb-veh-date"
                  type="date"
                  min={today}
                  value={depDate}
                  onChange={(e) => setDepDate(e.target.value)}
                  className={inputClass}
                />
                {errors.departureDate && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.departureDate}</p>
                )}
              </div>

              <div>
                <label htmlFor="qb-veh-time" className={labelClass}>
                  {t.quickBooking.fields.time}
                </label>
                <input
                  id="qb-veh-time"
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className={inputClass}
                />
                {errors.pickupTime && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.pickupTime}</p>
                )}
              </div>

              <div>
                <label htmlFor="qb-veh-pax" className={labelClass}>
                  {t.quickBooking.fields.passengers}
                </label>
                <input
                  id="qb-veh-pax"
                  type="number"
                  min={1}
                  max={selectedVehicle?.seats ?? 7}
                  value={passengers}
                  onChange={(e) => setPassengers(Number(e.target.value))}
                  className={`${inputClass} tabular-nums`}
                />
                {errors.passengers && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.passengers}</p>
                )}
              </div>

              <div className="sm:col-span-1 lg:col-span-2">
                <label htmlFor="qb-pickup" className={labelClass}>
                  {t.quickBooking.fields.pickup}
                </label>
                <input
                  id="qb-pickup"
                  type="text"
                  placeholder={lang === 'fr' ? 'Ex. Aéroport Nsimalen, Bastos...' : 'e.g. Nsimalen Airport, Bastos...'}
                  value={pickupLoc}
                  onChange={(e) => setPickupLoc(e.target.value)}
                  className={inputClass}
                />
                {errors.pickupLocation && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.pickupLocation}</p>
                )}
              </div>

              <div className="sm:col-span-1 lg:col-span-3">
                <label htmlFor="qb-destination" className={labelClass}>
                  {t.quickBooking.fields.destination}
                </label>
                <input
                  id="qb-destination"
                  type="text"
                  placeholder={lang === 'fr' ? 'Ex. Bonapriso, hôtel, résidence...' : 'e.g. Bonapriso, hotel, residence...'}
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className={inputClass}
                />
                {errors.destination && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.destination}</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'concierge' && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="lg:col-span-2">
                <label htmlFor="qb-concierge" className={labelClass}>
                  {t.quickBooking.fields.conciergeService}
                </label>
                <select
                  id="qb-concierge"
                  value={conSlug}
                  onChange={(e) => setConSlug(e.target.value)}
                  className={inputClass}
                >
                  {conciergeList.map((srv) => (
                    <option key={srv.id} value={srv.slug}>
                      {pick(srv.title)} ({pick(srv.pricingLabel)})
                    </option>
                  ))}
                </select>
                {errors.serviceName && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.serviceName}</p>
                )}
              </div>

              <div>
                <label htmlFor="qb-con-date" className={labelClass}>
                  {t.quickBooking.fields.date}
                </label>
                <input
                  id="qb-con-date"
                  type="date"
                  min={today}
                  value={conDate}
                  onChange={(e) => setConDate(e.target.value)}
                  className={inputClass}
                />
                {errors.desiredDate && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.desiredDate}</p>
                )}
              </div>

              <div>
                <label htmlFor="qb-con-city" className={labelClass}>
                  {t.quickBooking.fields.city}
                </label>
                <input
                  id="qb-con-city"
                  type="text"
                  value={conCity}
                  onChange={(e) => setConCity(e.target.value)}
                  className={inputClass}
                />
                {errors.location && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.location}</p>
                )}
              </div>

              <div className="sm:col-span-2 lg:col-span-4">
                <label htmlFor="qb-con-need" className={labelClass}>
                  {t.quickBooking.fields.need}
                </label>
                <input
                  id="qb-con-need"
                  type="text"
                  placeholder={
                    lang === 'fr'
                      ? 'Précisez votre demande (numéro de vol, événement, intendance...)'
                      : 'Specify your request (flight details, event, residential care...)'
                  }
                  value={conNeed}
                  onChange={(e) => setConNeed(e.target.value)}
                  className={inputClass}
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.description}</p>
                )}
              </div>
            </div>
          )}

          <div className="grid items-end gap-4 border-t border-[#E8E2D9] pt-5 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <label htmlFor="qb-name" className={labelClass}>
                {t.quickBooking.fields.clientName}
              </label>
              <input
                id="qb-name"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder={lang === 'fr' ? 'Nom et prénom' : 'Full name'}
                className={inputClass}
              />
              {errors.clientName && (
                <p className="mt-1 text-xs text-[#9E2A2B]">{errors.clientName}</p>
              )}
            </div>

            {activeTab !== 'concierge' && (
              <div className="lg:col-span-5">
                <label htmlFor="qb-notes" className={labelClass}>
                  {t.quickBooking.fields.notes}
                </label>
                <input
                  id="qb-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'fr'
                      ? 'Accueil aéroport, horaires, préférences...'
                      : 'Airport pickup, schedule, preferences...'
                  }
                  className={inputClass}
                />
              </div>
            )}

            <div className={activeTab === 'concierge' ? 'lg:col-span-8 flex justify-end' : 'lg:col-span-3'}>
              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 border border-[#0B0B0B] bg-[#0B0B0B] px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase whitespace-nowrap transition-colors hover:bg-transparent hover:text-[#0B0B0B]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{t.quickBooking.submit}</span>
              </button>
            </div>
          </div>

          {activeTab === 'residence' && nights > 0 && (
            <p className="text-xs text-[#5C5A56] tabular-nums">
              {nights} {nights > 1 ? t.common.nightsLabel : t.common.nightLabel}
              {estimateXAF !== null
                ? ` · ${
                    lang === 'fr' ? 'Estimation indicative' : 'Indicative estimate'
                  } : ${formatPrice(estimateXAF, lang)} (${t.common.nonBindingEstimate})`
                : ''}
            </p>
          )}

          {readyUrl && readyMessage && (
            <div className="border border-[#B59A68] bg-[#FAF9F6] p-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-xs font-medium text-[#141414]">
                  {lang === 'fr'
                    ? 'Votre demande WhatsApp est prête. Si la fenêtre ne s’est pas ouverte automatiquement, cliquez ci-dessous ou copiez le message :'
                    : 'Your WhatsApp request is ready. If WhatsApp did not open automatically, click below or copy the message:'}
                </p>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={readyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 bg-[#141414] px-4 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#141414] px-3 py-2 text-xs font-medium text-[#141414]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#1D7A46]" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? t.quickBooking.copied : t.quickBooking.copyMessage}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <p className="text-[11px] text-[#66635E]">{t.quickBooking.disclaimer}</p>
        </form>
      </div>
    </section>
  );
}
