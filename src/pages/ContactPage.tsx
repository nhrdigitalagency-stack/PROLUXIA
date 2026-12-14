import { Check, Copy } from 'lucide-react';
import React, { useState } from 'react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { siteConfig } from '../config/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { sanitizeText } from '../lib/formatting';
import { validateContactForm, type ValidationErrors } from '../lib/validation';
import {
  buildContactWhatsAppMessage,
  buildGeneralWhatsAppMessage,
  buildWhatsAppUrl,
} from '../lib/whatsapp';

export function ContactPage() {
  const { lang, pick, t } = useLanguage();

  useDocumentTitle({
    title: lang === 'fr' ? 'Contact & réservations' : 'Contact & bookings',
    description:
      lang === 'fr'
        ? 'Contactez PROLUXIA Cameroun sur WhatsApp (+237 6 52 68 78 40) ou par email pour vos séjours, véhicules avec chauffeur et conciergerie.'
        : 'Contact PROLUXIA Cameroon on WhatsApp (+237 6 52 68 78 40) or by email for residences, chauffeur vehicles, and concierge.',
    path: '/contact',
  });

  const [clientName, setClientName] = useState('');
  const [subject, setSubject] = useState('');
  const [service, setService] = useState(
    lang === 'fr' ? 'Résidences & hébergements' : 'Residences & accommodations'
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [readyMsg, setReadyMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const directWaUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({ clientName, subject, service, message }, lang);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setReadyUrl(null);
      setReadyMsg(null);
      return;
    }

    setErrors({});
    const msg = buildContactWhatsAppMessage(
      {
        clientName: sanitizeText(clientName),
        subject: sanitizeText(subject),
        service,
        message: sanitizeText(message),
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
  const labelClass = 'block text-xs font-semibold tracking-wide text-[#141414] uppercase';

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[{ label: t.common.breadcrumbHome, to: '/' }, { label: t.nav.contact }]}
      />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
          {siteConfig.contact.legalEntity}
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
          {lang === 'fr' ? 'Contacter notre équipe' : 'Contact our team'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
          {lang === 'fr'
            ? 'Pour vérifier une disponibilité, obtenir un devis personnalisé ou étudier un partenariat, échangez directement avec notre équipe.'
            : 'To check availability, request a custom quote, or discuss a partnership, reach out directly to our team.'}
        </p>
      </div>

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
        {/* Verified Contact Info */}
        <div className="space-y-8 lg:col-span-5">
          <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-7">
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Ligne directe WhatsApp' : 'Direct WhatsApp line'}
            </h2>
            <p className="mt-2 text-sm text-[#5C5A56]">
              {lang === 'fr'
                ? 'Toutes les demandes commerciales et réservations sont centralisées sur notre numéro officiel.'
                : 'All commercial inquiries and reservation requests are centralized on our official line.'}
            </p>
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 bg-[#141414] px-5 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span className="tabular-nums">{siteConfig.contact.whatsappDisplay}</span>
            </a>
          </div>

          <dl className="divide-y divide-[#E8E2D9] border-t border-b border-[#E8E2D9] text-sm">
            <div className="py-4">
              <dt className="text-xs font-semibold tracking-wide text-[#8C7343] uppercase">
                {lang === 'fr' ? 'Emails officiels' : 'Official emails'}
              </dt>
              <dd className="mt-1.5 space-y-1">
                <a
                  href={`mailto:${siteConfig.contact.emailClient}`}
                  className="block text-[#141414] hover:text-[#8C7343]"
                >
                  {siteConfig.contact.emailClient}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.emailPartners}`}
                  className="block text-[#5C5A56] hover:text-[#8C7343]"
                >
                  {siteConfig.contact.emailPartners} ({lang === 'fr' ? 'Partenaires' : 'Partners'})
                </a>
              </dd>
            </div>

            <div className="py-4">
              <dt className="text-xs font-semibold tracking-wide text-[#8C7343] uppercase">
                {lang === 'fr' ? 'Lignes complémentaires' : 'Additional lines'}
              </dt>
              <dd className="mt-1.5 space-y-1 tabular-nums text-[#141414]">
                <p>Cameroun : {siteConfig.contact.secondaryPhoneCameroon}</p>
                <p>Canada : {siteConfig.contact.internationalPhoneCanada}</p>
              </dd>
            </div>

            <div className="py-4">
              <dt className="text-xs font-semibold tracking-wide text-[#8C7343] uppercase">
                {lang === 'fr' ? 'Zones d’intervention' : 'Service areas'}
              </dt>
              <dd className="mt-1.5 text-[#5C5A56]">{pick(siteConfig.contact.interventionAreas)}</dd>
            </div>

            <div className="py-4">
              <dt className="text-xs font-semibold tracking-wide text-[#8C7343] uppercase">
                {lang === 'fr' ? 'Représentation internationale' : 'International office'}
              </dt>
              <dd className="mt-1.5 text-[#5C5A56]">{siteConfig.contact.canadaAddress}</dd>
            </div>

            <div className="py-4">
              <dt className="text-xs font-semibold tracking-wide text-[#8C7343] uppercase">
                {lang === 'fr' ? 'Disponibilité' : 'Availability'}
              </dt>
              <dd className="mt-1.5 text-[#5C5A56]">{pick(siteConfig.contact.hours)}</dd>
            </div>
          </dl>
        </div>

        {/* WhatsApp Contact Form */}
        <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-2xl font-medium text-[#141414] sm:text-3xl">
            {lang === 'fr' ? 'Préparer un message WhatsApp' : 'Compose a WhatsApp message'}
          </h2>
          <p className="mt-2 text-sm text-[#5C5A56]">
            {lang === 'fr'
              ? 'Complétez les champs ci-dessous : votre message s’ouvrira directement dans WhatsApp.'
              : 'Complete the fields below to open your structured message directly in WhatsApp.'}
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="ct-name" className={labelClass}>
                  {t.quickBooking.fields.clientName}
                </label>
                <input
                  id="ct-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className={inputClass}
                />
                {errors.clientName && (
                  <p className="mt-1 text-xs text-[#9E2A2B]">{errors.clientName}</p>
                )}
              </div>

              <div>
                <label htmlFor="ct-service" className={labelClass}>
                  {lang === 'fr' ? 'Service concerné' : 'Service of interest'}
                </label>
                <select
                  id="ct-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={inputClass}
                >
                  <option value={lang === 'fr' ? 'Résidences & hébergements' : 'Residences & accommodations'}>
                    {lang === 'fr' ? 'Résidences & hébergements' : 'Residences & accommodations'}
                  </option>
                  <option value={lang === 'fr' ? 'Véhicules avec chauffeur' : 'Chauffeur-driven vehicles'}>
                    {lang === 'fr' ? 'Véhicules avec chauffeur' : 'Chauffeur-driven vehicles'}
                  </option>
                  <option value={lang === 'fr' ? 'Conciergerie privée' : 'Private concierge'}>
                    {lang === 'fr' ? 'Conciergerie privée' : 'Private concierge'}
                  </option>
                  <option value={lang === 'fr' ? 'Partenariat / Entreprise' : 'Corporate partnership'}>
                    {lang === 'fr' ? 'Partenariat / Entreprise' : 'Corporate partnership'}
                  </option>
                </select>
                {errors.service && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.service}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="ct-subject" className={labelClass}>
                {lang === 'fr' ? 'Sujet' : 'Subject'}
              </label>
              <input
                id="ct-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={
                  lang === 'fr'
                    ? 'Ex. Séjour à Yaoundé, transfert Nsimalen...'
                    : 'e.g. Yaoundé stay, Nsimalen airport transfer...'
                }
                className={inputClass}
              />
              {errors.subject && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="ct-message" className={labelClass}>
                Message
              </label>
              <textarea
                id="ct-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={inputClass}
              />
              {errors.message && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 bg-[#141414] px-6 py-3.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>
                {lang === 'fr' ? 'Envoyer sur WhatsApp' : 'Send via WhatsApp'}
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
      </div>
    </div>
  );
}
