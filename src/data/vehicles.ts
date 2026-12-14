import type { Vehicle } from '../types';
import { mediaRegistry } from './media';

export const vehicles: Vehicle[] = [
  {
    id: 'veh-mercedes-gls',
    slug: 'mercedes-benz-gls',
    visible: true,
    featured: true,
    name: 'Mercedes-Benz GLS',
    brand: 'Mercedes-Benz',
    category: 'SUV VIP',
    categoryLabel: { fr: 'SUV VIP', en: 'VIP SUV' },
    seats: 6,
    chauffeurIncluded: true,
    pricePerDayXAF: 290000,
    priceNote: {
      fr: 'Chauffeur VIP inclus · Tarif public indicatif à la journée, à reconfirmer.',
      en: 'VIP chauffeur included · Indicative public daily rate, subject to confirmation.',
    },
    shortDescription: {
      fr: 'Le vaisseau amiral des SUV de prestige, pensé pour les déplacements officiels, délégations et exigences de grand confort.',
      en: 'Flagship prestige SUV tailored for official visits, delegations, and maximum passenger comfort.',
    },
    fullDescription: {
      fr: 'Mis à disposition exclusivement avec chauffeur VIP formé à la discrétion et au protocole, le Mercedes-Benz GLS offre un habitacle spacieux, une suspension pneumatique feutrée et une prestance adaptée aux rendez-vous de haut niveau à Yaoundé et Douala.',
      en: 'Provided exclusively with a protocol-trained VIP chauffeur, the Mercedes-Benz GLS delivers expansive cabin space, composed air suspension, and commanding presence for high-level appointments in Yaoundé and Douala.',
    },
    specs: [
      { label: { fr: 'Catégorie', en: 'Category' }, value: { fr: 'SUV VIP', en: 'VIP SUV' } },
      { label: { fr: 'Service', en: 'Service' }, value: { fr: 'Chauffeur VIP inclus', en: 'VIP chauffeur included' } },
      { label: { fr: 'Capacité passagers', en: 'Passenger capacity' }, value: { fr: 'Jusqu’à 6 passagers', en: 'Up to 6 passengers' } },
      { label: { fr: 'Zones principales', en: 'Primary zones' }, value: { fr: 'Yaoundé & Douala', en: 'Yaoundé & Douala' } },
    ],
    equipment: [
      { fr: 'Chauffeur en tenue de protocole', en: 'Uniformed protocol chauffeur' },
      { fr: 'Climatisation multizone', en: 'Multi-zone climate control' },
      { fr: 'Sellerie cuir grand confort', en: 'Executive leather interior' },
      { fr: 'Vitres teintées discrétion', en: 'Privacy tinted glass' },
    ],
    bookingConditions: [
      { fr: 'Véhicule mis à disposition avec chauffeur PROLUXIA inclus.', en: 'Provided exclusively with PROLUXIA chauffeur included.' },
      { fr: 'Tarif public indicatif à la journée, reconfirmé selon l’itinéraire.', en: 'Indicative daily rate reconfirmed based on itinerary.' },
      { fr: 'Transferts aéroport et cortèges officiels chiffrés sur devis.', en: 'Airport transfers and official convoys quoted upon request.' },
    ],
    serviceTypes: [
      { fr: 'Mise à disposition à la journée', en: 'Full-day chauffeur disposal' },
      { fr: 'Accueil & transfert aéroport', en: 'Airport welcome & transfer' },
      { fr: 'Cortège & délégation', en: 'Official convoy & delegation' },
    ],
    images: [mediaRegistry.vehicleFleet, mediaRegistry.heroArrival],
  },
  {
    id: 'veh-toyota-fortuner',
    slug: 'toyota-fortuner',
    visible: true,
    featured: false,
    name: 'Toyota Fortuner',
    brand: 'Toyota',
    category: 'SUV confort',
    categoryLabel: { fr: 'SUV confort', en: 'Comfort SUV' },
    seats: 6,
    chauffeurIncluded: true,
    pricePerDayXAF: 250000,
    priceNote: {
      fr: 'Chauffeur VIP inclus · Tarif public indicatif à la journée, à reconfirmer.',
      en: 'VIP chauffeur included · Indicative public daily rate, subject to confirmation.',
    },
    shortDescription: {
      fr: 'SUV polyvalent offrant garde au sol élevée, confort intérieur et fiabilité sur les trajets urbains comme interurbains.',
      en: 'Versatile SUV combining elevated clearance, refined cabin comfort, and reliability for city and intercity travel.',
    },
    fullDescription: {
      fr: 'Accompagné d’un chauffeur expérimenté PROLUXIA, le Toyota Fortuner conjugue aisance urbaine et robustesse pour les missions de terrain, déplacements d’affaires et trajets prolongés au Cameroun.',
      en: 'Driven by an experienced PROLUXIA chauffeur, the Toyota Fortuner pairs urban poise with rugged capability for field missions, business travel, and extended journeys across Cameroon.',
    },
    specs: [
      { label: { fr: 'Catégorie', en: 'Category' }, value: { fr: 'SUV confort', en: 'Comfort SUV' } },
      { label: { fr: 'Service', en: 'Service' }, value: { fr: 'Chauffeur VIP inclus', en: 'VIP chauffeur included' } },
      { label: { fr: 'Capacité passagers', en: 'Passenger capacity' }, value: { fr: 'Jusqu’à 6 passagers', en: 'Up to 6 passengers' } },
      { label: { fr: 'Zones principales', en: 'Primary zones' }, value: { fr: 'Yaoundé, Douala & trajets', en: 'Yaoundé, Douala & intercity' } },
    ],
    equipment: [
      { fr: 'Chauffeur VIP inclus', en: 'VIP chauffeur included' },
      { fr: 'Climatisation avant et arrière', en: 'Front & rear climate control' },
      { fr: 'Grand volume de coffre', en: 'Generous luggage capacity' },
    ],
    bookingConditions: [
      { fr: 'Chauffeur VIP inclus dans le tarif journalier indiqué.', en: 'VIP chauffeur included in the listed daily rate.' },
      { fr: 'Disponibilité et trajet confirmés par notre équipe avant validation.', en: 'Availability and itinerary confirmed by our team prior to booking.' },
    ],
    serviceTypes: [
      { fr: 'Mise à disposition à la journée', en: 'Full-day chauffeur disposal' },
      { fr: 'Missions interurbaines', en: 'Intercity missions' },
    ],
    images: [mediaRegistry.heroArrival, mediaRegistry.vehicleFleet],
  },
  {
    id: 'veh-mercedes-gle',
    slug: 'mercedes-benz-gle',
    visible: true,
    featured: true,
    name: 'Mercedes-Benz GLE',
    brand: 'Mercedes-Benz',
    category: 'SUV VIP',
    categoryLabel: { fr: 'SUV VIP', en: 'VIP SUV' },
    seats: 4,
    chauffeurIncluded: true,
    pricePerDayXAF: 210000,
    priceNote: {
      fr: 'Chauffeur VIP inclus · Tarif public indicatif à la journée, à reconfirmer.',
      en: 'VIP chauffeur included · Indicative public daily rate, subject to confirmation.',
    },
    shortDescription: {
      fr: 'Équilibre idéal entre élégance contemporaine, silence de roulement et agilité urbaine avec chauffeur dédié.',
      en: 'Ideal balance between contemporary elegance, quiet ride quality, and urban agility with dedicated chauffeur.',
    },
    fullDescription: {
      fr: 'Le Mercedes-Benz GLE répond aux attentes des dirigeants et invités VIP recherchant un SUV statutaire, fluide et discret pour leurs rendez-vous à Yaoundé et Douala.',
      en: 'The Mercedes-Benz GLE meets the expectations of executives and VIP guests seeking a refined, smooth, and discreet SUV for appointments in Yaoundé and Douala.',
    },
    specs: [
      { label: { fr: 'Catégorie', en: 'Category' }, value: { fr: 'SUV VIP', en: 'VIP SUV' } },
      { label: { fr: 'Service', en: 'Service' }, value: { fr: 'Chauffeur VIP inclus', en: 'VIP chauffeur included' } },
      { label: { fr: 'Capacité passagers', en: 'Passenger capacity' }, value: { fr: 'Jusqu’à 4 passagers', en: 'Up to 4 passengers' } },
      { label: { fr: 'Zones principales', en: 'Primary zones' }, value: { fr: 'Yaoundé & Douala', en: 'Yaoundé & Douala' } },
    ],
    equipment: [
      { fr: 'Chauffeur VIP bilingue sur demande', en: 'Bilingual VIP chauffeur on request' },
      { fr: 'Intérieur cuir raffiné', en: 'Refined leather cabin' },
      { fr: 'Climatisation automatique', en: 'Automatic climate control' },
    ],
    bookingConditions: [
      { fr: 'Chauffeur VIP inclus dans tous les tarifs journaliers.', en: 'VIP chauffeur included in all daily rates.' },
      { fr: 'Tarif public indicatif à reconfirmer à la réservation.', en: 'Indicative public rate reconfirmed at booking.' },
    ],
    serviceTypes: [
      { fr: 'Déplacements professionnels', en: 'Executive travel' },
      { fr: 'Transferts aéroport', en: 'Airport transfers' },
    ],
    images: [mediaRegistry.vehicleFleet, mediaRegistry.heroArrival],
  },
  {
    id: 'veh-land-cruiser',
    slug: 'toyota-land-cruiser',
    visible: true,
    featured: true,
    name: 'Toyota Land Cruiser',
    brand: 'Toyota',
    category: 'SUV VIP',
    categoryLabel: { fr: 'SUV VIP', en: 'VIP SUV' },
    seats: 6,
    chauffeurIncluded: true,
    pricePerDayXAF: 180000,
    priceNote: {
      fr: 'Chauffeur VIP inclus · Tarif public indicatif à la journée, à reconfirmer.',
      en: 'VIP chauffeur included · Indicative public daily rate, subject to confirmation.',
    },
    shortDescription: {
      fr: 'Référence protocolaire reconnue pour sa robustesse exemplaire, son confort de bord et sa maîtrise sur tous les axes.',
      en: 'Protocol benchmark recognized for exemplary robustness, cabin comfort, and composure across all routes.',
    },
    fullDescription: {
      fr: 'Apprécié des délégations officielles, organisations internationales et dirigeants, le Toyota Land Cruiser avec chauffeur PROLUXIA associe sérénité routière et habitacle généreux.',
      en: 'Favored by official delegations, international organizations, and executives, the chauffeur-driven Toyota Land Cruiser pairs road composure with generous interior volume.',
    },
    specs: [
      { label: { fr: 'Catégorie', en: 'Category' }, value: { fr: 'SUV VIP', en: 'VIP SUV' } },
      { label: { fr: 'Service', en: 'Service' }, value: { fr: 'Chauffeur VIP inclus', en: 'VIP chauffeur included' } },
      { label: { fr: 'Capacité passagers', en: 'Passenger capacity' }, value: { fr: 'Jusqu’à 6 passagers', en: 'Up to 6 passengers' } },
      { label: { fr: 'Zones principales', en: 'Primary zones' }, value: { fr: 'Yaoundé, Douala & Kribi', en: 'Yaoundé, Douala & Kribi' } },
    ],
    equipment: [
      { fr: 'Chauffeur formé au protocole', en: 'Protocol-trained chauffeur' },
      { fr: 'Suspension tout-chemin confortable', en: 'Composed all-route suspension' },
      { fr: 'Climatisation multizone', en: 'Multi-zone air conditioning' },
    ],
    bookingConditions: [
      { fr: 'Service exclusivement avec chauffeur PROLUXIA.', en: 'Provided exclusively with PROLUXIA chauffeur.' },
      { fr: 'Devis sur mesure pour missions hors périmètre urbain.', en: 'Custom quote for out-of-city missions.' },
    ],
    serviceTypes: [
      { fr: 'Délégations & missions', en: 'Delegations & missions' },
      { fr: 'Mise à disposition à la journée', en: 'Full-day disposal' },
    ],
    images: [mediaRegistry.heroArrival, mediaRegistry.vehicleFleet],
  },
  {
    id: 'veh-classe-e-w213',
    slug: 'mercedes-classe-e-w213',
    visible: true,
    featured: true,
    name: 'Mercedes Classe E W213',
    brand: 'Mercedes-Benz',
    category: 'Berline VIP',
    categoryLabel: { fr: 'Berline VIP', en: 'VIP Sedan' },
    seats: 3,
    chauffeurIncluded: true,
    pricePerDayXAF: 170000,
    priceNote: {
      fr: 'Chauffeur VIP inclus · Tarif public indicatif à la journée, à reconfirmer.',
      en: 'VIP chauffeur included · Indicative public daily rate, subject to confirmation.',
    },
    shortDescription: {
      fr: 'Berline exécutive contemporaine dédiée aux déplacements d’affaires, rendez-vous confidentiels et accueils protocolaires.',
      en: 'Contemporary executive sedan dedicated to business travel, confidential meetings, and protocol arrivals.',
    },
    fullDescription: {
      fr: 'La Mercedes Classe E W213 incarne l’élégance sobre des déplacements urbains. Avec votre chauffeur en costume, elle assure ponctualité, calme intérieur et image irréprochable.',
      en: 'The Mercedes E-Class W213 embodies understated urban elegance. With a uniformed chauffeur, it ensures punctuality, cabin quietness, and poised presentation.',
    },
    specs: [
      { label: { fr: 'Catégorie', en: 'Category' }, value: { fr: 'Berline VIP', en: 'VIP Sedan' } },
      { label: { fr: 'Service', en: 'Service' }, value: { fr: 'Chauffeur VIP inclus', en: 'VIP chauffeur included' } },
      { label: { fr: 'Capacité passagers', en: 'Passenger capacity' }, value: { fr: 'Jusqu’à 3 passagers', en: 'Up to 3 passengers' } },
      { label: { fr: 'Zones principales', en: 'Primary zones' }, value: { fr: 'Yaoundé & Douala', en: 'Yaoundé & Douala' } },
    ],
    equipment: [
      { fr: 'Chauffeur VIP en costume', en: 'Tailored VIP chauffeur' },
      { fr: 'Habitacle insonorisé', en: 'Acoustically insulated cabin' },
      { fr: 'Climatisation bi-zone', en: 'Dual-zone climate control' },
    ],
    bookingConditions: [
      { fr: 'Chauffeur inclus dans le tarif journalier.', en: 'Chauffeur included in daily rate.' },
      { fr: 'Tarif à reconfirmer selon la durée et les horaires.', en: 'Rate reconfirmed based on duration and schedule.' },
    ],
    serviceTypes: [
      { fr: 'Rendez-vous d’affaires', en: 'Executive meetings' },
      { fr: 'Transferts aéroport', en: 'Airport transfers' },
    ],
    images: [mediaRegistry.vehicleFleet, mediaRegistry.conciergeTable],
  },
  {
    id: 'veh-classe-e-w212',
    slug: 'mercedes-classe-e-w212',
    visible: true,
    featured: false,
    name: 'Mercedes Classe E W212',
    brand: 'Mercedes-Benz',
    category: 'Berline VIP',
    categoryLabel: { fr: 'Berline VIP', en: 'VIP Sedan' },
    seats: 3,
    chauffeurIncluded: true,
    pricePerDayXAF: 160000,
    priceNote: {
      fr: 'Chauffeur VIP inclus · Tarif public indicatif à la journée, à reconfirmer.',
      en: 'VIP chauffeur included · Indicative public daily rate, subject to confirmation.',
    },
    shortDescription: {
      fr: 'Berline classique et soignée avec chauffeur dédié, adaptée aux trajets quotidiens de direction et transferts privés.',
      en: 'Classic executive sedan with dedicated chauffeur, tailored for daily leadership commutes and private transfers.',
    },
    fullDescription: {
      fr: 'La Mercedes Classe E W212 offre le confort statutaire d’une berline allemande entretenue selon les exigences PROLUXIA, accompagnée d’un chauffeur attentif et ponctuel.',
      en: 'The Mercedes E-Class W212 provides executive sedan comfort maintained to PROLUXIA standards, paired with an attentive and punctual chauffeur.',
    },
    specs: [
      { label: { fr: 'Catégorie', en: 'Category' }, value: { fr: 'Berline VIP', en: 'VIP Sedan' } },
      { label: { fr: 'Service', en: 'Service' }, value: { fr: 'Chauffeur VIP inclus', en: 'VIP chauffeur included' } },
      { label: { fr: 'Capacité passagers', en: 'Passenger capacity' }, value: { fr: 'Jusqu’à 3 passagers', en: 'Up to 3 passengers' } },
      { label: { fr: 'Zones principales', en: 'Primary zones' }, value: { fr: 'Yaoundé & Douala', en: 'Yaoundé & Douala' } },
    ],
    equipment: [
      { fr: 'Chauffeur dédié PROLUXIA', en: 'Dedicated PROLUXIA chauffeur' },
      { fr: 'Intérieur cuir', en: 'Leather interior' },
      { fr: 'Climatisation', en: 'Air conditioning' },
    ],
    bookingConditions: [
      { fr: 'Chauffeur inclus · Tarif indicatif à reconfirmer avant validation.', en: 'Chauffeur included · Indicative rate reconfirmed prior to booking.' },
    ],
    serviceTypes: [
      { fr: 'Déplacements urbains', en: 'Urban executive mobility' },
      { fr: 'Transferts aéroport', en: 'Airport transfers' },
    ],
    images: [mediaRegistry.vehicleFleet, mediaRegistry.heroArrival],
  },
  {
    id: 'veh-land-cruiser-prado',
    slug: 'toyota-land-cruiser-prado',
    visible: true,
    featured: true,
    name: 'Toyota Land Cruiser Prado',
    brand: 'Toyota',
    category: 'SUV VIP',
    categoryLabel: { fr: 'SUV VIP', en: 'VIP SUV' },
    seats: 5,
    chauffeurIncluded: true,
    pricePerDayXAF: 150000,
    priceNote: {
      fr: 'Chauffeur VIP inclus · Tarif public indicatif à la journée, à reconfirmer.',
      en: 'VIP chauffeur included · Indicative public daily rate, subject to confirmation.',
    },
    shortDescription: {
      fr: 'SUV apprécié pour sa polyvalence et sa tenue irréprochable entre quartiers d’affaires et déplacements régionaux.',
      en: 'Versatile VIP SUV prized for poised performance across business districts and regional routes.',
    },
    fullDescription: {
      fr: 'Le Toyota Land Cruiser Prado offre une excellente visibilité, un confort assis soutenu et une fiabilité constante avec chauffeur PROLUXIA à Yaoundé, Douala et sur vos axes de déplacement.',
      en: 'The Toyota Land Cruiser Prado offers commanding visibility, supportive seating, and consistent reliability with a PROLUXIA chauffeur in Yaoundé, Douala, and regional corridors.',
    },
    specs: [
      { label: { fr: 'Catégorie', en: 'Category' }, value: { fr: 'SUV VIP', en: 'VIP SUV' } },
      { label: { fr: 'Service', en: 'Service' }, value: { fr: 'Chauffeur VIP inclus', en: 'VIP chauffeur included' } },
      { label: { fr: 'Capacité passagers', en: 'Passenger capacity' }, value: { fr: 'Jusqu’à 5 passagers', en: 'Up to 5 passengers' } },
      { label: { fr: 'Zones principales', en: 'Primary zones' }, value: { fr: 'Yaoundé, Douala & Kribi', en: 'Yaoundé, Douala & Kribi' } },
    ],
    equipment: [
      { fr: 'Chauffeur VIP inclus', en: 'VIP chauffeur included' },
      { fr: 'Climatisation intégrale', en: 'Full cabin climate control' },
      { fr: 'Espace bagages modulable', en: 'Adaptable luggage compartment' },
    ],
    bookingConditions: [
      { fr: 'Chauffeur inclus · Tarif indicatif à la journée.', en: 'Chauffeur included · Indicative daily rate.' },
    ],
    serviceTypes: [
      { fr: 'Mise à disposition à la journée', en: 'Full-day disposal' },
      { fr: 'Déplacements professionnels', en: 'Corporate missions' },
    ],
    images: [mediaRegistry.heroArrival, mediaRegistry.vehicleFleet],
  },
  {
    id: 'veh-hilux-double-cabine',
    slug: 'toyota-hilux-double-cabine',
    visible: true,
    featured: false,
    name: 'Toyota Hilux double cabine',
    brand: 'Toyota',
    category: 'Utilitaire',
    categoryLabel: { fr: 'Utilitaire', en: 'Utility 4x4' },
    seats: 4,
    chauffeurIncluded: true,
    pricePerDayXAF: 100000,
    priceNote: {
      fr: 'Chauffeur VIP inclus · Tarif public indicatif à la journée, à reconfirmer.',
      en: 'VIP chauffeur included · Indicative public daily rate, subject to confirmation.',
    },
    shortDescription: {
      fr: 'Pick-up double cabine avec chauffeur dédié pour l’appui logistique, les équipes techniques ou les bagages volumineux.',
      en: 'Double-cab utility 4x4 with dedicated chauffeur for logistical support, technical teams, or oversized luggage.',
    },
    fullDescription: {
      fr: 'Intégré aux dispositifs de délégations, de chantiers d’inspection ou d’accompagnement événementiel, le Toyota Hilux double cabine avec chauffeur assure un appui logistique fiable et ponctuel.',
      en: 'Deployed alongside delegation convoys, site visits, or event logistics, the chauffeur-driven Toyota Hilux double cab delivers dependable operational support.',
    },
    specs: [
      { label: { fr: 'Catégorie', en: 'Category' }, value: { fr: 'Utilitaire', en: 'Utility 4x4' } },
      { label: { fr: 'Service', en: 'Service' }, value: { fr: 'Chauffeur inclus', en: 'Chauffeur included' } },
      { label: { fr: 'Capacité passagers', en: 'Passenger capacity' }, value: { fr: 'Jusqu’à 4 passagers', en: 'Up to 4 passengers' } },
      { label: { fr: 'Usage conseillé', en: 'Recommended use' }, value: { fr: 'Logistique & missions terrain', en: 'Logistics & field missions' } },
    ],
    equipment: [
      { fr: 'Chauffeur expérimenté inclus', en: 'Experienced chauffeur included' },
      { fr: 'Benne double cabine', en: 'Double-cab cargo bed' },
      { fr: 'Climatisation', en: 'Air conditioning' },
    ],
    bookingConditions: [
      { fr: 'Chauffeur inclus dans le tarif journalier indiqué.', en: 'Chauffeur included in the listed daily rate.' },
    ],
    serviceTypes: [
      { fr: 'Appui logistique & bagages', en: 'Logistical & luggage support' },
      { fr: 'Missions techniques', en: 'Field operations' },
    ],
    images: [mediaRegistry.vehicleFleet, mediaRegistry.heroArrival],
  },
];

export function getVisibleVehicles(): Vehicle[] {
  return vehicles.filter((v) => v.visible);
}

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((v) => v.visible && v.slug === slug);
}
