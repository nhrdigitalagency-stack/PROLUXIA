import type { LocalizedText } from '../types';

export interface QualityStandardBadge {
  id: string;
  code: string;
  title: LocalizedText;
  detail: LocalizedText;
  iconKey: 'shield' | 'car' | 'lock' | 'file';
}

export interface ClientTestimonialItem {
  id: string;
  serviceCategory: 'residences' | 'vehicules' | 'conciergerie';
  serviceLabel: LocalizedText;
  city: string;
  rating: 5 | 4;
  quote: LocalizedText;
  authorLabel: LocalizedText;
  contextLabel: LocalizedText;
  stayPeriod: LocalizedText;
  isPlaceholder: true;
}

export const qualityStandardBadges: QualityStandardBadge[] = [
  {
    id: 'badge-audited-residences',
    code: 'STD-01',
    iconKey: 'shield',
    title: {
      fr: 'Résidences auditées · Standards hôteliers',
      en: 'Audited Residences · Hotel Standards',
    },
    detail: {
      fr: 'Sécurité périmétrique, continuité électrique, fibre haut débit et contrôle qualité avant chaque arrivée.',
      en: 'Perimeter security, backup power continuity, high-speed Wi-Fi, and pre-arrival inspection.',
    },
  },
  {
    id: 'badge-vip-chauffeurs',
    code: 'STD-02',
    iconKey: 'car',
    title: {
      fr: 'Chauffeurs formés au protocole VIP',
      en: 'Protocol-Trained VIP Chauffeurs',
    },
    detail: {
      fr: 'Présentation soignée, ponctualité aéroport (Nsimalen & Douala) et coordination d’itinéraires.',
      en: 'Tailored presentation, punctual airport meet-and-greet, and coordinated executive routing.',
    },
  },
  {
    id: 'badge-confidentiality',
    code: 'STD-03',
    iconKey: 'lock',
    title: {
      fr: 'Confidentialité & Accords de discrétion',
      en: 'Discretion & Confidentiality Protocols',
    },
    detail: {
      fr: 'Traitement réservé des séjours de dirigeants, missions diplomatiques et partenariats en marque blanche.',
      en: 'Discreet coordination for executives, diplomatic visits, and white-label corporate partners.',
    },
  },
  {
    id: 'badge-transparent-billing',
    code: 'STD-04',
    iconKey: 'file',
    title: {
      fr: 'Devis écrit & ordres de mission',
      en: 'Written Quotes & Mission Orders',
    },
    detail: {
      fr: 'Tarifs indicatifs XAF / EUR reconfirmés par écrit avant validation et facturation entreprise dédiée.',
      en: 'Indicative XAF / EUR rates reconfirmed in writing prior to booking with corporate billing support.',
    },
  },
];

// Note de transparence : proluxia-cm.com ne publie pas encore d'avis nominatifs individuels.
// Ces 3 témoignages de démonstration illustrent le format éditorial ; ils sont marqués isPlaceholder: true
// afin d'être remplacés par des avis clients vérifiés et signés avant la mise en ligne définitive.
export const clientTestimonials: ClientTestimonialItem[] = [
  {
    id: 'sample-bastos-stay',
    serviceCategory: 'residences',
    serviceLabel: {
      fr: 'Résidences de prestige',
      en: 'Prestige Residences',
    },
    city: 'Yaoundé · Bastos',
    rating: 5,
    quote: {
      fr: '« Accueil coordonné dès l’aéroport de Nsimalen et installation immédiate dans une villa calme à Bastos, avec continuité énergétique et interlocuteur unique réactif tout au long de la mission. »',
      en: '“Seamless pickup from Nsimalen Airport and immediate check-in at a quiet villa in Bastos, backed by full power continuity and a responsive single coordinator throughout our stay.”',
    },
    authorLabel: {
      fr: 'Exemple de format — Direction régionale',
      en: 'Format Example — Regional Executive',
    },
    contextLabel: {
      fr: 'Séjour professionnel 12 nuits (modèle à remplacer par avis vérifié)',
      en: '12-night business stay (template to replace with verified client quote)',
    },
    stayPeriod: {
      fr: 'Exemple illustratif · Yaoundé',
      en: 'Illustrative template · Yaoundé',
    },
    isPlaceholder: true,
  },
  {
    id: 'sample-douala-mobility',
    serviceCategory: 'vehicules',
    serviceLabel: {
      fr: 'Mobilité avec chauffeur VIP',
      en: 'VIP Chauffeur Mobility',
    },
    city: 'Douala · Bonapriso & Akwa',
    rating: 5,
    quote: {
      fr: '« Véhicule SUV irréprochable, chauffeur ponctuel connaissant parfaitement les axes d’Akwa et de Bonapriso et ajustement fluide de nos horaires entre deux réunions. »',
      en: '“Immaculate executive SUV, punctual chauffeur deeply familiar with Akwa and Bonapriso corridors, and smooth schedule adjustments between back-to-back meetings.”',
    },
    authorLabel: {
      fr: 'Exemple de format — Délégation internationale',
      en: 'Format Example — International Delegation',
    },
    contextLabel: {
      fr: 'Mise à disposition 5 jours avec chauffeur (modèle à remplacer par avis vérifié)',
      en: '5-day chauffeur-driven charter (template to replace with verified client quote)',
    },
    stayPeriod: {
      fr: 'Exemple illustratif · Douala',
      en: 'Illustrative template · Douala',
    },
    isPlaceholder: true,
  },
  {
    id: 'sample-concierge-stewardship',
    serviceCategory: 'conciergerie',
    serviceLabel: {
      fr: 'Conciergerie privée & intendance',
      en: 'Private Concierge & Stewardship',
    },
    city: 'Yaoundé & Douala',
    rating: 5,
    quote: {
      fr: '« Préparation de la résidence avant notre arrivée, gestion discrète de l’intendance quotidienne et transmission claire des ordres de mission en amont. »',
      en: '“Residence prepared ahead of arrival, discreet daily stewardship, and clear mission orders coordinated well in advance.”',
    },
    authorLabel: {
      fr: 'Exemple de format — Partenaire institutionnel',
      en: 'Format Example — Institutional Partner',
    },
    contextLabel: {
      fr: 'Accompagnement mensuel en marque blanche (modèle à remplacer par avis vérifié)',
      en: 'Monthly white-label coordination (template to replace with verified client quote)',
    },
    stayPeriod: {
      fr: 'Exemple illustratif · Cameroun',
      en: 'Illustrative template · Cameroon',
    },
    isPlaceholder: true,
  },
];
