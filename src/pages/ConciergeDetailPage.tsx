import { Check, Copy } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ConciergeCard } from '../components/cards/ConciergeCard';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CurrencySelector } from '../components/ui/CurrencySelector';
import { SafeImage } from '../components/ui/SafeImage';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { getConciergeServiceBySlug, getVisibleConciergeServices } from '../data/concierge';
import { useCurrency } from '../hooks/useCurrency';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { formatDateDisplay, getTodayISO, sanitizeText } from '../lib/formatting';
import { validateConciergeBooking, type ValidationErrors } from '../lib/validation';
import { buildConciergeWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';

export function ConciergeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, pick, t } = useLanguage();
  const { currency, formatPrice } = useCurrency();
  const service = slug ? getConciergeServiceBySlug(slug) : undefined;
  const related = useMemo(
    () => getVisibleConciergeServices().filter((s) => s.slug !== slug).slice(0, 3),
    [slug]
  );

  useDocumentTitle({
    title: service ? pick(service.title) : lang === 'fr' ? 'Prestation introuvable' : 'Service not found',
    description: service ? pick(service.shortDescription) : '',
    path: `/conciergerie/${slug ?? ''}`,
  });

  const today = getTodayISO();
  const [clientName, setClientName] = useState('');
  const [desiredDate, setDesiredDate] = useState('');
  const [location, setLocation] = useState('Yaoundé');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [readyMsg, setReadyMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!service) {
    return (
      <div className="mx-auto max-w-[920px] px-4 py-24 text-center sm:px-8">
        <h1 className="font-display text-4xl font-medium text-[#141414]">
          {lang === 'fr' ? 'Prestation introuvable' : 'Service not found'}
        </h1>
        <Link
          to="/conciergerie"
          className="mt-8 inline-flex min-h-[44px] items-center justify-center bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase"
        >
          {t.common.backToCatalog}
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateConciergeBooking(
      {
        serviceName: pick(service.title),
        desiredDate,
        location,
        clientName,
        description,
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
    const msg = buildConciergeWhatsAppMessage(
      {
        serviceName: pick(service.title),
        desiredDate: formatDateDisplay(desiredDate, lang),
        location: sanitizeText(location),
        clientName: sanitizeText(clientName),
        description: sanitizeText(description),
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
          { label: t.nav.concierge, to: '/conciergerie' },
          { label: pick(service.title) },
        ]}
      />

      <div className="grid items-start gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
              {pick(service.categoryLabel)}
            </p>
            <h1 className="mt-2 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
              {pick(service.title)}
            </h1>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-base font-semibold tabular-nums text-[#8C7343]">
                  {service.startingPriceXAF
                    ? `${lang === 'fr' ? 'Dès' : 'From'} ${formatPrice(service.startingPriceXAF, lang)} / ${
                        lang === 'fr' ? 'mois' : 'month'
                      }`
                    : pick(service.pricingLabel)}
                </p>
                {service.startingPriceXAF && currency === 'EUR' && (
                  <p className="mt-0.5 text-xs text-[#66635E]">{pick(service.pricingLabel)}</p>
                )}
              </div>
              {service.startingPriceXAF && <CurrencySelector compact showRateHint />}
            </div>
            <p className="mt-5 text-base leading-relaxed text-[#5C5A56]">
              {pick(service.fullDescription)}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {service.images.map((img, i) => (
              <SafeImage key={i} asset={img} aspectClassName="aspect-[4/3]" showDemoBadge={i === 0} />
            ))}
          </div>

          <div>
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Prestations incluses & points forts' : 'Key advantages'}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#141414]">
              {service.benefits.map((b, idx) => (
                <li key={idx} className="border-b border-[#E8E2D9] pb-2.5">
                  {pick(b)}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#141414]">
                {lang === 'fr' ? 'Informations pratiques' : 'Practical details'}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#5C5A56]">
                {service.practicalInfo.map((info, idx) => (
                  <li key={idx}>· {pick(info)}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-medium text-[#141414]">
                {lang === 'fr' ? 'Modalités d’accompagnement' : 'Terms of support'}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#5C5A56]">
                {service.conditions.map((cond, idx) => (
                  <li key={idx}>· {pick(cond)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Demande personnalisée' : 'Bespoke request'}
            </h2>
            <p className="mt-1.5 text-xs text-[#66635E]">
              {lang === 'fr'
                ? 'Précisez votre besoin pour recevoir une confirmation ou un devis sur WhatsApp.'
                : 'Specify your request to receive confirmation or a quote via WhatsApp.'}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="con-service" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.conciergeService}
                </label>
                <input
                  id="con-service"
                  type="text"
                  readOnly
                  value={pick(service.title)}
                  className={`${inputClass} bg-[#E8E2D9]/35 font-medium`}
                />
              </div>

              <div>
                <label htmlFor="con-name" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.clientName}
                </label>
                <input
                  id="con-name"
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
                  <label htmlFor="con-date" className="block text-xs font-semibold uppercase text-[#141414]">
                    {t.quickBooking.fields.date}
                  </label>
                  <input
                    id="con-date"
                    type="date"
                    min={today}
                    value={desiredDate}
                    onChange={(e) => setDesiredDate(e.target.value)}
                    className={inputClass}
                  />
                  {errors.desiredDate && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.desiredDate}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="con-loc" className="block text-xs font-semibold uppercase text-[#141414]">
                    {t.quickBooking.fields.city}
                  </label>
                  <input
                    id="con-loc"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={inputClass}
                  />
                  {errors.location && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{errors.location}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="con-desc" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.need}
                </label>
                <textarea
                  id="con-desc"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={
                    lang === 'fr'
                      ? 'Vol, ville, nombre de passagers, bagages ou attentes particulières...'
                      : 'Flight number, city, guest count, luggage, or bespoke needs...'
                  }
                  className={inputClass}
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.description}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[#141414] px-6 py-3.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{t.common.requestQuote}</span>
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

      {related.length > 0 && (
        <section className="mt-20 border-t border-[#E8E2D9] pt-16">
          <h2 className="font-display text-3xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Prestations associées' : 'Related services'}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {related.map((srv) => (
              <ConciergeCard key={srv.id} service={srv} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
