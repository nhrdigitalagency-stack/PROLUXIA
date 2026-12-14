import { Building2, Check, ShieldCheck, UserCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { CurrencySelector } from '../components/ui/CurrencySelector';
import { SafeImage } from '../components/ui/SafeImage';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { siteConfig } from '../config/site';
import { mediaRegistry } from '../data/media';
import { useCurrency } from '../hooks/useCurrency';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { sanitizeText } from '../lib/formatting';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function MembershipPage() {
  const { lang, t } = useLanguage();
  const { formatPrice } = useCurrency();

  useDocumentTitle({
    title:
      lang === 'fr'
        ? 'Adhésion Privée & Corporate — PROLUXIA Cameroun'
        : 'Private & Corporate Membership — PROLUXIA Cameroon',
    description:
      lang === 'fr'
        ? 'Accompagnement privé pour dirigeants et diaspora, et programmes Corporate en marque blanche pour entreprises, ambassades et partenaires.'
        : 'Private lifestyle stewardship for executives and diaspora, and white-label Corporate programs for organizations and partners.',
    path: '/adhesion',
  });

  const [tier, setTier] = useState<'private' | 'corporate'>('private');
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [city, setCity] = useState('Yaoundé & Douala');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError(
        lang === 'fr' ? 'Veuillez indiquer votre nom complet.' : 'Please enter your full name.'
      );
      return;
    }
    setError('');
    const tierLabel =
      tier === 'private'
        ? lang === 'fr'
          ? 'Accompagnement Privé / Intendance'
          : 'Private Membership / Stewardship'
        : lang === 'fr'
          ? 'Partenariat Corporate / Marque blanche'
          : 'Corporate Membership / White-label';

    const msg =
      lang === 'fr'
        ? [
            'Bonjour Proluxia,',
            '',
            `Je souhaite obtenir les modalités et un devis pour : ${tierLabel}.`,
            `Nom : ${sanitizeText(fullName)}`,
            organization.trim() ? `Organisation : ${sanitizeText(organization)}` : '',
            `Villes concernées : ${sanitizeText(city)}`,
            notes.trim() ? `Précisions : ${sanitizeText(notes)}` : '',
          ]
            .filter(Boolean)
            .join('\n')
        : [
            'Hello Proluxia,',
            '',
            `I would like details and a tailored proposal for: ${tierLabel}.`,
            `Name: ${sanitizeText(fullName)}`,
            organization.trim() ? `Organization: ${sanitizeText(organization)}` : '',
            `Cities: ${sanitizeText(city)}`,
            notes.trim() ? `Notes: ${sanitizeText(notes)}` : '',
          ]
            .filter(Boolean)
            .join('\n');

    setWhatsappHref(buildWhatsAppUrl(msg));
  };

  const privateBenefits = [
    {
      fr: 'Interlocuteur unique dédié et coordination directe via WhatsApp',
      en: 'Dedicated single point of contact and direct WhatsApp coordination',
    },
    {
      fr: 'Priorité d’organisation pour résidences sélectionnées et chauffeurs VIP',
      en: 'Priority coordination across curated residences and VIP chauffeurs',
    },
    {
      fr: 'Accueil passerelle aux aéroports de Yaoundé-Nsimalen et Douala',
      en: 'Airport arrival protocol at Yaoundé-Nsimalen and Douala International',
    },
    {
      fr: 'Intendance résidentielle mensuelle (formule indicative dès 250 000 FCFA / mois) ou à la carte',
      en: 'Monthly residential stewardship (from 250,000 XAF / month indicative) or bespoke plan',
    },
    {
      fr: 'Confidentialité stricte et discrétion absolue des agendas privés',
      en: 'Strict confidentiality and discretion for private itineraries',
    },
  ];

  const corporateBenefits = [
    {
      fr: 'Prestation en marque blanche préservant la relation directe avec vos clients',
      en: 'White-label service delivery preserving your direct client relationship',
    },
    {
      fr: 'Logistique complète pour ambassades, ONG, conseils d’administration et délégations',
      en: 'End-to-end logistics for embassies, NGOs, executive boards, and delegations',
    },
    {
      fr: 'Déploiement coordonné de flottes multi-véhicules avec chauffeurs de protocole',
      en: 'Coordinated multi-vehicle deployment with protocol-trained chauffeurs',
    },
    {
      fr: 'Devis détaillés et conditions partenaires confirmés par écrit avant exécution',
      en: 'Itemized quotes and partner agreements confirmed in writing prior to service',
    },
    {
      fr: 'Accès espace Partenaire B2B pour centraliser vos dossiers et échanges',
      en: 'Dedicated B2B Partner portal access to track dossiers and coordination notes',
    },
  ];

  const inputClass =
    'mt-1.5 w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: lang === 'fr' ? 'Adhésion & Programmes' : 'Membership' },
        ]}
      />

      {/* Editorial Hero */}
      <div className="grid gap-10 border-b border-[#E8E2D9] pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
            {lang === 'fr' ? 'Cercle Privé & Programmes Corporate' : 'Private & Corporate Membership'}
          </p>
          <h1 className="font-display text-4xl font-medium text-[#141414] sm:text-5xl">
            {lang === 'fr'
              ? 'Un accompagnement continu, pour vos séjours privés comme pour vos équipes.'
              : 'Continuous private stewardship for individuals and organizations.'}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#5C5A56]">
            {lang === 'fr'
              ? 'Que vous souhaitiez confier l’intendance régulière de vos déplacements au Cameroun ou déployer une prestation en marque blanche pour vos dirigeants et partenaires, PROLUXIA structure un service sur mesure.'
              : 'Whether entrusting your personal stays in Cameroon or deploying white-label hospitality for executives and visiting partners, PROLUXIA structures dedicated support around your standards.'}
          </p>
          <CurrencySelector compact showRateHint />
        </div>

        <div className="lg:col-span-5">
          <SafeImage
            asset={mediaRegistry.conciergeTable}
            aspectClassName="aspect-[4/3]"
            priority
            showDemoBadge
          />
        </div>
      </div>

      {/* Private vs Corporate Membership Comparison */}
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <section className="flex flex-col justify-between border border-[#E8E2D9] bg-[#FFFFFF] p-8">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#8C7343] uppercase">
              <UserCheck className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Pour dirigeants, familles & diaspora' : 'For executives, families & diaspora'}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Adhésion Privée & Intendance' : 'Private Membership & Stewardship'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">
              {lang === 'fr'
                ? 'Un interlocuteur unique pour préparer chacune de vos arrivées à Yaoundé, Douala ou Kribi, coordonner vos résidences et superviser l’intendance.'
                : 'A dedicated coordinator preparing each arrival in Yaoundé, Douala, or Kribi, aligning residences and ongoing property care.'}
            </p>
            <p className="mt-5 border-y border-[#E8E2D9] py-3 text-sm font-semibold text-[#141414] tabular-nums">
              {lang === 'fr'
                ? `Intendance mensuelle dès ${formatPrice(250000, lang)} / mois · Formules annuelles sur devis`
                : `Monthly stewardship from ${formatPrice(250000, lang)} / month · Bespoke terms on quote`}
            </p>
            <ul className="mt-5 space-y-3">
              {privateBenefits.map((b) => (
                <li key={b.fr} className="flex items-start gap-2.5 text-sm text-[#5C5A56]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C7343]" aria-hidden="true" />
                  <span>{b[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => setTier('private')}
            className="mt-8 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
          >
            {lang === 'fr' ? 'Sélectionner l’offre Privée' : 'Select Private Inquiry'}
          </button>
        </section>

        <section className="flex flex-col justify-between border border-[#141414] bg-[#141414] p-8 text-[#FAF9F6]">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.18em] text-[#B59A68] uppercase">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Pour entreprises, hôtels & délégations' : 'For enterprises, hotels & delegations'}</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-medium text-[#FAF9F6]">
              {lang === 'fr' ? 'Programme Corporate & Marque blanche' : 'Corporate & White-Label Program'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#E8E2D9]/85">
              {lang === 'fr'
                ? 'Une offre structurée pour vos équipes, partenaires internationaux, ambassades et ONG, incluant la coordination discrète en marque blanche.'
                : 'A structured solution for your executive teams, embassies, NGOs, and partners, featuring seamless white-label service delivery.'}
            </p>
            <p className="mt-5 border-y border-[#FAF9F6]/15 py-3 text-sm font-semibold text-[#B59A68]">
              {lang === 'fr'
                ? 'Tarification sur devis selon volume, fréquences et SLA convenu'
                : 'Custom quotation based on volume, frequency, and agreed protocol SLA'}
            </p>
            <ul className="mt-5 space-y-3">
              {corporateBenefits.map((b) => (
                <li key={b.fr} className="flex items-start gap-2.5 text-sm text-[#E8E2D9]/90">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B59A68]" aria-hidden="true" />
                  <span>{b[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setTier('corporate')}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center bg-[#B59A68] px-4 py-3 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#C6AC7A]"
            >
              {lang === 'fr' ? 'Demander un devis Corporate' : 'Request Corporate Quote'}
            </button>
            <Link
              to="/connexion"
              className="inline-flex min-h-[46px] items-center justify-center border border-[#FAF9F6]/30 px-4 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:border-[#B59A68] hover:text-[#B59A68]"
            >
              {lang === 'fr' ? 'Portail Partenaire B2B' : 'Partner B2B Portal'}
            </Link>
          </div>
        </section>
      </div>

      {/* Membership Inquiry Form */}
      <section className="mt-16 border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
              {lang === 'fr' ? 'Étude personnalisée' : 'Bespoke Consultation'}
            </p>
            <h2 className="font-display text-3xl font-medium text-[#141414]">
              {lang === 'fr'
                ? 'Échanger sur votre adhésion ou partenariat'
                : 'Discuss your membership or partnership'}
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5A56]">
              {lang === 'fr'
                ? `Chaque demande est étudiée sans engagement. Notre équipe vous répond directement sur WhatsApp (${siteConfig.contact.whatsappDisplay}) ou par e-mail (${siteConfig.contact.emailPartners}).`
                : `Every inquiry is reviewed with no obligation. Our team responds directly via WhatsApp (${siteConfig.contact.whatsappDisplay}) or email (${siteConfig.contact.emailPartners}).`}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7" noValidate>
            <div className="grid grid-cols-2 border border-[#E8E2D9] bg-[#FAF9F6] p-1">
              <button
                type="button"
                onClick={() => setTier('private')}
                className={`min-h-[40px] cursor-pointer text-xs font-semibold tracking-wider uppercase ${
                  tier === 'private' ? 'bg-[#141414] text-[#FAF9F6]' : 'text-[#5C5A56]'
                }`}
              >
                {lang === 'fr' ? 'Offre Privée' : 'Private'}
              </button>
              <button
                type="button"
                onClick={() => setTier('corporate')}
                className={`min-h-[40px] cursor-pointer text-xs font-semibold tracking-wider uppercase ${
                  tier === 'corporate' ? 'bg-[#141414] text-[#FAF9F6]' : 'text-[#5C5A56]'
                }`}
              >
                {lang === 'fr' ? 'Corporate / B2B' : 'Corporate / B2B'}
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="mem-name" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.clientName}
                </label>
                <input
                  id="mem-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="mem-org" className="block text-xs font-semibold uppercase text-[#141414]">
                  {lang === 'fr' ? 'Organisation / Société (facultatif)' : 'Organization (optional)'}
                </label>
                <input
                  id="mem-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="mem-city" className="block text-xs font-semibold uppercase text-[#141414]">
                {lang === 'fr' ? 'Zones d’intervention souhaitées' : 'Preferred cities'}
              </label>
              <input
                id="mem-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="mem-notes" className="block text-xs font-semibold uppercase text-[#141414]">
                {t.quickBooking.fields.need}
              </label>
              <textarea
                id="mem-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  lang === 'fr'
                    ? 'Fréquence des séjours, besoin en véhicules avec chauffeur, gestion de résidence...'
                    : 'Expected stay frequency, chauffeur needs, residential stewardship...'
                }
                className={inputClass}
              />
            </div>

            {error && <p className="text-xs text-[#9E2A2B]">{error}</p>}

            <button
              type="submit"
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
            >
              {lang === 'fr' ? 'Préparer ma demande sur WhatsApp' : 'Prepare request on WhatsApp'}
            </button>

            {whatsappHref && (
              <div className="border border-[#B59A68] bg-[#FAF9F6] p-4 space-y-2.5">
                <p className="text-xs text-[#5C5A56]">{t.common.whatsappNote}</p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#141414] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>{lang === 'fr' ? 'Ouvrir WhatsApp' : 'Open WhatsApp'}</span>
                </a>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
