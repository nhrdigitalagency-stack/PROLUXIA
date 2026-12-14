import type { LocalizedText } from '../types';

export interface CareerOpening {
  id: string;
  title: LocalizedText;
  location: LocalizedText;
  contractType: LocalizedText;
  department: LocalizedText;
  description: LocalizedText;
  requirements: LocalizedText[];
}

export const careerOpenings: CareerOpening[] = [
  {
    id: 'chauffeur-protocole',
    title: {
      fr: 'Chauffeur de Protocole VIP & Berlines de Luxe',
      en: 'VIP Protocol Chauffeur & Executive Sedans',
    },
    location: {
      fr: 'Yaoundé & Douala',
      en: 'Yaoundé & Douala',
    },
    contractType: {
      fr: 'CDI / Prestation Exécutive',
      en: 'Full-time / Executive Assignment',
    },
    department: {
      fr: 'Mobilité VIP',
      en: 'VIP Mobility',
    },
    description: {
      fr: "Conduite de berlines d'apparat et SUV d'élite pour dirigeants, diplomates et invités privés. Maîtrise du protocole, ponctualité exemplaire et discrétion absolue.",
      en: 'Chauffeuring executive sedans and luxury SUVs for corporate leaders, diplomats, and private guests. Mastery of protocol, punctuality, and strict discretion.',
    },
    requirements: [
      {
        fr: 'Expérience confirmée en conduite de direction ou protocole diplomatique',
        en: 'Proven experience in executive chauffeuring or diplomatic protocol',
      },
      {
        fr: 'Maîtrise du français et notions opérationnelles d’anglais',
        en: 'Fluent French and working proficiency in English',
      },
      {
        fr: 'Présentation irréprochable et excellente connaissance de Yaoundé et Douala',
        en: 'Impeccable presentation and strong route knowledge across Yaoundé and Douala',
      },
    ],
  },
  {
    id: 'majordome-prive',
    title: {
      fr: "Majordome Privé & Maître d'Hôtel",
      en: 'Private Butler & Residence Steward',
    },
    location: {
      fr: 'Yaoundé (Bastos / Golf)',
      en: 'Yaoundé (Bastos / Golf)',
    },
    contractType: {
      fr: 'Missions Résidentielles VIP',
      en: 'VIP Residential Missions',
    },
    department: {
      fr: 'Conciergerie & Intendance',
      en: 'Concierge & Stewardship',
    },
    description: {
      fr: "Supervision du service résidentiel, intendance quotidienne de prestige, accueil personnalisé des hôtes et coordination discrète des prestataires sur place.",
      en: 'Oversight of residential hospitality, daily estate stewardship, tailored guest reception, and discreet coordination of on-site service teams.',
    },
    requirements: [
      {
        fr: 'Expérience en hôtellerie de luxe ou service privé haut de gamme',
        en: 'Background in luxury hospitality or private estate service',
      },
      {
        fr: 'Sens aigu du détail, anticipation et respect de la confidentialité (NDA)',
        en: 'Strong eye for detail, anticipation, and strict confidentiality (NDA)',
      },
    ],
  },
  {
    id: 'gestionnaire-proprietes',
    title: {
      fr: 'Gestionnaire de Propriétés & Concierge Balnéaire',
      en: 'Property Manager & Coastal Concierge',
    },
    location: {
      fr: 'Douala & Kribi',
      en: 'Douala & Kribi',
    },
    contractType: {
      fr: 'CDI Temps Plein',
      en: 'Full-time',
    },
    department: {
      fr: 'Patrimoine & Résidences',
      en: 'Residences & Property',
    },
    description: {
      fr: 'Audit qualité des résidences partenaires, préparation avant arrivée, état des lieux d’entrée/sortie et suivi technique des équipements (énergie, connectivité, sécurité).',
      en: 'Quality auditing of partner residences, pre-arrival preparation, check-in/check-out inspections, and technical oversight (power backup, fiber, security).',
    },
    requirements: [
      {
        fr: 'Expérience en gestion immobilière meublée ou accueil hôtelier',
        en: 'Experience in furnished property management or hotel guest relations',
      },
      {
        fr: 'Disponibilité opérationnelle sur Douala et déplacements ponctuels à Kribi',
        en: 'Operational availability in Douala with scheduled missions in Kribi',
      },
    ],
  },
];
