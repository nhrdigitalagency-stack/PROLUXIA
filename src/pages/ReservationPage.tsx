import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CurrencySelector } from '../components/ui/CurrencySelector';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { getVisibleConciergeServices } from '../data/concierge';
import { getVisibleResidences } from '../data/residences';
import { getVisibleVehicles } from '../data/vehicles';
import { useAuth } from '../hooks/useAuth';
import { useCurrency } from '../hooks/useCurrency';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import {
  calculateNights,
  formatDateDisplay,
  getTodayISO,
  sanitizeText,
} from '../lib/formatting';
import {
  validateConciergeBooking,
  validateResidenceBooking,
  validateVehicleBooking,
  type ValidationErrors,
} from '../lib/validation';
import {
  buildConciergeWhatsAppMessage,
  buildResidenceWhatsAppMessage,
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from '../lib/whatsapp';
import type { ServiceType } from '../types';

export function ReservationPage() {
  const { lang, pick, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const { isAuthenticated, addRequest } = useAuth();
  const [searchParams] = useSearchParams();

  useDocumentTitle({
    title: lang === 'fr' ? 'Demande de réservation' : 'Reservation request',
    description:
      lang === 'fr'
        ? 'Parcours de demande de réservation PROLUXIA en trois étapes : résidence, véhicule avec chauffeur ou conciergerie.'
        : 'Three-step PROLUXIA booking request flow for residences, chauffeur-driven vehicles, or concierge services.',
    path: '/reservation',
  });

  const residences = useMemo(() => getVisibleResidences(), []);
  const vehicles = useMemo(() => getVisibleVehicles(), []);
  const conciergeList = useMemo(() => getVisibleConciergeServices(), []);
  const today = getTodayISO();

  const initialTypeParam = searchParams.get('type');
  const initialItemParam = searchParams.get('item');

  const [step, setStep] = useState<1 | 2 | 3>(() =>
    initialTypeParam === 'residence' || initialTypeParam === 'vehicle' || initialTypeParam === 'concierge'
      ? 2
      : 1
  );

  const [serviceType, setServiceType] = useState<ServiceType>(() => {
    if (initialTypeParam === 'vehicle' || initialTypeParam === 'concierge') return initialTypeParam;
    return 'residence';
  });

  const [resSlug, setResSlug] = useState(() => {
    if (initialTypeParam === 'residence' && initialItemParam) {
      const match = residences.find((r) => r.slug === initialItemParam);
      if (match) return match.slug;
    }
    return residences[0]?.slug ?? '';
  });

  const [vehSlug, setVehSlug] = useState(() => {
    if (initialTypeParam === 'vehicle' && initialItemParam) {
      const match = vehicles.find((v) => v.slug === initialItemParam);
      if (match) return match.slug;
    }
    return vehicles[0]?.slug ?? '';
  });

  const [conSlug, setConSlug] = useState(() => {
    if (initialTypeParam === 'concierge' && initialItemParam) {
      const match = conciergeList.find((c) => c.slug === initialItemParam);
      if (match) return match.slug;
    }
    return conciergeList[0]?.slug ?? '';
  });

  useEffect(() => {
    if (!initialItemParam) return;
    if (initialTypeParam === 'residence' && residences.some((r) => r.slug === initialItemParam)) {
      setServiceType('residence');
      setResSlug(initialItemParam);
      setStep(2);
    } else if (initialTypeParam === 'vehicle' && vehicles.some((v) => v.slug === initialItemParam)) {
      setServiceType('vehicle');
      setVehSlug(initialItemParam);
      setStep(2);
    } else if (
      initialTypeParam === 'concierge' &&
      conciergeList.some((c) => c.slug === initialItemParam)
    ) {
      setServiceType('concierge');
      setConSlug(initialItemParam);
      setStep(2);
    }
  }, [initialTypeParam, initialItemParam, residences, vehicles, conciergeList]);

  // Step 2 fields (temporary in-memory state only)
  const [clientName, setClientName] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const [depDate, setDepDate] = useState('');
  const [pickupTime, setPickupTime] = useState('09:00');
  const [returnDate, setReturnDate] = useState('');
  const [pickupLoc, setPickupLoc] = useState('');
  const [destination, setDestination] = useState('');
  const [passengers, setPassengers] = useState(2);
  const [tripType, setTripType] = useState(
    lang === 'fr' ? 'Mise à disposition à la journée' : 'Full-day disposal'
  );

  const [conDate, setConDate] = useState('');
  const [conLoc, setConLoc] = useState('Yaoundé');
  const [conDesc, setConDesc] = useState('');

  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [copied, setCopied] = useState(false);
  const [savedToWorkspace, setSavedToWorkspace] = useState(false);

  const selectedResidence = residences.find((r) => r.slug === resSlug);
  const selectedVehicle = vehicles.find((v) => v.slug === vehSlug);
  const selectedConcierge = conciergeList.find((c) => c.slug === conSlug);
  const nights = calculateNights(checkIn, checkOut);

  const validateStep2 = (): boolean => {
    let validation: ValidationErrors = {};
    if (serviceType === 'residence') {
      validation = validateResidenceBooking(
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
    } else if (serviceType === 'vehicle') {
      validation = validateVehicleBooking(
        {
          vehicleName: selectedVehicle?.name ?? '',
          departureDate: depDate,
          pickupTime,
          returnDate: returnDate || undefined,
          pickupLocation: pickupLoc,
          destination,
          passengers,
          maxSeats: selectedVehicle?.seats,
          clientName,
        },
        lang
      );
    } else {
      validation = validateConciergeBooking(
        {
          serviceName: selectedConcierge ? pick(selectedConcierge.title) : '',
          desiredDate: conDate,
          location: conLoc,
          clientName,
          description: conDesc,
        },
        lang
      );
    }

    setErrors(validation);
    return Object.keys(validation).length === 0;
  };

  const compiledMessage = useMemo(() => {
    if (serviceType === 'residence' && selectedResidence) {
      return buildResidenceWhatsAppMessage(
        {
          residenceName: selectedResidence.name,
          location: selectedResidence.city,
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
    }
    if (serviceType === 'vehicle' && selectedVehicle) {
      return buildVehicleWhatsAppMessage(
        {
          vehicleName: selectedVehicle.name,
          departureDate: formatDateDisplay(depDate, lang),
          pickupTime,
          returnDate: returnDate ? formatDateDisplay(returnDate, lang) : undefined,
          pickupLocation: sanitizeText(pickupLoc),
          destination: sanitizeText(destination),
          passengers,
          tripType,
          clientName: sanitizeText(clientName),
          notes: sanitizeText(notes),
        },
        lang
      );
    }
    return buildConciergeWhatsAppMessage(
      {
        serviceName: selectedConcierge ? pick(selectedConcierge.title) : '',
        desiredDate: formatDateDisplay(conDate, lang),
        location: sanitizeText(conLoc),
        clientName: sanitizeText(clientName),
        description: sanitizeText(conDesc),
      },
      lang
    );
  }, [
    serviceType,
    selectedResidence,
    selectedVehicle,
    selectedConcierge,
    checkIn,
    checkOut,
    nights,
    adults,
    children,
    depDate,
    pickupTime,
    returnDate,
    pickupLoc,
    destination,
    passengers,
    tripType,
    conDate,
    conLoc,
    conDesc,
    clientName,
    notes,
    lang,
    pick,
  ]);

  const whatsappHref = buildWhatsAppUrl(compiledMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiledMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleSaveToWorkspace = () => {
    if (!isAuthenticated || savedToWorkspace) return;
    if (serviceType === 'residence' && selectedResidence) {
      addRequest({
        serviceType: 'residence',
        title: selectedResidence.name,
        location: selectedResidence.city,
        dateLabel: `${formatDateDisplay(checkIn, lang)} → ${formatDateDisplay(checkOut, lang)} (${nights} ${
          nights > 1 ? t.common.nightsLabel : t.common.nightLabel
        })`,
        summary: `${adults} ${lang === 'fr' ? 'adultes' : 'adults'}, ${children} ${
          lang === 'fr' ? 'enfants' : 'children'
        }`,
        whatsappMessage: compiledMessage,
        estimatedXAF: selectedResidence.pricePerNightXAF
          ? selectedResidence.pricePerNightXAF * nights
          : null,
      });
    } else if (serviceType === 'vehicle' && selectedVehicle) {
      addRequest({
        serviceType: 'vehicle',
        title: `${selectedVehicle.name} (+ Chauffeur VIP)`,
        location: `${sanitizeText(pickupLoc)} → ${sanitizeText(destination)}`,
        dateLabel: `${formatDateDisplay(depDate, lang)} · ${pickupTime}`,
        summary: `${passengers} ${lang === 'fr' ? 'passagers' : 'passengers'}`,
        whatsappMessage: compiledMessage,
        estimatedXAF: selectedVehicle.pricePerDayXAF,
      });
    } else if (selectedConcierge) {
      addRequest({
        serviceType: 'concierge',
        title: pick(selectedConcierge.title),
        location: sanitizeText(conLoc),
        dateLabel: formatDateDisplay(conDate, lang),
        summary: sanitizeText(conDesc),
        whatsappMessage: compiledMessage,
        estimatedXAF: selectedConcierge.startingPriceXAF ?? null,
      });
    }
    setSavedToWorkspace(true);
  };

  const inputClass =
    'mt-1.5 w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';
  const labelClass = 'block text-xs font-semibold tracking-wide text-[#141414] uppercase';

  const stepLabels = [
    lang === 'fr' ? '01. Choix du service' : '01. Service selection',
    lang === 'fr' ? '02. Informations' : '02. Details',
    lang === 'fr' ? '03. Récapitulatif' : '03. Summary',
  ];

  return (
    <div className="mx-auto max-w-[960px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[{ label: t.common.breadcrumbHome, to: '/' }, { label: t.nav.book }]}
      />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
            WhatsApp Concierge · +237 6 52 68 78 40
          </p>
          <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
            {lang === 'fr' ? 'Demande de réservation' : 'Reservation request'}
          </h1>
          <p className="mt-3 text-sm text-[#5C5A56]">{t.common.notConfirmedYet}</p>
        </div>
        <CurrencySelector compact showRateHint />
      </div>

      {/* Stepper */}
      <ol className="mt-10 grid grid-cols-3 border border-[#E8E2D9] bg-[#FFFFFF]">
        {stepLabels.map((lbl, idx) => {
          const stepNum = (idx + 1) as 1 | 2 | 3;
          const active = step === stepNum;
          const completed = step > stepNum;
          return (
            <li
              key={lbl}
              className={`border-r border-[#E8E2D9] px-3 py-3.5 text-center text-xs font-semibold tracking-wider uppercase last:border-r-0 ${
                active
                  ? 'bg-[#141414] text-[#FAF9F6]'
                  : completed
                    ? 'bg-[#E8E2D9]/45 text-[#141414]'
                    : 'text-[#66635E]'
              }`}
            >
              {lbl}
            </li>
          );
        })}
      </ol>

      <div className="mt-8 border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-10">
        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#141414]">
                {lang === 'fr' ? 'Quel univers souhaitez-vous réserver ?' : 'Which service would you like to book?'}
              </h2>
              <p className="mt-1.5 text-sm text-[#5C5A56]">
                {lang === 'fr'
                  ? 'Sélectionnez la prestation souhaitée pour compléter votre demande.'
                  : 'Select your desired service to complete your inquiry.'}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {(
                [
                  {
                    key: 'residence' as ServiceType,
                    title: lang === 'fr' ? 'Résidence' : 'Residence',
                    desc:
                      lang === 'fr'
                        ? 'Hébergements audités à Yaoundé et Douala.'
                        : 'Curated residences in Yaoundé and Douala.',
                  },
                  {
                    key: 'vehicle' as ServiceType,
                    title: lang === 'fr' ? 'Véhicule avec chauffeur' : 'Vehicle with chauffeur',
                    desc:
                      lang === 'fr'
                        ? 'Berlines et SUV avec chauffeur VIP inclus.'
                        : 'Executive sedans and SUVs with VIP chauffeur.',
                  },
                  {
                    key: 'concierge' as ServiceType,
                    title: lang === 'fr' ? 'Conciergerie' : 'Concierge',
                    desc:
                      lang === 'fr'
                        ? 'Accueil aéroport, intendance, cortèges et événements.'
                        : 'Airport welcome, stewardship, convoys, and events.',
                  },
                ]
              ).map((option) => {
                const selected = serviceType === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => {
                      setServiceType(option.key);
                      setErrors({});
                    }}
                    className={`cursor-pointer border p-6 text-left transition-colors ${
                      selected
                        ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]'
                        : 'border-[#E8E2D9] bg-[#FAF9F6] text-[#141414] hover:border-[#B59A68]'
                    }`}
                  >
                    <span className="block font-display text-2xl font-medium">{option.title}</span>
                    <span
                      className={`mt-2 block text-xs leading-relaxed ${
                        selected ? 'text-[#E8E2D9]/85' : 'text-[#5C5A56]'
                      }`}
                    >
                      {option.desc}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 bg-[#141414] px-7 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
              >
                <span>{lang === 'fr' ? 'Continuer' : 'Continue'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Informations relatives à votre demande' : 'Request details'}
            </h2>

            {serviceType === 'residence' && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="st2-res" className={labelClass}>
                    {t.quickBooking.fields.residence}
                  </label>
                  <select
                    id="st2-res"
                    value={resSlug}
                    onChange={(e) => setResSlug(e.target.value)}
                    className={inputClass}
                  >
                    {residences.map((r) => (
                      <option key={r.id} value={r.slug}>
                        {r.name} — {r.city} ({formatPrice(r.pricePerNightXAF, lang)} {t.common.perNight})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="st2-ci" className={labelClass}>
                    {t.quickBooking.fields.checkIn}
                  </label>
                  <input
                    id="st2-ci"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className={inputClass}
                  />
                  {errors.checkIn && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.checkIn}</p>}
                </div>

                <div>
                  <label htmlFor="st2-co" className={labelClass}>
                    {t.quickBooking.fields.checkOut}
                  </label>
                  <input
                    id="st2-co"
                    type="date"
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className={inputClass}
                  />
                  {errors.checkOut && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.checkOut}</p>}
                </div>

                <div>
                  <label htmlFor="st2-ad" className={labelClass}>
                    {t.quickBooking.fields.adults}
                  </label>
                  <input
                    id="st2-ad"
                    type="number"
                    min={1}
                    max={selectedResidence?.capacity ?? 12}
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className={`${inputClass} tabular-nums`}
                  />
                  {errors.adults && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.adults}</p>}
                </div>

                <div>
                  <label htmlFor="st2-ch" className={labelClass}>
                    {t.quickBooking.fields.children}
                  </label>
                  <input
                    id="st2-ch"
                    type="number"
                    min={0}
                    max={10}
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
              </div>
            )}

            {serviceType === 'vehicle' && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="st2-veh" className={labelClass}>
                    {t.quickBooking.fields.vehicle}
                  </label>
                  <select
                    id="st2-veh"
                    value={vehSlug}
                    onChange={(e) => setVehSlug(e.target.value)}
                    className={inputClass}
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.slug}>
                        {v.name} — {pick(v.categoryLabel)} ({formatPrice(v.pricePerDayXAF, lang)} {t.common.perDay})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="st2-dep" className={labelClass}>
                    {lang === 'fr' ? 'Date de départ' : 'Departure date'}
                  </label>
                  <input
                    id="st2-dep"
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
                  <label htmlFor="st2-time" className={labelClass}>
                    {t.quickBooking.fields.time}
                  </label>
                  <input
                    id="st2-time"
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
                  <label htmlFor="st2-ret" className={labelClass}>
                    {lang === 'fr' ? 'Date de retour (facultatif)' : 'Return date (optional)'}
                  </label>
                  <input
                    id="st2-ret"
                    type="date"
                    min={depDate || today}
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className={inputClass}
                  />
                  {errors.returnDate && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.returnDate}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="st2-pax" className={labelClass}>
                    {t.quickBooking.fields.passengers} (max {selectedVehicle?.seats ?? 6})
                  </label>
                  <input
                    id="st2-pax"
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

                <div>
                  <label htmlFor="st2-pick" className={labelClass}>
                    {t.quickBooking.fields.pickup}
                  </label>
                  <input
                    id="st2-pick"
                    type="text"
                    value={pickupLoc}
                    onChange={(e) => setPickupLoc(e.target.value)}
                    className={inputClass}
                  />
                  {errors.pickupLocation && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.pickupLocation}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="st2-dest" className={labelClass}>
                    {t.quickBooking.fields.destination}
                  </label>
                  <input
                    id="st2-dest"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className={inputClass}
                  />
                  {errors.destination && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.destination}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="st2-trip" className={labelClass}>
                    {lang === 'fr' ? 'Type de déplacement' : 'Trip type'}
                  </label>
                  <input
                    id="st2-trip"
                    type="text"
                    value={tripType}
                    onChange={(e) => setTripType(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {serviceType === 'concierge' && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="st2-con" className={labelClass}>
                    {t.quickBooking.fields.conciergeService}
                  </label>
                  <select
                    id="st2-con"
                    value={conSlug}
                    onChange={(e) => setConSlug(e.target.value)}
                    className={inputClass}
                  >
                    {conciergeList.map((c) => (
                      <option key={c.id} value={c.slug}>
                        {pick(c.title)} ({pick(c.pricingLabel)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="st2-cdate" className={labelClass}>
                    {t.quickBooking.fields.date}
                  </label>
                  <input
                    id="st2-cdate"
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
                  <label htmlFor="st2-cloc" className={labelClass}>
                    {t.quickBooking.fields.city}
                  </label>
                  <input
                    id="st2-cloc"
                    type="text"
                    value={conLoc}
                    onChange={(e) => setConLoc(e.target.value)}
                    className={inputClass}
                  />
                  {errors.location && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.location}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="st2-cdesc" className={labelClass}>
                    {t.quickBooking.fields.need}
                  </label>
                  <textarea
                    id="st2-cdesc"
                    rows={4}
                    value={conDesc}
                    onChange={(e) => setConDesc(e.target.value)}
                    className={inputClass}
                  />
                  {errors.description && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.description}</p>
                  )}
                </div>
              </div>
            )}

            <div className="grid gap-5 border-t border-[#E8E2D9] pt-5 sm:grid-cols-2">
              <div className={serviceType === 'concierge' ? 'sm:col-span-2' : ''}>
                <label htmlFor="st2-name" className={labelClass}>
                  {t.quickBooking.fields.clientName}
                </label>
                <input
                  id="st2-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className={inputClass}
                />
                {errors.clientName && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.clientName}</p>
                )}
              </div>

              {serviceType !== 'concierge' && (
                <div>
                  <label htmlFor="st2-notes" className={labelClass}>
                    {t.quickBooking.fields.notes}
                  </label>
                  <input
                    id="st2-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className={inputClass}
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#141414] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#141414] uppercase"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'fr' ? 'Retour' : 'Back'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (validateStep2()) {
                    setStep(3);
                  }
                }}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 bg-[#141414] px-7 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
              >
                <span>{lang === 'fr' ? 'Voir le récapitulatif' : 'Review summary'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E2D9] pb-4">
              <h2 className="font-display text-2xl font-medium text-[#141414]">
                {lang === 'fr' ? 'Récapitulatif de votre demande' : 'Summary of your request'}
              </h2>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="cursor-pointer text-xs font-semibold tracking-wider text-[#8C7343] uppercase underline-offset-4 hover:underline"
              >
                {lang === 'fr' ? 'Modifier les informations' : 'Edit details'}
              </button>
            </div>

            <div className="border border-[#E8E2D9] bg-[#FAF9F6] p-5">
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#141414]">
                {compiledMessage}
              </pre>
            </div>

            <p className="border border-[#E8E2D9] bg-[#FFFFFF] px-4 py-3 text-xs font-medium text-[#141414]">
              {t.common.notConfirmedYet}
            </p>

            <div className="space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 bg-[#141414] px-6 py-3.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>
                  {lang === 'fr' ? 'Envoyer ma demande sur WhatsApp' : 'Send my request on WhatsApp'}
                </span>
              </a>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5A56] hover:text-[#141414]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Étape précédente' : 'Previous step'}</span>
                </button>

                <div className="flex flex-wrap items-center gap-4">
                  {isAuthenticated && (
                    <button
                      type="button"
                      onClick={handleSaveToWorkspace}
                      disabled={savedToWorkspace}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C7343] hover:text-[#141414] disabled:text-[#1D7A46]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>
                        {savedToWorkspace
                          ? lang === 'fr'
                            ? 'Enregistrée dans mon espace'
                            : 'Saved to dashboard'
                          : lang === 'fr'
                            ? 'Suivre dans mon espace'
                            : 'Save to my dashboard'}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5A56] hover:text-[#141414]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#1D7A46]" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? t.common.copiedFeedback : t.common.copyTextFallback}</span>
                  </button>
                </div>
              </div>
            </div>

            <p className="text-[11px] leading-relaxed text-[#66635E]">{t.common.whatsappNote}</p>
          </div>
        )}
      </div>
    </div>
  );
}
