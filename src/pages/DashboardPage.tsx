import {
  Building2,
  Calendar,
  CarFront,
  Check,
  Copy,
  FileText,
  Mail,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { siteConfig } from '../config/site';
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
import type { ClientRequestStatus } from '../types/auth';

type DashboardTab =
  | 'overview'
  | 'new_request'
  | 'orders'
  | 'schedule'
  | 'personnel'
  | 'support'
  | 'settings';

function resolveTabFromPath(pathname: string): DashboardTab {
  if (pathname.endsWith('/demande') || pathname.endsWith('/request')) return 'new_request';
  if (
    pathname.endsWith('/reservations') ||
    pathname.endsWith('/orders') ||
    pathname.endsWith('/billing')
  )
    return 'orders';
  if (pathname.endsWith('/planning') || pathname.endsWith('/calendar')) return 'schedule';
  if (pathname.includes('/personnel')) return 'personnel';
  if (pathname.endsWith('/support') || pathname.endsWith('/chat')) return 'support';
  if (pathname.endsWith('/parametres') || pathname.endsWith('/settings')) return 'settings';
  return 'overview';
}

export function DashboardPage() {
  const { lang, setLang, pick, t } = useLanguage();
  const { currency, setCurrency, formatPrice } = useCurrency();
  const {
    user,
    requests,
    messages,
    addRequest,
    addSupportMessage,
    updateProfile,
  } = useAuth();
  const location = useLocation();
  const activeTab = resolveTabFromPath(location.pathname);

  const sectionTitles: Record<DashboardTab, { fr: string; en: string }> = {
    overview: { fr: 'Tableau de bord', en: 'Dashboard' },
    new_request: { fr: 'Nouvelle demande', en: 'New inquiry' },
    orders: { fr: 'Mes demandes & Devis', en: 'Requests & Quotes' },
    schedule: { fr: 'Planning & Séjours', en: 'Schedule & Stays' },
    personnel: { fr: 'Personnel & Intendance', en: 'Staff & Stewardship' },
    support: { fr: 'Échanges & Support', en: 'Messages & Support' },
    settings: { fr: 'Paramètres du compte', en: 'Account settings' },
  };

  useDocumentTitle({
    title: `${sectionTitles[activeTab][lang]} — PROLUXIA`,
    description:
      lang === 'fr'
        ? 'Espace de suivi PROLUXIA Cameroun : demandes de résidences, mobilité VIP avec chauffeur et conciergerie.'
        : 'PROLUXIA Cameroon tracking portal: residence requests, VIP chauffeur mobility, and concierge.',
    path: location.pathname,
  });

  const statusLabels: Record<ClientRequestStatus, { fr: string; en: string; style: string }> = {
    sent_whatsapp: {
      fr: 'Préparée · WhatsApp',
      en: 'Prepared · WhatsApp',
      style: 'border-[#E8E2D9] bg-[#FAF9F6] text-[#5C5A56]',
    },
    under_review: {
      fr: 'En cours d’étude',
      en: 'Under review',
      style: 'border-[#D97706]/35 bg-[#FEF3C7]/45 text-[#92400E]',
    },
    quote_ready: {
      fr: 'Devis transmis',
      en: 'Quote ready',
      style: 'border-[#B59A68] bg-[#B59A68]/15 text-[#141414]',
    },
    confirmed: {
      fr: 'Confirmée équipe',
      en: 'Team confirmed',
      style: 'border-[#16A34A]/35 bg-[#DCFCE7]/50 text-[#166534]',
    },
  };

  // Orders filter
  const [filterType, setFilterType] = useState<'all' | ServiceType>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRequests = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return requests.filter((item) => {
      if (filterType !== 'all' && item.serviceType !== filterType) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.reference.toLowerCase().includes(q) &&
        !item.location.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [requests, filterType, searchTerm]);

  // New request composer state
  const residences = useMemo(() => getVisibleResidences(), []);
  const vehicles = useMemo(() => getVisibleVehicles(), []);
  const conciergeList = useMemo(() => getVisibleConciergeServices(), []);
  const today = getTodayISO();

  const [reqType, setReqType] = useState<ServiceType>('residence');
  const [resSlug, setResSlug] = useState(residences[0]?.slug ?? '');
  const [vehSlug, setVehSlug] = useState(vehicles[0]?.slug ?? '');
  const [conSlug, setConSlug] = useState(conciergeList[0]?.slug ?? '');

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const [depDate, setDepDate] = useState('');
  const [pickupTime, setPickupTime] = useState('09:00');
  const [pickupLoc, setPickupLoc] = useState('');
  const [destination, setDestination] = useState('');
  const [passengers, setPassengers] = useState(2);

  const [conDate, setConDate] = useState('');
  const [conLoc, setConLoc] = useState<string>(user?.cityPreference ?? 'Yaoundé');
  const [conDesc, setConDesc] = useState('');

  const [notes, setNotes] = useState('');
  const [reqErrors, setReqErrors] = useState<ValidationErrors>({});
  const [savedRequestUrl, setSavedRequestUrl] = useState<string | null>(null);
  const [savedReference, setSavedReference] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Support state
  const [supportDraft, setSupportDraft] = useState('');

  // Settings state
  const [firstName, setFirstName] = useState(user?.firstName ?? '');
  const [lastName, setLastName] = useState(user?.lastName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [company, setCompany] = useState(user?.company ?? '');
  const [cityPref, setCityPref] = useState<'Yaoundé' | 'Douala' | 'Kribi'>(
    user?.cityPreference ?? 'Yaoundé'
  );
  const [ndaPref, setNdaPref] = useState<boolean>(user?.ndaRequired ?? false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const fullName = `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.trim() || 'Client PROLUXIA';

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleCreateRequest = (e: FormEvent) => {
    e.preventDefault();
    setSavedRequestUrl(null);
    setSavedReference(null);

    if (reqType === 'residence') {
      const res = residences.find((r) => r.slug === resSlug);
      const validation = validateResidenceBooking(
        {
          residenceName: res?.name ?? '',
          checkIn,
          checkOut,
          adults,
          children,
          clientName: fullName,
          maxCapacity: res?.capacity,
        },
        lang
      );
      setReqErrors(validation);
      if (Object.keys(validation).length > 0 || !res) return;

      const nights = calculateNights(checkIn, checkOut);
      const msg = buildResidenceWhatsAppMessage(
        {
          residenceName: res.name,
          location: res.city,
          checkIn: formatDateDisplay(checkIn, lang),
          checkOut: formatDateDisplay(checkOut, lang),
          nights,
          adults,
          children,
          clientName: fullName,
          notes: sanitizeText(notes),
        },
        lang
      );
      const created = addRequest({
        serviceType: 'residence',
        title: res.name,
        location: res.city,
        dateLabel: `${formatDateDisplay(checkIn, lang)} → ${formatDateDisplay(checkOut, lang)} (${nights} ${
          nights > 1 ? t.common.nightsLabel : t.common.nightLabel
        })`,
        summary: `${adults} ${lang === 'fr' ? 'adulte(s)' : 'adult(s)'}, ${children} ${
          lang === 'fr' ? 'enfant(s)' : 'child(ren)'
        }${notes ? ` · ${sanitizeText(notes)}` : ''}`,
        whatsappMessage: msg,
        estimatedXAF: res.pricePerNightXAF ? res.pricePerNightXAF * nights : null,
      });
      setSavedReference(created.reference);
      setSavedRequestUrl(buildWhatsAppUrl(msg));
    } else if (reqType === 'vehicle') {
      const veh = vehicles.find((v) => v.slug === vehSlug);
      const validation = validateVehicleBooking(
        {
          vehicleName: veh?.name ?? '',
          departureDate: depDate,
          pickupTime,
          pickupLocation: pickupLoc,
          destination,
          passengers,
          maxSeats: veh?.seats,
          clientName: fullName,
        },
        lang
      );
      setReqErrors(validation);
      if (Object.keys(validation).length > 0 || !veh) return;

      const msg = buildVehicleWhatsAppMessage(
        {
          vehicleName: veh.name,
          departureDate: formatDateDisplay(depDate, lang),
          pickupTime,
          pickupLocation: sanitizeText(pickupLoc),
          destination: sanitizeText(destination),
          passengers,
          clientName: fullName,
          notes: sanitizeText(notes),
        },
        lang
      );
      const created = addRequest({
        serviceType: 'vehicle',
        title: `${veh.name} (+ Chauffeur VIP)`,
        location: `${sanitizeText(pickupLoc)} → ${sanitizeText(destination)}`,
        dateLabel: `${formatDateDisplay(depDate, lang)} · ${pickupTime}`,
        summary: `${passengers} ${lang === 'fr' ? 'passager(s)' : 'passenger(s)'}`,
        whatsappMessage: msg,
        estimatedXAF: veh.pricePerDayXAF,
      });
      setSavedReference(created.reference);
      setSavedRequestUrl(buildWhatsAppUrl(msg));
    } else {
      const con = conciergeList.find((c) => c.slug === conSlug);
      const validation = validateConciergeBooking(
        {
          serviceName: con ? pick(con.title) : '',
          desiredDate: conDate,
          location: conLoc,
          clientName: fullName,
          description: conDesc,
        },
        lang
      );
      setReqErrors(validation);
      if (Object.keys(validation).length > 0 || !con) return;

      const msg = buildConciergeWhatsAppMessage(
        {
          serviceName: pick(con.title),
          desiredDate: formatDateDisplay(conDate, lang),
          location: sanitizeText(conLoc),
          clientName: fullName,
          description: sanitizeText(conDesc),
        },
        lang
      );
      const created = addRequest({
        serviceType: 'concierge',
        title: pick(con.title),
        location: sanitizeText(conLoc),
        dateLabel: formatDateDisplay(conDate, lang),
        summary: sanitizeText(conDesc),
        whatsappMessage: msg,
        estimatedXAF: con.startingPriceXAF ?? null,
      });
      setSavedReference(created.reference);
      setSavedRequestUrl(buildWhatsAppUrl(msg));
    }
  };

  const handleSupportSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!supportDraft.trim()) return;
    addSupportMessage(supportDraft);
    setSupportDraft('');
  };

  const handleSaveSettings = (e: FormEvent) => {
    e.preventDefault();
    updateProfile({
      firstName: firstName.trim() || user?.firstName,
      lastName: lastName.trim() || user?.lastName,
      phone: phone.trim(),
      company: company.trim() || undefined,
      cityPreference: cityPref,
      ndaRequired: ndaPref,
    });
    setSettingsSaved(true);
    window.setTimeout(() => setSettingsSaved(false), 2500);
  };

  const reviewCount = requests.filter((r) => r.status === 'under_review' || r.status === 'sent_whatsapp').length;
  const readyCount = requests.filter((r) => r.status === 'quote_ready' || r.status === 'confirmed').length;

  const inputClass =
    'mt-1.5 w-full min-h-[42px] border border-[#E8E2D9] bg-[#FAF9F6] px-3 py-2 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';
  const labelClass = 'block text-xs font-semibold tracking-wide text-[#141414] uppercase';

  return (
    <DashboardLayout sectionTitle={sectionTitles[activeTab][lang]}>
      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Structured 3-column summary (strictly derived from workspace state) */}
          <div className="grid border border-[#E8E2D9] bg-[#FFFFFF] sm:grid-cols-3">
            <div className="border-b border-[#E8E2D9] p-6 sm:border-r sm:border-b-0">
              <p className="text-xs font-semibold tracking-wider text-[#66635E] uppercase">
                {lang === 'fr' ? 'Dossiers enregistrés' : 'Recorded inquiries'}
              </p>
              <p className="mt-2 font-display text-4xl font-medium text-[#141414] tabular-nums">
                {requests.length}
              </p>
            </div>
            <div className="border-b border-[#E8E2D9] p-6 sm:border-r sm:border-b-0">
              <p className="text-xs font-semibold tracking-wider text-[#66635E] uppercase">
                {lang === 'fr' ? 'En attente / étude' : 'Pending / review'}
              </p>
              <p className="mt-2 font-display text-4xl font-medium text-[#141414] tabular-nums">
                {reviewCount}
              </p>
            </div>
            <div className="p-6">
              <p className="text-xs font-semibold tracking-wider text-[#66635E] uppercase">
                {lang === 'fr' ? 'Devis / confirmés' : 'Quoted / confirmed'}
              </p>
              <p className="mt-2 font-display text-4xl font-medium text-[#8C7343] tabular-nums">
                {readyCount}
              </p>
            </div>
          </div>

          {user?.role === 'partner' && (
            <div className="border border-[#141414] bg-[#141414] p-6 text-[#FAF9F6] sm:p-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#B59A68] uppercase">
                {lang === 'fr' ? 'Coordination Partenaire & Marque blanche' : 'Partner & White-Label Coordination'}
              </p>
              <h2 className="mt-2 font-display text-2xl font-medium">
                {lang === 'fr'
                  ? 'Une offre structurée pour vos clients et équipes'
                  : 'Structured delivery for your clients and executive teams'}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#E8E2D9]/85">
                {lang === 'fr'
                  ? 'Intervenez en marque blanche avec facturation consolidée ou préservez la relation directe avec vos hôtes à Yaoundé, Douala et Kribi.'
                  : 'Deliver under white-label protocol with unified coordination while preserving direct client relationships in Yaoundé, Douala, and Kribi.'}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`mailto:${siteConfig.contact.emailPartners}`}
                  className="inline-flex min-h-[40px] items-center gap-2 border border-[#B59A68] px-4 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#B59A68] hover:text-[#141414]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{siteConfig.contact.emailPartners}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    lang === 'fr'
                      ? 'Bonjour Proluxia, je vous contacte depuis mon espace Partenaire B2B concernant un dossier en marque blanche.'
                      : 'Hello Proluxia, contacting you from my B2B Partner portal regarding a white-label coordination request.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 bg-[#B59A68] px-4 py-2 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#C6AC7A]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>{lang === 'fr' ? 'Ligne directe Partenaires' : 'Direct Partner Line'}</span>
                </a>
              </div>
            </div>
          )}

          {/* Recent requests table */}
          <div className="border border-[#E8E2D9] bg-[#FFFFFF]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E2D9] px-6 py-4">
              <h2 className="font-display text-2xl font-medium text-[#141414]">
                {lang === 'fr' ? 'Suivi de vos demandes récentes' : 'Recent inquiries'}
              </h2>
              <Link
                to="/espace-client/reservations"
                className="text-xs font-semibold tracking-wider text-[#8C7343] uppercase underline-offset-4 hover:underline"
              >
                {lang === 'fr' ? 'Tout afficher' : 'View all'}
              </Link>
            </div>

            {requests.length === 0 ? (
              <div className="p-8 text-center">
                <p className="font-display text-2xl text-[#141414]">
                  {lang === 'fr' ? 'Aucune demande enregistrée pour le moment' : 'No inquiries recorded yet'}
                </p>
                <p className="mt-2 text-sm text-[#5C5A56]">
                  {lang === 'fr'
                    ? 'Préparez une demande de résidence, véhicule avec chauffeur ou conciergerie pour l’afficher ici et l’envoyer sur WhatsApp.'
                    : 'Prepare a residence, chauffeur vehicle, or concierge request to track it here and send via WhatsApp.'}
                </p>
                <Link
                  to="/espace-client/demande"
                  className="mt-5 inline-flex min-h-[44px] items-center bg-[#141414] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
                >
                  {lang === 'fr' ? 'Créer ma première demande' : 'Create my first inquiry'}
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E2D9] bg-[#FAF9F6] text-[11px] font-semibold tracking-wider text-[#66635E] uppercase">
                      <th className="px-5 py-3">{lang === 'fr' ? 'Réf.' : 'Ref.'}</th>
                      <th className="px-5 py-3">{lang === 'fr' ? 'Prestation' : 'Service'}</th>
                      <th className="px-5 py-3">{lang === 'fr' ? 'Dates / Lieu' : 'Dates / City'}</th>
                      <th className="px-5 py-3 text-right">{lang === 'fr' ? 'Estimation' : 'Estimate'}</th>
                      <th className="px-5 py-3">{lang === 'fr' ? 'Statut' : 'Status'}</th>
                      <th className="px-5 py-3 text-right">{lang === 'fr' ? 'Action' : 'Action'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E2D9]">
                    {requests.slice(0, 5).map((req) => {
                      const st = statusLabels[req.status];
                      return (
                        <tr key={req.id} className="hover:bg-[#FAF9F6]/70">
                          <td className="px-5 py-3.5 font-mono text-xs text-[#141414] tabular-nums">
                            {req.reference}
                            {req.isDemoSeed && (
                              <span className="block text-[10px] font-sans text-[#8C7343]">
                                {lang === 'fr' ? 'Exemple démo' : 'Demo sample'}
                              </span>
                            )}
                          </td>
                          <td className="px-5 py-3.5 font-medium text-[#141414]">{req.title}</td>
                          <td className="px-5 py-3.5 text-xs text-[#5C5A56]">
                            <span className="block">{req.dateLabel}</span>
                            <span className="block text-[#66635E]">{req.location}</span>
                          </td>
                          <td className="px-5 py-3.5 text-right font-medium text-[#141414] tabular-nums">
                            {req.estimatedXAF ? formatPrice(req.estimatedXAF, lang) : t.common.onRequest}
                          </td>
                          <td className="px-5 py-3.5">
                            <span className={`inline-block border px-2 py-0.5 text-[11px] font-medium ${st.style}`}>
                              {st[lang]}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <a
                              href={buildWhatsAppUrl(req.whatsappMessage)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[34px] items-center gap-1.5 border border-[#141414] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#141414] hover:text-[#FAF9F6]"
                            >
                              <WhatsAppIcon className="h-3 w-3 text-[#25D366]" />
                              <span>WhatsApp</span>
                            </a>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* NEW REQUEST TAB */}
      {activeTab === 'new_request' && (
        <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Préparer et enregistrer une demande' : 'Prepare & save an inquiry'}
            </h2>
            <p className="mt-1 text-sm text-[#5C5A56]">
              {lang === 'fr'
                ? 'Le dossier est enregistré dans votre tableau de bord puis prêt pour envoi immédiat à l’équipe sur WhatsApp.'
                : 'The inquiry is saved to your dashboard and prepared for immediate sending to our WhatsApp desk.'}
            </p>
          </div>

          <div role="tablist" className="grid grid-cols-3 border border-[#E8E2D9] bg-[#FAF9F6] p-1">
            {(
              [
                { key: 'residence' as ServiceType, label: t.quickBooking.tabs.residence },
                { key: 'vehicle' as ServiceType, label: t.quickBooking.tabs.vehicle },
                { key: 'concierge' as ServiceType, label: t.quickBooking.tabs.concierge },
              ]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={reqType === tab.key}
                onClick={() => {
                  setReqType(tab.key);
                  setReqErrors({});
                  setSavedRequestUrl(null);
                }}
                className={`min-h-[40px] cursor-pointer px-2 text-xs font-semibold tracking-wider uppercase ${
                  reqType === tab.key ? 'bg-[#141414] text-[#FAF9F6]' : 'text-[#5C5A56] hover:text-[#141414]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleCreateRequest} className="space-y-5" noValidate>
            {reqType === 'residence' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="dash-res" className={labelClass}>
                    {t.quickBooking.fields.residence}
                  </label>
                  <select
                    id="dash-res"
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
                  <label htmlFor="dash-ci" className={labelClass}>
                    {t.quickBooking.fields.checkIn}
                  </label>
                  <input
                    id="dash-ci"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className={inputClass}
                  />
                  {reqErrors.checkIn && <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.checkIn}</p>}
                </div>
                <div>
                  <label htmlFor="dash-co" className={labelClass}>
                    {t.quickBooking.fields.checkOut}
                  </label>
                  <input
                    id="dash-co"
                    type="date"
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className={inputClass}
                  />
                  {reqErrors.checkOut && <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.checkOut}</p>}
                </div>
                <div>
                  <label htmlFor="dash-ad" className={labelClass}>
                    {t.quickBooking.fields.adults}
                  </label>
                  <input
                    id="dash-ad"
                    type="number"
                    min={1}
                    max={12}
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className={`${inputClass} tabular-nums`}
                  />
                  {reqErrors.adults && <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.adults}</p>}
                </div>
                <div>
                  <label htmlFor="dash-ch" className={labelClass}>
                    {t.quickBooking.fields.children}
                  </label>
                  <input
                    id="dash-ch"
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

            {reqType === 'vehicle' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="dash-veh" className={labelClass}>
                    {t.quickBooking.fields.vehicle}
                  </label>
                  <select
                    id="dash-veh"
                    value={vehSlug}
                    onChange={(e) => setVehSlug(e.target.value)}
                    className={inputClass}
                  >
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.slug}>
                        {v.name} — {formatPrice(v.pricePerDayXAF, lang)} {t.common.perDay}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="dash-dep" className={labelClass}>
                    {t.quickBooking.fields.date}
                  </label>
                  <input
                    id="dash-dep"
                    type="date"
                    min={today}
                    value={depDate}
                    onChange={(e) => setDepDate(e.target.value)}
                    className={inputClass}
                  />
                  {reqErrors.departureDate && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.departureDate}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="dash-time" className={labelClass}>
                    {t.quickBooking.fields.time}
                  </label>
                  <input
                    id="dash-time"
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="dash-pick" className={labelClass}>
                    {t.quickBooking.fields.pickup}
                  </label>
                  <input
                    id="dash-pick"
                    type="text"
                    value={pickupLoc}
                    onChange={(e) => setPickupLoc(e.target.value)}
                    className={inputClass}
                  />
                  {reqErrors.pickupLocation && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.pickupLocation}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="dash-dest" className={labelClass}>
                    {t.quickBooking.fields.destination}
                  </label>
                  <input
                    id="dash-dest"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className={inputClass}
                  />
                  {reqErrors.destination && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.destination}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="dash-pax" className={labelClass}>
                    {t.quickBooking.fields.passengers}
                  </label>
                  <input
                    id="dash-pax"
                    type="number"
                    min={1}
                    max={7}
                    value={passengers}
                    onChange={(e) => setPassengers(Number(e.target.value))}
                    className={`${inputClass} tabular-nums`}
                  />
                  {reqErrors.passengers && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.passengers}</p>
                  )}
                </div>
              </div>
            )}

            {reqType === 'concierge' && (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="dash-con" className={labelClass}>
                    {t.quickBooking.fields.conciergeService}
                  </label>
                  <select
                    id="dash-con"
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
                  <label htmlFor="dash-cdate" className={labelClass}>
                    {t.quickBooking.fields.date}
                  </label>
                  <input
                    id="dash-cdate"
                    type="date"
                    min={today}
                    value={conDate}
                    onChange={(e) => setConDate(e.target.value)}
                    className={inputClass}
                  />
                  {reqErrors.desiredDate && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.desiredDate}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="dash-cloc" className={labelClass}>
                    {t.quickBooking.fields.city}
                  </label>
                  <input
                    id="dash-cloc"
                    type="text"
                    value={conLoc}
                    onChange={(e) => setConLoc(e.target.value)}
                    className={inputClass}
                  />
                  {reqErrors.location && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.location}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="dash-cdesc" className={labelClass}>
                    {t.quickBooking.fields.need}
                  </label>
                  <textarea
                    id="dash-cdesc"
                    rows={3}
                    value={conDesc}
                    onChange={(e) => setConDesc(e.target.value)}
                    className={inputClass}
                  />
                  {reqErrors.description && (
                    <p className="mt-1 text-xs text-[#9E2A2B]">{reqErrors.description}</p>
                  )}
                </div>
              </div>
            )}

            {reqType !== 'concierge' && (
              <div>
                <label htmlFor="dash-notes" className={labelClass}>
                  {t.quickBooking.fields.notes}
                </label>
                <input
                  id="dash-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className={inputClass}
                />
              </div>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
            >
              <span>
                {lang === 'fr' ? 'Enregistrer & préparer WhatsApp' : 'Save & prepare WhatsApp'}
              </span>
            </button>
          </form>

          {savedRequestUrl && (
            <div className="border border-[#B59A68] bg-[#FAF9F6] p-5 space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#8C7343] uppercase">
                {lang === 'fr'
                  ? `Dossier ${savedReference} ajouté à votre espace`
                  : `Inquiry ${savedReference} saved to your workspace`}
              </p>
              <p className="text-xs text-[#5C5A56]">{t.common.notConfirmedYet}</p>
              <a
                href={savedRequestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#141414] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{lang === 'fr' ? 'Transmettre sur WhatsApp maintenant' : 'Send on WhatsApp now'}</span>
              </a>
            </div>
          )}
        </div>
      )}

      {/* ORDERS / QUOTES TAB */}
      {activeTab === 'orders' && (
        <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: 'all', label: lang === 'fr' ? 'Tous' : 'All' },
                  { key: 'residence', label: t.quickBooking.tabs.residence },
                  { key: 'vehicle', label: t.quickBooking.tabs.vehicle },
                  { key: 'concierge', label: t.quickBooking.tabs.concierge },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setFilterType(pill.key)}
                  className={`min-h-[36px] cursor-pointer border px-3.5 text-xs font-semibold tracking-wider uppercase ${
                    filterType === pill.key
                      ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]'
                      : 'border-[#E8E2D9] bg-[#FAF9F6] text-[#5C5A56] hover:border-[#B59A68]'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang === 'fr' ? 'Rechercher une référence ou ville...' : 'Search ref or city...'}
              aria-label={lang === 'fr' ? 'Rechercher un dossier' : 'Search inquiry'}
              className="min-h-[40px] w-full border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none sm:w-64"
            />
          </div>

          {filteredRequests.length === 0 ? (
            <div className="border border-[#E8E2D9] bg-[#FAF9F6] p-8 text-center">
              <p className="font-display text-2xl text-[#141414]">
                {lang === 'fr' ? 'Aucun dossier correspondant' : 'No matching inquiries'}
              </p>
              <p className="mt-1 text-sm text-[#5C5A56]">
                {lang === 'fr'
                  ? 'Créez une demande ou ajustez vos filtres.'
                  : 'Create an inquiry or adjust your filters.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredRequests.map((req) => {
                const st = statusLabels[req.status];
                return (
                  <article key={req.id} className="border border-[#E8E2D9] bg-[#FAF9F6] p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#66635E]">
                          <span className="font-mono font-semibold text-[#141414] tabular-nums">
                            {req.reference}
                          </span>
                          <span>·</span>
                          <span>{req.location}</span>
                          <span>·</span>
                          <span>{req.dateLabel}</span>
                          {req.isDemoSeed && (
                            <span className="border border-[#B59A68]/50 px-2 py-0.5 text-[10px] font-semibold text-[#8C7343] uppercase">
                              {lang === 'fr' ? 'Exemple démo' : 'Demo sample'}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-medium text-[#141414]">
                          {req.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#5C5A56]">{req.summary}</p>
                      </div>

                      <div className="text-right space-y-2">
                        <span className={`inline-block border px-2.5 py-1 text-xs font-medium ${st.style}`}>
                          {st[lang]}
                        </span>
                        <p className="text-sm font-semibold text-[#141414] tabular-nums">
                          {req.estimatedXAF
                            ? formatPrice(req.estimatedXAF, lang)
                            : t.common.onRequest}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E8E2D9] pt-4">
                      <a
                        href={buildWhatsAppUrl(req.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-2 bg-[#141414] px-4 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                        <span>{lang === 'fr' ? 'Suivre sur WhatsApp' : 'Follow up on WhatsApp'}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyText(req.whatsappMessage, req.id)}
                        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border border-[#E8E2D9] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#141414] hover:border-[#141414]"
                      >
                        {copiedId === req.id ? (
                          <Check className="h-3.5 w-3.5 text-[#1D7A46]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {copiedId === req.id ? t.common.copiedFeedback : t.quickBooking.copyMessage}
                        </span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SCHEDULE TAB */}
      {activeTab === 'schedule' && (
        <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#141414]">
                {lang === 'fr' ? 'Calendrier de vos demandes' : 'Schedule of requested stays & trips'}
              </h2>
              <p className="mt-1 text-sm text-[#5C5A56]">
                {lang === 'fr'
                  ? 'Vue chronologique des créneaux soumis à la coordination PROLUXIA.'
                  : 'Chronological view of dates submitted to PROLUXIA coordination.'}
              </p>
            </div>
            <Link
              to="/espace-client/demande"
              className="border border-[#141414] px-4 py-2 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#141414] hover:text-[#FAF9F6]"
            >
              {lang === 'fr' ? '+ Ajouter un créneau' : '+ Add date'}
            </Link>
          </div>

          {requests.length === 0 ? (
            <div className="border border-[#E8E2D9] bg-[#FAF9F6] p-8 text-center">
              <Calendar className="mx-auto h-7 w-7 text-[#8C7343]" aria-hidden="true" />
              <p className="mt-3 font-display text-2xl text-[#141414]">
                {lang === 'fr' ? 'Aucun séjour ou transfert planifié' : 'No stays or transfers scheduled'}
              </p>
            </div>
          ) : (
            <ol className="divide-y divide-[#E8E2D9] border border-[#E8E2D9]">
              {requests.map((req) => (
                <li key={req.id} className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#E8E2D9] bg-[#FAF9F6] text-[#8C7343]">
                      {req.serviceType === 'residence' ? (
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                      ) : req.serviceType === 'vehicle' ? (
                        <CarFront className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#8C7343] uppercase">
                        {req.dateLabel} · {req.location}
                      </p>
                      <p className="mt-1 font-display text-xl text-[#141414]">{req.title}</p>
                    </div>
                  </div>
                  <span className={`inline-block border px-2.5 py-1 text-xs font-medium ${statusLabels[req.status].style}`}>
                    {statusLabels[req.status][lang]}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}

      {/* PERSONNEL & STEWARDSHIP TAB (from /user/personnel/*) */}
      {activeTab === 'personnel' && (
        <div className="space-y-6">
          <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Pôles de personnel & intendance assignables' : 'Assignable staff & stewardship poles'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C5A56]">
              {lang === 'fr'
                ? 'Après validation de votre réservation, votre coordinateur PROLUXIA confirme l’identité et les horaires du personnel dédié selon vos besoins.'
                : 'Once your reservation is confirmed, your PROLUXIA coordinator confirms the identity and schedule of dedicated staff assigned to your stay.'}
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {[
                {
                  title: lang === 'fr' ? 'Chauffeur de protocole VIP' : 'VIP Protocol Chauffeur',
                  desc:
                    lang === 'fr'
                      ? 'Inclus systématiquement avec chaque véhicule de la flotte. Ponctualité, présentation soignée et maîtrise des axes Yaoundé / Douala.'
                      : 'Included with every vehicle in our fleet. Punctual, impeccably presented, and fluent across Yaoundé and Douala routes.',
                  cta: lang === 'fr' ? 'Demander un chauffeur' : 'Request a chauffeur',
                  msg:
                    lang === 'fr'
                      ? 'Bonjour Proluxia, je souhaite coordonner la mise à disposition d’un chauffeur de protocole VIP.'
                      : 'Hello Proluxia, I would like to coordinate a VIP protocol chauffeur.',
                },
                {
                  title: lang === 'fr' ? 'Concierge & Majordome privé' : 'Private Concierge & Butler',
                  desc:
                    lang === 'fr'
                      ? 'Accueil personnalisé, approvisionnement, gestion des déplacements et coordination avec chef cuisinier privé sur devis.'
                      : 'Personalized guest welcome, provisioning, schedule alignment, and private chef coordination upon request.',
                  cta: lang === 'fr' ? 'Solliciter un concierge' : 'Request concierge',
                  msg:
                    lang === 'fr'
                      ? 'Bonjour Proluxia, je souhaite obtenir un devis pour un accompagnement concierge / majordome privé.'
                      : 'Hello Proluxia, I would like a quote for private concierge / butler support.',
                },
                {
                  title: lang === 'fr' ? 'Intendance & Entretien résidence' : 'Property Stewardship & Care',
                  desc:
                    lang === 'fr'
                      ? 'Préparation avant arrivée, linge de maison, suivi technique et maintenance discrète des résidences.'
                      : 'Pre-arrival preparation, housekeeping coordination, and discreet technical oversight of residences.',
                  cta: lang === 'fr' ? 'Coordonner l’intendance' : 'Coordinate stewardship',
                  msg:
                    lang === 'fr'
                      ? 'Bonjour Proluxia, je souhaite coordonner l’intendance et l’entretien d’une résidence.'
                      : 'Hello Proluxia, I would like to coordinate residence stewardship and care.',
                },
              ].map((pole) => (
                <div key={pole.title} className="flex flex-col justify-between border border-[#E8E2D9] bg-[#FAF9F6] p-5">
                  <div>
                    <UserCheck className="h-5 w-5 text-[#8C7343]" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-xl font-medium text-[#141414]">
                      {pole.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C5A56]">{pole.desc}</p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(pole.msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-[38px] items-center justify-center border border-[#141414] bg-[#FFFFFF] px-3 py-2 text-[11px] font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#141414] hover:text-[#FAF9F6]"
                  >
                    {pole.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUPPORT / CHAT TAB */}
      {activeTab === 'support' && (
        <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E2D9] pb-4">
            <div>
              <h2 className="font-display text-2xl font-medium text-[#141414]">
                {lang === 'fr' ? 'Échanges & Assistance directe' : 'Messages & Direct Assistance'}
              </h2>
              <p className="mt-1 text-xs text-[#5C5A56]">
                {lang === 'fr'
                  ? 'Notez vos précisions ci-dessous ou transférez instantanément la conversation sur WhatsApp.'
                  : 'Keep local notes below or escalate immediately to our WhatsApp coordination desk.'}
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                lang === 'fr'
                  ? `Bonjour Proluxia, ici ${fullName} depuis mon espace client. Je souhaite échanger avec un conseiller.`
                  : `Hello Proluxia, this is ${fullName} from my member space. I would like to speak with a coordinator.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#141414] px-4 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>{siteConfig.contact.whatsappDisplay}</span>
            </a>
          </div>

          <div className="space-y-3 border border-[#E8E2D9] bg-[#FAF9F6] p-5 max-h-[360px] overflow-y-auto">
            {messages.length === 0 ? (
              <p className="text-sm text-[#5C5A56]">
                {lang === 'fr'
                  ? 'Aucun message local pour le moment. Utilisez le champ ci-dessous pour préparer une note ou ouvrir WhatsApp.'
                  : 'No local messages yet. Use the form below to draft a note or open WhatsApp.'}
              </p>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`border p-3.5 text-sm ${
                    msg.sender === 'user'
                      ? 'ml-auto max-w-[85%] border-[#141414] bg-[#141414] text-[#FAF9F6]'
                      : 'mr-auto max-w-[85%] border-[#E8E2D9] bg-[#FFFFFF] text-[#141414]'
                  }`}
                >
                  <p className="text-[11px] font-semibold tracking-wider uppercase opacity-75">
                    {msg.authorName}
                  </p>
                  <p className="mt-1 leading-relaxed">{msg.body}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleSupportSubmit} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={supportDraft}
              onChange={(e) => setSupportDraft(e.target.value)}
              placeholder={
                lang === 'fr'
                  ? 'Rédiger une note de suivi (sauvegarde locale)...'
                  : 'Write a follow-up note (saved locally)...'
              }
              aria-label={lang === 'fr' ? 'Message de suivi' : 'Follow-up message'}
              className="min-h-[44px] flex-1 border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[44px] cursor-pointer bg-[#141414] px-6 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
            >
              {lang === 'fr' ? 'Ajouter la note' : 'Add note'}
            </button>
          </form>
        </div>
      )}

      {/* SETTINGS TAB */}
      {activeTab === 'settings' && (
        <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Profil & Préférences' : 'Profile & Preferences'}
            </h2>
            <p className="mt-1 text-sm text-[#5C5A56]">
              {lang === 'fr'
                ? 'Gérez vos coordonnées, votre ville de préférence, la langue, la devise et vos exigences de confidentialité.'
                : 'Manage your details, preferred city, language, currency, and confidentiality preferences.'}
            </p>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="set-first" className={labelClass}>
                  {lang === 'fr' ? 'Prénom' : 'First name'}
                </label>
                <input
                  id="set-first"
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="set-last" className={labelClass}>
                  {lang === 'fr' ? 'Nom' : 'Last name'}
                </label>
                <input
                  id="set-last"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="set-phone" className={labelClass}>
                  {lang === 'fr' ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'}
                </label>
                <input
                  id="set-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="set-company" className={labelClass}>
                  {lang === 'fr' ? 'Société / Organisation' : 'Company / Organization'}
                </label>
                <input
                  id="set-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="set-city" className={labelClass}>
                  {lang === 'fr' ? 'Ville principale au Cameroun' : 'Primary city in Cameroon'}
                </label>
                <select
                  id="set-city"
                  value={cityPref}
                  onChange={(e) => setCityPref(e.target.value as 'Yaoundé' | 'Douala' | 'Kribi')}
                  className={inputClass}
                >
                  <option value="Yaoundé">Yaoundé</option>
                  <option value="Douala">Douala</option>
                  <option value="Kribi">Kribi</option>
                </select>
              </div>
              <div className="flex flex-col justify-end gap-2">
                <span className={labelClass}>
                  {lang === 'fr' ? 'Langue & Devise' : 'Language & Currency'}
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setLang('fr')}
                    className={`min-h-[40px] cursor-pointer border px-3 text-xs font-semibold ${
                      lang === 'fr' ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]' : 'border-[#E8E2D9]'
                    }`}
                  >
                    FR
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`min-h-[40px] cursor-pointer border px-3 text-xs font-semibold ${
                      lang === 'en' ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]' : 'border-[#E8E2D9]'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('XAF')}
                    className={`min-h-[40px] cursor-pointer border px-3 text-xs font-semibold ${
                      currency === 'XAF'
                        ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]'
                        : 'border-[#E8E2D9]'
                    }`}
                  >
                    FCFA
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('EUR')}
                    className={`min-h-[40px] cursor-pointer border px-3 text-xs font-semibold ${
                      currency === 'EUR'
                        ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]'
                        : 'border-[#E8E2D9]'
                    }`}
                  >
                    EUR (€)
                  </button>
                </div>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 border border-[#E8E2D9] bg-[#FAF9F6] p-4 text-xs text-[#5C5A56]">
              <input
                type="checkbox"
                checked={ndaPref}
                onChange={(e) => setNdaPref(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#141414]"
              />
              <span>
                <strong className="block text-[#141414]">
                  {lang === 'fr'
                    ? 'Protocole de discrétion renforcé (accord NDA)'
                    : 'Enhanced discretion protocol (NDA agreement)'}
                </strong>
                {lang === 'fr'
                  ? 'Indiquer que mes séjours ou déplacements requièrent une coordination sous accord de confidentialité.'
                  : 'Indicate that my stays and transfers require coordination under a non-disclosure agreement.'}
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[#141414] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'fr' ? 'Enregistrer les modifications' : 'Save preferences'}</span>
              </button>

              {settingsSaved && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D7A46]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Préférences enregistrées' : 'Preferences saved'}</span>
                </span>
              )}
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
}
