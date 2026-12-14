import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { SafeImage } from '../components/ui/SafeImage';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { mediaRegistry } from '../data/media';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function EventsPage() {
  const { lang, t } = useLanguage();

  useDocumentTitle({
    title:
      lang === 'fr'
        ? 'Événements de prestige & Délégations — PROLUXIA'
        : 'Prestige Events & Delegations — PROLUXIA',
    description:
      lang === 'fr'
        ? 'Organisation opérationnelle de galas, réceptions privées, sommets d’entreprise et cortèges officiels à Yaoundé et Douala.'
        : 'Operational coordination for galas, private receptions, corporate summits, and official convoys in Yaoundé and Douala.',
    path: '/evenements',
  });

  const formats = [
    {
      num: '01',
      title: lang === 'fr' ? 'Galas & Réceptions privées' : 'Galas & Private Receptions',
      desc:
        lang === 'fr'
          ? 'Accueil protocolaire des invités, coordination de la logistique résidentielle et accompagnement discret sur place à Yaoundé et Douala.'
          : 'Protocol guest reception, residential accommodation logistics, and discreet on-site coordination in Yaoundé and Douala.',
      to: '/conciergerie/evenements-de-prestige',
    },
    {
      num: '02',
      title: lang === 'fr' ? 'Cortèges officiels & Délégations' : 'Official Convoys & Delegations',
      desc:
        lang === 'fr'
          ? 'Déploiement coordonné de berlines et SUV Mercedes-Benz et Toyota avec chauffeurs formés au protocole diplomatique et institutionnel.'
          : 'Coordinated deployment of Mercedes-Benz and Toyota sedans and SUVs with protocol-trained chauffeurs.',
      to: '/conciergerie/corteges-officiels-delegations',
    },
    {
      num: '03',
      title: lang === 'fr' ? 'Accueil d’hôtes internationaux' : 'International Guest Hosting',
      desc:
        lang === 'fr'
          ? 'Prise en charge dès l’atterrissage à Nsimalen ou Douala, installation en villas sélectionnées et coordination en marque blanche pour partenaires.'
          : 'Arrival support from Nsimalen or Douala airports, villa check-in, and white-label delivery for partners.',
      to: '/conciergerie/accueil-aeroport-protocole-vip',
    },
  ];

  const eventWaUrl = buildWhatsAppUrl(
    lang === 'fr'
      ? 'Bonjour Proluxia, je souhaite obtenir un devis personnalisé pour l’organisation logistique d’un événement ou d’une délégation au Cameroun.'
      : 'Hello Proluxia, I would like a tailored quote for event or delegation logistics in Cameroon.'
  );

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: lang === 'fr' ? 'Événements & Expériences' : 'Events & Experiences' },
        ]}
      />

      <div className="grid gap-10 border-b border-[#E8E2D9] pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
            {lang === 'fr' ? 'Délégations & Expériences' : 'Delegations & Experiences'}
          </p>
          <h1 className="font-display text-4xl font-medium text-[#141414] sm:text-5xl">
            {lang === 'fr'
              ? 'Orchestrez vos réceptions et sommets avec rigueur.'
              : 'Orchestrate private receptions and summits with precision.'}
          </h1>
          <p className="text-base leading-relaxed text-[#5C5A56]">
            {lang === 'fr'
              ? 'PROLUXIA coordonne l’hébergement, la flotte multi-véhicules avec chauffeur et l’accueil protocolaire de vos invités lors de vos événements d’entreprise et privés.'
              : 'PROLUXIA aligns accommodation, multi-vehicle chauffeur fleets, and protocol guest reception for corporate summits and private events.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={eventWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>{t.common.requestQuote}</span>
            </a>
            <Link
              to="/reservation?type=concierge&item=evenements-de-prestige"
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#141414] hover:text-[#FAF9F6]"
            >
              <span>{lang === 'fr' ? 'Décrire votre événement' : 'Brief your event'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <SafeImage
            asset={mediaRegistry.vehicleFleet}
            aspectClassName="aspect-[16/10]"
            priority
            showDemoBadge
          />
        </div>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {formats.map((f) => (
          <div
            key={f.num}
            className="flex flex-col justify-between border border-[#E8E2D9] bg-[#FFFFFF] p-7"
          >
            <div>
              <span className="font-mono text-xs text-[#8C7343]">{f.num}</span>
              <h2 className="mt-3 font-display text-2xl font-medium text-[#141414]">{f.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">{f.desc}</p>
            </div>
            <Link
              to={f.to}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:text-[#8C7343]"
            >
              <span>{t.common.learnMore}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
