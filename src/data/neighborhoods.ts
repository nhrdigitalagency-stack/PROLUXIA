import type { LocalizedText } from '../types';

export interface PrestigeNeighborhood {
  id: string;
  city: 'Yaoundé' | 'Douala';
  name: string;
  tagline: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedText[];
  recommendedFor: LocalizedText;
  airportAccess: LocalizedText;
}

export const prestigeNeighborhoods: PrestigeNeighborhood[] = [
  {
    id: 'yde-bastos',
    city: 'Yaoundé',
    name: 'Bastos',
    tagline: {
      fr: 'Quartier diplomatique, institutionnel et résidentiel de référence',
      en: 'Flagship diplomatic, institutional, and residential district',
    },
    description: {
      fr: 'Situé au nord-ouest du centre-ville de Yaoundé, Bastos concentre ambassades, représentations internationales, résidences sécurisées et tables confidentielles. C’est le choix privilégié des délégations, diplomates et dirigeants en mission.',
      en: 'Located northwest of central Yaoundé, Bastos concentrates embassies, international agencies, secure residences, and quiet dining. It is the preferred address for delegations, diplomats, and visiting executives.',
    },
    highlights: [
      { fr: 'Proximité des ambassades et organisations internationales', en: 'Close to embassies and international organizations' },
      { fr: 'Rues résidentielles calmes et environnement sécurisé', en: 'Quiet residential streets and high-security environment' },
      { fr: 'Accès direct vers le centre administratif et les ministères', en: 'Direct access to the administrative center and ministries' },
    ],
    recommendedFor: {
      fr: 'Missions diplomatiques, séjours de direction et délégations officielles',
      en: 'Diplomatic missions, executive stays, and official delegations',
    },
    airportAccess: {
      fr: 'Liaison coordonnée avec chauffeur vers l’aéroport de Yaoundé-Nsimalen',
      en: 'Chauffeur-coordinated transfer to Yaoundé-Nsimalen Airport',
    },
  },
  {
    id: 'yde-golf',
    city: 'Yaoundé',
    name: 'Golf',
    tagline: {
      fr: 'Cadre verdoyant, calme et résidences de maître en retrait',
      en: 'Leafy, tranquil setting with secluded executive residences',
    },
    description: {
      fr: 'Reconnu pour ses grands terrains arborés et sa quiétude, le secteur du Golf offre une atmosphère apaisée à quelques minutes des axes stratégiques de Yaoundé. Idéal pour les séjours prolongés et les voyageurs recherchant discrétion et espace.',
      en: 'Known for tree-lined avenues and serenity, the Golf district offers a calm atmosphere minutes from Yaoundé’s main corridors. Ideal for extended stays and guests prioritizing privacy and space.',
    },
    highlights: [
      { fr: 'Environnement verdoyant et faible densité urbaine', en: 'Lush surroundings and low urban density' },
      { fr: 'Villas et résidences spacieuses adaptées aux séjours longs', en: 'Spacious villas and residences suited to extended visits' },
      { fr: 'Proximité immédiate du quartier Bastos', en: 'Immediate proximity to Bastos' },
    ],
    recommendedFor: {
      fr: 'Séjours prolongés, dirigeants en résidence et déplacements privés en famille',
      en: 'Extended stays, resident executives, and private family visits',
    },
    airportAccess: {
      fr: 'Prise en charge privée dès l’aéroport de Yaoundé-Nsimalen sur réservation',
      en: 'Private pickup from Yaoundé-Nsimalen Airport upon booking',
    },
  },
  {
    id: 'dla-bonapriso',
    city: 'Douala',
    name: 'Bonapriso',
    tagline: {
      fr: 'Élégance résidentielle et proximité de l’aéroport international',
      en: 'Residential poise and immediate access to the international airport',
    },
    description: {
      fr: 'Quartier phare du standing à Douala, Bonapriso réunit avenues arborées, résidences contemporaines, bureaux de représentation et accès fluide vers le plateau administratif de Bonanjo et l’aéroport.',
      en: 'Douala’s premier upscale neighborhood, Bonapriso brings together tree-lined avenues, contemporary residences, executive offices, and quick links to Bonanjo and the airport.',
    },
    highlights: [
      { fr: 'Proximité rapide de l’Aéroport International de Douala', en: 'Fast access to Douala International Airport' },
      { fr: 'Quartier résidentiel calme prisé des cadres expatriés', en: 'Calm residential quarter favored by international executives' },
      { fr: 'Accès direct vers le centre d’affaires de Bonanjo', en: 'Direct link to the Bonanjo business district' },
    ],
    recommendedFor: {
      fr: 'Voyages d’affaires, escales exécutives et séjours résidentiels à Douala',
      en: 'Business travel, executive stopovers, and residential stays in Douala',
    },
    airportAccess: {
      fr: 'Transfert court avec chauffeur depuis l’Aéroport International de Douala',
      en: 'Short chauffeur transfer from Douala International Airport',
    },
  },
  {
    id: 'dla-akwa',
    city: 'Douala',
    name: 'Akwa',
    tagline: {
      fr: 'Cœur économique, sièges sociaux et dynamisme d’affaires',
      en: 'Economic hub, corporate headquarters, and commercial pulse',
    },
    description: {
      fr: 'Centre névralgique des affaires à Douala, Akwa concentre directions générales, établissements bancaires et axes commerciaux. Choisir ce secteur ou ses abords immédiats réduit considérablement les temps de trajet entre vos rendez-vous.',
      en: 'Douala’s commercial nerve center, Akwa hosts corporate headquarters, banking institutions, and primary business corridors—minimizing transit times between meetings.',
    },
    highlights: [
      { fr: 'Implantation centrale au cœur des activités économiques', en: 'Central location at the heart of commercial activity' },
      { fr: 'Proximité des sièges sociaux, banques et pôles de conférence', en: 'Close to corporate headquarters, banks, and conference venues' },
      { fr: 'Jonction fluide avec Bonanjo et Bonapriso avec chauffeur dédié', en: 'Smooth chauffeur connections to Bonanjo and Bonapriso' },
    ],
    recommendedFor: {
      fr: 'Missions commerciales intensives, réunions financières et équipes projet',
      en: 'Intensive commercial missions, financial meetings, and project teams',
    },
    airportAccess: {
      fr: 'Liaison directe avec accueil aéroport à Douala International',
      en: 'Direct transfer with airport welcome at Douala International',
    },
  },
];
