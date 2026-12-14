import type { ConciergeService } from '../types';
import { mediaRegistry } from './media';

export const conciergeServices: ConciergeService[] = [
  {
    id: 'con-intendance',
    slug: 'conciergerie-privee-intendance',
    visible: true,
    featured: true,
    category: 'intendance',
    categoryLabel: {
      fr: 'Intendance & Résidence',
      en: 'Stewardship & Residence',
    },
    title: {
      fr: 'Conciergerie privée & intendance',
      en: 'Private Concierge & Stewardship',
    },
    pricingLabel: {
      fr: 'Dès 250 000 FCFA / mois',
      en: 'From 250,000 XAF / month',
    },
    startingPriceXAF: 250000,
    shortDescription: {
      fr: 'Un interlocuteur unique pour l’intendance quotidienne, l’organisation de votre séjour, la gestion de propriété et les demandes sur mesure.',
      en: 'A single dedicated point of contact for daily stewardship, stay coordination, property care, and bespoke requests.',
    },
    fullDescription: {
      fr: "Notre pôle de conciergerie privée assure une présence attentive au quotidien pour les résidents, dirigeants et propriétaires exigeants. De la coordination d’un majordome ou d’un chef cuisinier privé à l’approvisionnement et au suivi technique d’une résidence à Yaoundé ou Douala, chaque demande est centralisée auprès d’un interlocuteur unique.",
      en: 'Our private concierge desk provides attentive day-to-day support for guests, executives, and property owners. From coordinating a resident butler or private chef to exclusive sourcing and technical property oversight in Yaoundé or Douala, every request flows through a single point of contact.',
    },
    benefits: [
      { fr: 'Interlocuteur unique et ligne directe WhatsApp', en: 'Single dedicated contact & direct WhatsApp line' },
      { fr: 'Coordination de majordome ou chef privé sur demande', en: 'Butler or private chef coordination upon request' },
      { fr: 'Approvisionnement et logistique du quotidien', en: 'Daily provisioning & residential logistics' },
      { fr: 'Suivi et gestion technique de propriété', en: 'Property oversight & technical coordination' },
    ],
    practicalInfo: [
      { fr: 'Formule mensuelle indicative dès 250 000 FCFA / mois ou forfait journalier sur demande.', en: 'Indicative monthly plan from 250,000 XAF / month or custom daily package.' },
      { fr: 'Intervention à Yaoundé, Douala et Kribi sur coordination préalable.', en: 'Available in Yaoundé, Douala, and Kribi upon prior coordination.' },
    ],
    conditions: [
      { fr: 'Périmètre exact et tarif définis par devis avant démarrage.', en: 'Exact scope and fee agreed by written quote prior to commencement.' },
      { fr: 'Discrétion et confidentialité strictes sur l’ensemble des demandes.', en: 'Strict discretion and confidentiality across all requests.' },
    ],
    images: [mediaRegistry.conciergeTable, mediaRegistry.residenceMoliere],
  },
  {
    id: 'con-accueil-aeroport',
    slug: 'accueil-aeroport-protocole-vip',
    visible: true,
    featured: true,
    category: 'aeroport',
    categoryLabel: {
      fr: 'Aéroport & Protocole',
      en: 'Airport & Protocol',
    },
    title: {
      fr: 'Accueil aéroport & protocole VIP',
      en: 'Airport Welcome & VIP Protocol',
    },
    pricingLabel: {
      fr: 'Sur devis',
      en: 'Upon request',
    },
    startingPriceXAF: null,
    shortDescription: {
      fr: 'Prise en charge fluide dès votre arrivée aux aéroports de Yaoundé-Nsimalen et Douala International avec assistance dédiée.',
      en: 'Seamless arrival support at Yaoundé-Nsimalen and Douala International airports with dedicated protocol assistance.',
    },
    fullDescription: {
      fr: "Communiquez les références de votre vol et le profil des passagers : PROLUXIA coordonne votre accueil à l'aéroport, l'accompagnement pour vos bagages et la jonction immédiate avec votre chauffeur privé afin d'assurer une arrivée sereine dès les premiers instants.",
      en: 'Share your flight details and passenger profile: PROLUXIA coordinates your airport welcome, luggage assistance, and immediate handover to your private chauffeur for a composed arrival from the moment you land.',
    },
    benefits: [
      { fr: 'Accueil personnalisé aux aéroports de Yaoundé-Nsimalen et Douala', en: 'Personalized welcome at Yaoundé-Nsimalen and Douala airports' },
      { fr: 'Suivi des horaires de vol en temps réel', en: 'Flight schedule tracking' },
      { fr: 'Assistance bagages et coordination immédiate avec le chauffeur', en: 'Luggage assistance and seamless chauffeur handover' },
    ],
    practicalInfo: [
      { fr: 'Informations requises : ville, aéroport, numéro de vol, date et nombre de passagers.', en: 'Required details: city, airport, flight number, date, and passenger count.' },
      { fr: 'Chiffrement communiqué avant toute confirmation.', en: 'Custom quote confirmed prior to booking.' },
    ],
    conditions: [
      { fr: 'Prestation chiffrée sur devis selon l’aéroport, le créneau et le nombre de passagers.', en: 'Quoted based on airport, arrival time, and passenger count.' },
    ],
    images: [mediaRegistry.heroArrival, mediaRegistry.conciergeTable],
  },
  {
    id: 'con-transferts',
    slug: 'transferts-aeroport',
    visible: true,
    featured: true,
    category: 'aeroport',
    categoryLabel: {
      fr: 'Aéroport & Protocole',
      en: 'Airport & Protocol',
    },
    title: {
      fr: 'Transferts aéroport privés',
      en: 'Private Airport Transfers',
    },
    pricingLabel: {
      fr: 'Sur devis',
      en: 'Upon request',
    },
    startingPriceXAF: null,
    shortDescription: {
      fr: 'Liaisons directes en berline ou SUV avec chauffeur entre l’aéroport, votre résidence, votre hôtel ou vos bureaux.',
      en: 'Direct chauffeur-driven transfers in sedan or SUV between the airport, your residence, hotel, or offices.',
    },
    fullDescription: {
      fr: 'Que ce soit pour une arrivée tardive, un départ matinal ou le transfert d’un collaborateur international, PROLUXIA organise vos liaisons aéroport à Yaoundé et Douala avec un véhicule adapté au volume de passagers et de bagages.',
      en: 'Whether for a late-night arrival, early departure, or executive transfer, PROLUXIA arranges airport journeys in Yaoundé and Douala with a vehicle matched to your passenger and luggage requirements.',
    },
    benefits: [
      { fr: 'Berlines VIP et SUV adaptés aux bagages', en: 'VIP sedans and SUVs sized for luggage' },
      { fr: 'Ponctualité et itinéraires préparés à l’avance', en: 'Punctuality and pre-planned routing' },
      { fr: 'Possibilité de service en marque blanche pour partenaires', en: 'White-label service option for corporate partners' },
    ],
    practicalInfo: [
      { fr: 'Indiquez le lieu de prise en charge, la destination, la date et le volume de bagages.', en: 'Provide pickup point, destination, date, and luggage volume.' },
    ],
    conditions: [
      { fr: 'Tarif communiqué sur devis selon le trajet et le véhicule sélectionné.', en: 'Rate quoted according to route and selected vehicle.' },
    ],
    images: [mediaRegistry.vehicleFleet, mediaRegistry.heroArrival],
  },
  {
    id: 'con-corteges',
    slug: 'corteges-officiels-delegations',
    visible: true,
    featured: false,
    category: 'protocole',
    categoryLabel: {
      fr: 'Délégations & Événements',
      en: 'Delegations & Events',
    },
    title: {
      fr: 'Cortèges officiels & délégations',
      en: 'Official Convoys & Delegations',
    },
    pricingLabel: {
      fr: 'Sur devis',
      en: 'Upon request',
    },
    startingPriceXAF: null,
    shortDescription: {
      fr: 'Coordination logistique de flottes multi-véhicules pour missions diplomatiques, dirigeants et visites institutionnelles.',
      en: 'Multi-vehicle fleet coordination for diplomatic missions, corporate boards, and institutional visits.',
    },
    fullDescription: {
      fr: 'PROLUXIA structure le déploiement simultané de berlines, SUV VIP et véhicules d’appui logistique avec chauffeurs formés au protocole. Nous collaborons également en marque blanche avec les équipes partenaires souhaitant conserver la relation directe avec leurs invités.',
      en: 'PROLUXIA orchestrates simultaneous deployment of executive sedans, VIP SUVs, and support vehicles with protocol-trained chauffeurs. We also operate under white-label coordination for partner organizations.',
    },
    benefits: [
      { fr: 'Coordination multi-véhicules homogène', en: 'Unified multi-vehicle coordination' },
      { fr: 'Chauffeurs formés au protocole et à la discrétion', en: 'Chauffeurs trained in protocol and discretion' },
      { fr: 'Option de prestation en marque blanche pour partenaires', en: 'White-label partnership delivery option' },
    ],
    practicalInfo: [
      { fr: 'Planification en amont avec point de contact unique.', en: 'Advance planning with a single dedicated coordinator.' },
    ],
    conditions: [
      { fr: 'Périmètre, couverture et tarification confirmés par devis détaillé.', en: 'Scope, coverage, and pricing confirmed via detailed quote.' },
    ],
    images: [mediaRegistry.vehicleFleet, mediaRegistry.heroArrival],
  },
  {
    id: 'con-evenements',
    slug: 'evenements-de-prestige',
    visible: true,
    featured: false,
    category: 'protocole',
    categoryLabel: {
      fr: 'Délégations & Événements',
      en: 'Delegations & Events',
    },
    title: {
      fr: 'Événements de prestige',
      en: 'Prestige Events',
    },
    pricingLabel: {
      fr: 'Sur devis',
      en: 'Upon request',
    },
    startingPriceXAF: null,
    shortDescription: {
      fr: 'Organisation opérationnelle, accueil des invités et logistique mobilité pour réceptions privées et galas d’entreprise.',
      en: 'Operational planning, guest reception, and mobility logistics for private receptions and corporate galas.',
    },
    fullDescription: {
      fr: 'Lors de réceptions privées, sommets d’entreprise ou dîners officiels à Yaoundé et Douala, PROLUXIA prend en charge l’accueil des convives, l’hébergement en résidences sélectionnées et la rotation fluide des véhicules avec chauffeur.',
      en: 'For private receptions, executive summits, or formal dinners in Yaoundé and Douala, PROLUXIA oversees guest reception, residence accommodation, and seamless chauffeur rotations.',
    },
    benefits: [
      { fr: 'Coordination globale hébergement, mobilité et accueil', en: 'Integrated stay, mobility, and guest reception coordination' },
      { fr: 'Interlocuteur unique avant et pendant l’événement', en: 'Single point of contact before and during the event' },
    ],
    practicalInfo: [
      { fr: 'Chiffrage personnalisé selon le nombre d’invités, les dates et la ville.', en: 'Custom quotation based on guest count, dates, and city.' },
    ],
    conditions: [
      { fr: 'Validation sur devis et calendrier convenus à l’avance.', en: 'Confirmed by written quote and agreed operational schedule.' },
    ],
    images: [mediaRegistry.conciergeTable, mediaRegistry.residenceNandi],
  },
];

export function getVisibleConciergeServices(): ConciergeService[] {
  return conciergeServices.filter((s) => s.visible);
}

export function getConciergeServiceBySlug(slug: string): ConciergeService | undefined {
  return conciergeServices.find((s) => s.visible && s.slug === slug);
}
