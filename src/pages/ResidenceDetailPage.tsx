import { Check, Copy, Expand } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ResidenceCard } from '../components/cards/ResidenceCard';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CurrencySelector } from '../components/ui/CurrencySelector';
import { Lightbox } from '../components/ui/Lightbox';
import { SafeImage } from '../components/ui/SafeImage';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { getResidenceBySlug, getVisibleResidences } from '../data/residences';
import { useCurrency } from '../hooks/useCurrency';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import {
  calculateNights,
  formatDateDisplay,
  getTodayISO,
  sanitizeText,
} from '../lib/formatting';
import { validateResidenceBooking, type ValidationErrors } from '../lib/validation';
import { buildResidenceWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';

export function ResidenceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, pick, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const residence = slug ? getResidenceBySlug(slug) : undefined;
  const similar = useMemo(
    () => getVisibleResidences().filter((r) => r.slug !== slug).slice(0, 3),
    [slug]
  );

  useDocumentTitle({
    title: residence
      ? `${residence.name} — ${residence.city}`
      : lang === 'fr'
        ? 'Résidence introuvable'
        : 'Residence not found',
    description: residence ? pick(residence.shortDescription) : '',
    path: `/residences/${slug ?? ''}`,
  });

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  // Booking form state
  const today = getTodayISO();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [clientName, setClientName] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [readyMsg, setReadyMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!residence) {
    return (
      <div className="mx-auto max-w-[920px] px-4 py-24 text-center sm:px-8">
        <h1 className="font-display text-4xl font-medium text-[#141414]">
          {lang === 'fr' ? 'Résidence introuvable' : 'Residence not found'}
        </h1>
        <p className="mt-4 text-sm text-[#5C5A56]">
          {lang === 'fr'
            ? 'Cette résidence n’est pas disponible ou l’adresse est incorrecte.'
            : 'This residence is unavailable or the URL is invalid.'}
        </p>
        <Link
          to="/residences"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase"
        >
          {t.common.backToCatalog}
        </Link>
      </div>
    );
  }

  const nights = calculateNights(checkIn, checkOut);
  const estimate =
    residence.pricePerNightXAF !== null && nights > 0
      ? residence.pricePerNightXAF * nights
      : null;

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateResidenceBooking(
      {
        residenceName: residence.name,
        checkIn,
        checkOut,
        adults,
        children,
        clientName,
        maxCapacity: residence.capacity,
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
    const msg = buildResidenceWhatsAppMessage(
      {
        residenceName: residence.name,
        location: residence.city,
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
    <div className="mx-auto max-w-[1320px] px-4 py-10 pb-24 sm:px-8 lg:py-14 lg:pb-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: t.nav.residences, to: '/residences' },
          { label: residence.name },
        ]}
      />

      {/* Gallery & Interactive HD Viewer */}
      <div className="space-y-3">
        <div className="grid gap-3 lg:grid-cols-12">
          <div className="relative lg:col-span-8">
            <button
              type="button"
              onClick={() => {
                setPhotoIndex(0);
                setLightboxOpen(true);
              }}
              className="group relative block w-full cursor-pointer text-left"
              aria-label={
                lang === 'fr'
                  ? `Inspecter les finitions de ${residence.name} en haute résolution`
                  : `Inspect ${residence.name} finishes in high resolution`
              }
            >
              <SafeImage
                asset={residence.images[0]}
                aspectClassName="aspect-[16/10]"
                priority
                showDemoBadge
                hoverZoom
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-2 border border-[#FAF9F6]/25 bg-[#141414]/88 px-3.5 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors group-hover:border-[#B59A68] group-hover:text-[#B59A68]">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {lang === 'fr'
                    ? `Visionneuse HD (${residence.images.length})`
                    : `HD Viewer (${residence.images.length})`}
                </span>
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1">
            {residence.images.slice(1, 3).map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setPhotoIndex(i + 1);
                  setLightboxOpen(true);
                }}
                aria-label={
                  img.roomLabel
                    ? pick(img.roomLabel)
                    : `${lang === 'fr' ? 'Voir la photo' : 'View photo'} ${i + 2}`
                }
                className="group relative block w-full cursor-pointer overflow-hidden text-left"
              >
                <SafeImage asset={img} aspectClassName="aspect-[16/10]" hoverZoom />
                {img.roomLabel && (
                  <span className="absolute right-2.5 bottom-2.5 bg-[#141414]/82 px-2.5 py-1 text-[11px] font-medium text-[#FAF9F6]">
                    {pick(img.roomLabel)}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive architectural finish bar & thumbnail strip */}
        <div className="flex flex-col justify-between gap-3 border border-[#E8E2D9] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {residence.images.map((img, idx) => (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => {
                  setPhotoIndex(idx);
                  setLightboxOpen(true);
                }}
                className="group flex shrink-0 cursor-pointer items-center gap-2 border border-[#E8E2D9] bg-[#FAF9F6] p-1 pr-3 text-left transition-colors hover:border-[#B59A68]"
              >
                <img
                  src={img.src}
                  alt={pick(img.alt)}
                  referrerPolicy="no-referrer"
                  className="h-10 w-14 object-cover"
                />
                <span className="max-w-[140px] truncate text-[11px] font-medium text-[#141414] group-hover:text-[#8C7343]">
                  {img.roomLabel ? pick(img.roomLabel) : `#${idx + 1}`}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setPhotoIndex(0);
              setLightboxOpen(true);
            }}
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-2 bg-[#141414] px-4 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === 'fr' ? 'Inspecter les finitions (Zoom HD)' : 'Inspect finishes (HD Zoom)'}
            </span>
          </button>
        </div>
      </div>

      {/* Main layout: Details Left, Booking Right */}
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          <div className="border-b border-[#E8E2D9] pb-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
              {residence.city} · {pick(residence.category)}
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
              {residence.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
              {pick(residence.fullDescription)}
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E8E2D9] pt-6">
              <div>
                <dt className="text-xs text-[#66635E]">
                  {lang === 'fr' ? 'Capacité' : 'Capacity'}
                </dt>
                <dd className="mt-1 font-display text-2xl text-[#141414] tabular-nums">
                  {residence.capacity !== null
                    ? `${residence.capacity} ${t.common.guests}`
                    : lang === 'fr'
                      ? 'Sur confirmation'
                      : 'Confirmed on request'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#66635E]">
                  {lang === 'fr' ? 'Chambres' : 'Bedrooms'}
                </dt>
                <dd className="mt-1 font-display text-2xl text-[#141414] tabular-nums">
                  {residence.bedrooms !== null
                    ? residence.bedrooms
                    : lang === 'fr'
                      ? 'Sur confirmation'
                      : 'On request'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#66635E]">
                  {lang === 'fr' ? 'Salles de bain' : 'Bathrooms'}
                </dt>
                <dd className="mt-1 font-display text-2xl text-[#141414] tabular-nums">
                  {residence.bathrooms !== null
                    ? residence.bathrooms
                    : lang === 'fr'
                      ? 'Sur confirmation'
                      : 'On request'}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Équipements & standards' : 'Amenities & standards'}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {residence.amenities.map((item, idx) => (
                <li
                  key={idx}
                  className="border border-[#E8E2D9] bg-[#FFFFFF] px-4 py-3 text-sm text-[#141414]"
                >
                  {pick(item)}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Conditions de séjour' : 'Stay conditions'}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#5C5A56]">
              {residence.stayConditions.map((cond, idx) => (
                <li key={idx}>· {pick(cond)}</li>
              ))}
            </ul>
            {residence.additionalInfo && (
              <p className="mt-4 border-t border-[#E8E2D9] pt-4 text-sm text-[#5C5A56]">
                {pick(residence.additionalInfo)}
              </p>
            )}
          </div>
        </div>

        {/* Sticky Booking Panel */}
        <aside id="booking-panel" className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8">
            <div className="border-b border-[#E8E2D9] pb-5">
              <div className="mb-4 flex justify-end">
                <CurrencySelector compact showRateHint />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-3xl font-medium tabular-nums text-[#141414]">
                  {formatPrice(residence.pricePerNightXAF, lang)}
                </span>
                {residence.pricePerNightXAF !== null && (
                  <span className="text-xs text-[#66635E]">{t.common.perNight}</span>
                )}
              </div>
              <p className="mt-1.5 text-xs text-[#66635E]">{pick(residence.priceNote)}</p>
            </div>

            <form onSubmit={handleBookingSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="res-checkin" className="block text-xs font-semibold uppercase text-[#141414]">
                    {t.quickBooking.fields.checkIn}
                  </label>
                  <input
                    id="res-checkin"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className={inputClass}
                  />
                  {errors.checkIn && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.checkIn}</p>}
                </div>
                <div>
                  <label htmlFor="res-checkout" className="block text-xs font-semibold uppercase text-[#141414]">
                    {t.quickBooking.fields.checkOut}
                  </label>
                  <input
                    id="res-checkout"
                    type="date"
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className={inputClass}
                  />
                  {errors.checkOut && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.checkOut}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="res-adults" className="block text-xs font-semibold uppercase text-[#141414]">
                    {t.quickBooking.fields.adults}
                  </label>
                  <input
                    id="res-adults"
                    type="number"
                    min={1}
                    max={residence.capacity ?? 12}
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className={`${inputClass} tabular-nums`}
                  />
                </div>
                <div>
                  <label htmlFor="res-children" className="block text-xs font-semibold uppercase text-[#141414]">
                    {t.quickBooking.fields.children}
                  </label>
                  <input
                    id="res-children"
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

              <div>
                <label htmlFor="res-name" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.clientName}
                </label>
                <input
                  id="res-name"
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

              <div>
                <label htmlFor="res-notes" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.notes}
                </label>
                <textarea
                  id="res-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'fr'
                      ? 'Transfert aéroport, heure d’arrivée estimée...'
                      : 'Airport transfer, estimated arrival time...'
                  }
                  className={inputClass}
                />
              </div>

              {nights > 0 && (
                <div className="border border-[#E8E2D9] bg-[#FAF9F6] p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C5A56]">
                      {nights} {nights > 1 ? t.common.nightsLabel : t.common.nightLabel}
                    </span>
                    {estimate !== null && (
                      <span className="font-semibold tabular-nums text-[#141414]">
                        {formatPrice(estimate, lang)}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] text-[#66635E]">{t.common.nonBindingEstimate}</p>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[#141414] px-6 py-3.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>
                  {lang === 'fr'
                    ? 'Vérifier la disponibilité sur WhatsApp'
                    : 'Check availability on WhatsApp'}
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

      {/* Similar residences */}
      {similar.length > 0 && (
        <section className="mt-20 border-t border-[#E8E2D9] pt-16">
          <h2 className="font-display text-3xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Autres résidences à découvrir' : 'Other residences to discover'}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {similar.map((item) => (
              <ResidenceCard key={item.id} residence={item} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile bottom booking bar (compact <= 15% height, clears floating WhatsApp button) */}
      <div className="safe-bottom fixed inset-x-0 bottom-0 z-30 border-t border-[#E8E2D9] bg-[#FAF9F6] px-4 py-3 lg:hidden">
        <div className="flex items-center justify-between gap-4 pr-16">
          <div>
            <p className="text-sm font-semibold tabular-nums text-[#141414]">
              {formatPrice(residence.pricePerNightXAF, lang)}
            </p>
            <p className="text-[11px] text-[#66635E]">{t.common.perNight}</p>
          </div>
          <a
            href="#booking-panel"
            className="inline-flex min-h-[42px] items-center justify-center bg-[#141414] px-5 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase whitespace-nowrap"
          >
            {t.common.book}
          </a>
        </div>
      </div>

      <Lightbox
        images={residence.images}
        currentIndex={photoIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setPhotoIndex}
        title={residence.name}
        subtitle={`${residence.city} · ${pick(residence.category)}`}
      />
    </div>
  );
}
