import { Compass, MapPin, PlaneLanding } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { SafeImage } from '../components/ui/SafeImage';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { mediaRegistry } from '../data/media';
import { getVisibleResidences } from '../data/residences';
import { getVisibleVehicles } from '../data/vehicles';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { getTodayISO, sanitizeText } from '../lib/formatting';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function TravelPage() {
  const { lang, t } = useLanguage();

  useDocumentTitle({
    title:
      lang === 'fr'
        ? 'Voyages & Séjours sur mesure — PROLUXIA Cameroun'
        : 'Bespoke Stays & Travel — PROLUXIA Cameroon',
    description:
      lang === 'fr'
        ? 'Composez votre itinéraire sur mesure au Cameroun entre Yaoundé, Douala et Kribi : résidences, accueil aéroport et chauffeur VIP.'
        : 'Design your bespoke Cameroon itinerary across Yaoundé, Douala, and Kribi: residences, airport welcome, and VIP chauffeur.',
    path: '/voyages',
  });

  const residences = getVisibleResidences();
  const vehicles = getVisibleVehicles();

  const [circuit, setCircuit] = useState('Yaoundé → Douala');
  const [arrivalDate, setArrivalDate] = useState('');
  const [residencePref, setResidencePref] = useState(residences[0]?.name ?? '');
  const [vehiclePref, setVehiclePref] = useState(vehicles[0]?.name ?? '');
  const [airportProtocol, setAirportProtocol] = useState(true);
  const [clientName, setClientName] = useState('');
  const [error, setError] = useState('');
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const itineraries = [
    {
      city: 'Yaoundé · Bastos & Golf',
      title:
        lang === 'fr'
          ? 'Séjour diplomatique & missions de direction'
          : 'Diplomatic & Executive Mission Stay',
      desc:
        lang === 'fr'
          ? 'Accueil dès l’aéroport de Yaoundé-Nsimalen, transfert en berline ou SUV de protocole vers Nandi’s Home ou la Résidence Molière, et chauffeur dédié sur agenda.'
          : 'Welcome at Yaoundé-Nsimalen airport, protocol transfer to Nandi’s Home or Résidence Molière, and dedicated chauffeur aligned to your agenda.',
      link: '/residences',
      media: mediaRegistry.residenceNandi,
    },
    {
      city: 'Douala · Bonapriso & Akwa',
      title:
        lang === 'fr'
          ? 'Déplacements d’affaires dans la capitale économique'
          : 'Corporate Travel in the Economic Capital',
      desc:
        lang === 'fr'
          ? 'Prise en charge à l’Aéroport International de Douala, installation à Eden Z (4 chambres) ou résidence sélectionnée, et mobilité fluide entre vos réunions.'
          : 'Pickup at Douala International Airport, stay at 4-bedroom Eden Z or curated residence, and composed transfers between meetings.',
      link: '/vehicules',
      media: mediaRegistry.vehicleFleet,
    },
    {
      city: 'Kribi · Littoral',
      title:
        lang === 'fr'
          ? 'Retraite balnéaire & déplacements sur coordination'
          : 'Coastal Escape & Coordinated Transfers',
      desc:
        lang === 'fr'
          ? 'Liaison privée depuis Yaoundé ou Douala en SUV tout confort (Land Cruiser ou Prado avec chauffeur) et préparation de séjour balnéaire sur mesure.'
          : 'Private chauffeur journey from Yaoundé or Douala in Land Cruiser or Prado SUV with bespoke coastal stay coordination.',
      link: '/conciergerie',
      media: mediaRegistry.heroArrival,
    },
  ];

  const handleCompose = (e: FormEvent) => {
    e.preventDefault();
    if (clientName.trim().length < 2) {
      setError(
        lang === 'fr' ? 'Veuillez saisir votre nom complet.' : 'Please enter your full name.'
      );
      return;
    }
    setError('');
    const msg =
      lang === 'fr'
        ? [
            'Bonjour Proluxia,',
            '',
            'Je souhaite préparer un séjour / itinéraire coordonné au Cameroun :',
            `Itinéraire : ${circuit}`,
            arrivalDate ? `Date d'arrivée souhaitée : ${arrivalDate}` : '',
            `Résidence souhaitée : ${residencePref}`,
            `Véhicule avec chauffeur : ${vehiclePref}`,
            `Accueil aéroport & protocole : ${airportProtocol ? 'Oui' : 'Non'}`,
            `Nom : ${sanitizeText(clientName)}`,
          ]
            .filter(Boolean)
            .join('\n')
        : [
            'Hello Proluxia,',
            '',
            'I would like to plan a coordinated stay & itinerary in Cameroon:',
            `Itinerary: ${circuit}`,
            arrivalDate ? `Preferred arrival date: ${arrivalDate}` : '',
            `Preferred residence: ${residencePref}`,
            `Chauffeur-driven vehicle: ${vehiclePref}`,
            `Airport welcome & protocol: ${airportProtocol ? 'Yes' : 'No'}`,
            `Name: ${sanitizeText(clientName)}`,
          ]
            .filter(Boolean)
            .join('\n');

    setWaUrl(buildWhatsAppUrl(msg));
  };

  const inputClass =
    'mt-1.5 w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: lang === 'fr' ? 'Voyages & Itinéraires' : 'Travel & Itineraries' },
        ]}
      />

      <header className="max-w-3xl border-b border-[#E8E2D9] pb-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
          Yaoundé · Douala · Kribi
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
          {lang === 'fr' ? "L'art de voyager autrement au Cameroun" : 'Tailored stays across Cameroon'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
          {lang === 'fr'
            ? 'Combinez hébergement sélectionné, accueil aéroportuaire et mobilité avec chauffeur VIP dans un parcours unique coordonné de bout en bout.'
            : 'Combine curated residences, airport arrival welcome, and VIP chauffeur mobility into one seamlessly coordinated itinerary.'}
        </p>
      </header>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {itineraries.map((item) => (
          <article
            key={item.city}
            className="flex flex-col justify-between border border-[#E8E2D9] bg-[#FFFFFF]"
          >
            <div>
              <SafeImage asset={item.media} aspectClassName="aspect-[16/10]" showDemoBadge />
              <div className="p-6">
                <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#8C7343] uppercase">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.city}</span>
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#141414]">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">{item.desc}</p>
              </div>
            </div>
            <div className="border-t border-[#E8E2D9] px-6 py-4">
              <Link
                to={item.link}
                className="text-xs font-semibold tracking-wider text-[#141414] uppercase hover:text-[#8C7343]"
              >
                {lang === 'fr' ? 'Explorer cet univers →' : 'Explore options →'}
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Itinerary Composer */}
      <section className="mt-16 border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#8C7343] uppercase">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Compositeur d’itinéraire' : 'Itinerary Composer'}</span>
            </div>
            <h2 className="font-display text-3xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Préparer un séjour combiné' : 'Plan a combined stay & transfer'}
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5A56]">
              {lang === 'fr'
                ? 'Associez votre résidence, votre véhicule avec chauffeur et l’accueil aéroport en un seul message structuré pour notre équipe.'
                : 'Bundle your residence, chauffeur-driven vehicle, and airport welcome into a single structured request.'}
            </p>
            <div className="flex items-start gap-3 border border-[#E8E2D9] bg-[#FAF9F6] p-4 text-xs text-[#5C5A56]">
              <PlaneLanding className="mt-0.5 h-4 w-4 shrink-0 text-[#8C7343]" aria-hidden="true" />
              <span>
                {lang === 'fr'
                  ? 'Aéroports desservis : Yaoundé-Nsimalen (NSI) et Douala International (DLA).'
                  : 'Airports served: Yaoundé-Nsimalen (NSI) and Douala International (DLA).'}
              </span>
            </div>
          </div>

          <form onSubmit={handleCompose} className="space-y-4 lg:col-span-7" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="trv-circuit" className="block text-xs font-semibold uppercase text-[#141414]">
                  {lang === 'fr' ? 'Villes / Parcours' : 'Route / Cities'}
                </label>
                <select
                  id="trv-circuit"
                  value={circuit}
                  onChange={(e) => setCircuit(e.target.value)}
                  className={inputClass}
                >
                  <option value="Yaoundé (Bastos / Golf)">Yaoundé (Bastos / Golf)</option>
                  <option value="Douala (Bonapriso / Akwa)">Douala (Bonapriso / Akwa)</option>
                  <option value="Yaoundé → Douala">Yaoundé → Douala</option>
                  <option value="Douala → Kribi">Douala → Kribi</option>
                  <option value="Yaoundé → Douala → Kribi">Yaoundé → Douala → Kribi</option>
                </select>
              </div>
              <div>
                <label htmlFor="trv-date" className="block text-xs font-semibold uppercase text-[#141414]">
                  {lang === 'fr' ? 'Date souhaitée' : 'Preferred date'}
                </label>
                <input
                  id="trv-date"
                  type="date"
                  min={getTodayISO()}
                  value={arrivalDate}
                  onChange={(e) => setArrivalDate(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="trv-res" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.residence}
                </label>
                <select
                  id="trv-res"
                  value={residencePref}
                  onChange={(e) => setResidencePref(e.target.value)}
                  className={inputClass}
                >
                  {residences.map((r) => (
                    <option key={r.id} value={r.name}>
                      {r.name} ({r.city})
                    </option>
                  ))}
                  <option value={lang === 'fr' ? 'Sur conseil PROLUXIA' : 'Upon PROLUXIA recommendation'}>
                    {lang === 'fr' ? 'Sur conseil de votre équipe' : 'Upon team recommendation'}
                  </option>
                </select>
              </div>
              <div>
                <label htmlFor="trv-veh" className="block text-xs font-semibold uppercase text-[#141414]">
                  {t.quickBooking.fields.vehicle}
                </label>
                <select
                  id="trv-veh"
                  value={vehiclePref}
                  onChange={(e) => setVehiclePref(e.target.value)}
                  className={inputClass}
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-3 border border-[#E8E2D9] bg-[#FAF9F6] p-3.5 text-xs text-[#141414]">
              <input
                type="checkbox"
                checked={airportProtocol}
                onChange={(e) => setAirportProtocol(e.target.checked)}
                className="h-4 w-4 accent-[#141414]"
              />
              <span>
                {lang === 'fr'
                  ? 'Inclure l’accueil aéroport & coordination bagages (Nsimalen ou Douala)'
                  : 'Include airport arrival welcome & luggage handover (Nsimalen or Douala)'}
              </span>
            </label>

            <div>
              <label htmlFor="trv-name" className="block text-xs font-semibold uppercase text-[#141414]">
                {t.quickBooking.fields.clientName}
              </label>
              <input
                id="trv-name"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className={inputClass}
              />
            </div>

            {error && <p className="text-xs text-[#9E2A2B]">{error}</p>}

            <button
              type="submit"
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
            >
              {lang === 'fr' ? 'Préparer cet itinéraire' : 'Prepare itinerary inquiry'}
            </button>

            {waUrl && (
              <div className="border border-[#B59A68] bg-[#FAF9F6] p-4 space-y-2.5">
                <p className="text-xs text-[#5C5A56]">{t.common.whatsappNote}</p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#141414] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>{lang === 'fr' ? 'Envoyer sur WhatsApp' : 'Send on WhatsApp'}</span>
                </a>
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
