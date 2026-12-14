import type { Residence } from '../types';
import { mediaRegistry } from './media';

export const residences: Residence[] = [
  {
    id: 'res-nandis-home',
    slug: 'nandi-s-home',
    visible: true,
    featured: true,
    name: "Nandi's Home",
    city: 'Yaoundé',
    district: 'Quartier résidentiel sécurisé',
    category: {
      fr: 'Résidence avec piscine',
      en: 'Residence with swimming pool',
    },
    shortDescription: {
      fr: 'Résidence sécurisée à Yaoundé dotée d’une piscine profonde, d’espaces de vie soignés et d’une autonomie énergétique complète.',
      en: 'Secure Yaoundé residence featuring a deep swimming pool, refined living spaces, and full power backup.',
    },
    fullDescription: {
      fr: "Nandi's Home accueille jusqu'à quatre voyageurs à Yaoundé dans un cadre calme et sécurisé. Conçue pour les séjours de direction, missions diplomatiques ou déplacements privés, la résidence réunit deux chambres, deux salles de bain, une piscine profonde et les standards techniques essentiels (groupe électrogène, connectivité haut débit et gardiennage).",
      en: "Nandi's Home welcomes up to four guests in Yaoundé within a quiet, secure setting. Tailored for executive stays, diplomatic missions, or private travel, the residence offers two bedrooms, two bathrooms, a deep swimming pool, and essential technical autonomy (generator backup, high-speed internet, and security).",
    },
    capacity: 4,
    bedrooms: 2,
    bathrooms: 2,
    pricePerNightXAF: 87000,
    priceNote: {
      fr: 'Tarif public indicatif par nuit, à reconfirmer avant réservation.',
      en: 'Indicative public nightly rate, subject to confirmation prior to booking.',
    },
    amenities: [
      { fr: 'Piscine profonde', en: 'Deep swimming pool' },
      { fr: 'Sécurité et gardiennage 24/7', en: '24/7 security' },
      { fr: 'Groupe électrogène automatique', en: 'Automatic power generator' },
      { fr: 'Wi-Fi haut débit', en: 'High-speed Wi-Fi' },
      { fr: 'Climatisation intégrale', en: 'Full air conditioning' },
      { fr: 'Cuisine équipée', en: 'Equipped kitchen' },
    ],
    stayConditions: [
      {
        fr: 'Confirmation préalable de disponibilité par l’équipe PROLUXIA sur WhatsApp.',
        en: 'Prior availability confirmation by the PROLUXIA team on WhatsApp.',
      },
      {
        fr: 'Heures d’arrivée et de départ précisées lors de la confirmation de réservation.',
        en: 'Check-in and check-out times specified in the booking confirmation.',
      },
      {
        fr: 'Modalités de paiement et d’annulation détaillées dans le devis ou la confirmation.',
        en: 'Payment and cancellation terms detailed in the quote or booking confirmation.',
      },
    ],
    additionalInfo: {
      fr: 'Possibilité d’associer un véhicule avec chauffeur VIP et un accueil à l’aéroport de Yaoundé-Nsimalen.',
      en: 'Option to pair your stay with a VIP chauffeur vehicle and Yaoundé-Nsimalen airport welcome.',
    },
    images: [
      {
        ...mediaRegistry.residenceNandi,
        roomLabel: { fr: 'Architecture extérieure & piscine', en: 'Exterior Architecture & Pool' },
        finishDetail: {
          fr: 'Finitions architecturales : façade épurée, éclairage de bassin et terrasse en pierre naturelle (visuel de démonstration).',
          en: 'Architectural finishes: clean contemporary facade, illuminated deep pool, and stone terrace (demo visual).',
        },
      },
      {
        ...mediaRegistry.residenceMoliere,
        roomLabel: { fr: 'Salon principal & décoration intérieure', en: 'Main Lounge & Interior Design' },
        finishDetail: {
          fr: 'Décoration : enduits ivoire, menuiserie en bois de noyer, suspensions en laiton brossé et assises sur mesure (visuel de démonstration).',
          en: 'Interior design: warm ivory plaster, walnut woodwork, brushed brass lighting, and bespoke seating (demo visual).',
        },
      },
      {
        ...mediaRegistry.residenceEden,
        roomLabel: { fr: 'Suite & espace nuit', en: 'Suite & Bedroom Sanctuary' },
        finishDetail: {
          fr: 'Finitions suite : éclairage indirect chaleureux, tête de lit textile et climatisation discrète (visuel de démonstration).',
          en: 'Suite finishes: warm indirect lighting, upholstered headboard, and quiet climate control (demo visual).',
        },
      },
      {
        ...mediaRegistry.conciergeTable,
        roomLabel: { fr: 'Entrée & intendance privée', en: 'Foyer & Private Stewardship' },
        finishDetail: {
          fr: 'Détails d’accueil : console en marbre sombre, plateau en laiton et protocole de bienvenue PROLUXIA (visuel de démonstration).',
          en: 'Arrival details: dark marble console, brass tray, and PROLUXIA welcome setup (demo visual).',
        },
      },
    ],
  },
  {
    id: 'res-moliere',
    slug: 'residence-moliere',
    visible: true,
    featured: true,
    name: 'Résidence Molière',
    city: 'Yaoundé',
    district: 'Yaoundé',
    category: {
      fr: 'Appartement de prestige',
      en: 'Prestige apartment',
    },
    shortDescription: {
      fr: 'Adresse confidentielle à Yaoundé alliant calme, lignes contemporaines et prestations pensées pour les séjours exigeants.',
      en: 'Confidential Yaoundé address combining quiet surroundings, contemporary interiors, and executive comfort.',
    },
    fullDescription: {
      fr: 'La Résidence Molière propose une configuration intimiste de deux chambres et deux salles de bain conçue pour deux invités. Pensée pour le repos et la concentration lors de missions professionnelles ou de séjours privés à Yaoundé, elle bénéficie de l’accompagnement PROLUXIA à chaque étape.',
      en: 'Résidence Molière offers an intimate two-bedroom, two-bathroom configuration designed for two guests. Crafted for rest and focus during business missions or private stays in Yaoundé, it includes dedicated PROLUXIA support throughout your stay.',
    },
    capacity: 2,
    bedrooms: 2,
    bathrooms: 2,
    pricePerNightXAF: 100000,
    priceNote: {
      fr: 'Tarif public indicatif par nuit, à reconfirmer avant réservation.',
      en: 'Indicative public nightly rate, subject to confirmation prior to booking.',
    },
    amenities: [
      { fr: 'Environnement calme et résidentiel', en: 'Quiet residential environment' },
      { fr: 'Wi-Fi haut débit', en: 'High-speed Wi-Fi' },
      { fr: 'Alimentation de secours', en: 'Backup power supply' },
      { fr: 'Sécurité dédiée', en: 'Dedicated security' },
      { fr: 'Entretien et linge de maison', en: 'Housekeeping & linens' },
    ],
    stayConditions: [
      {
        fr: 'Capacité maximale de 2 invités pour préserver le confort des lieux.',
        en: 'Maximum capacity of 2 guests to preserve residential comfort.',
      },
      {
        fr: 'Tarif et disponibilité reconfirmés avant validation finale.',
        en: 'Rate and availability reconfirmed prior to final validation.',
      },
      {
        fr: 'Conditions d’annulation communiquées dans la confirmation écrite.',
        en: 'Cancellation terms provided in the written booking confirmation.',
      },
    ],
    additionalInfo: {
      fr: 'Adaptée aux séjours courts comme aux installations prolongées avec service d’intendance en option.',
      en: 'Suitable for both short stays and extended visits with optional stewardship.',
    },
    images: [
      {
        ...mediaRegistry.residenceMoliere,
        roomLabel: { fr: 'Pièce de réception & lumière naturelle', en: 'Reception Lounge & Daylight' },
        finishDetail: {
          fr: 'Finitions : matériaux minéraux clairs, boiseries en noyer et touches de laiton doré (visuel de démonstration).',
          en: 'Finishes: light mineral surfaces, walnut millwork, and warm brass accents (demo visual).',
        },
      },
      {
        ...mediaRegistry.residenceEden,
        roomLabel: { fr: 'Chambre de direction & salon attenant', en: 'Executive Bedroom & Lounge' },
        finishDetail: {
          fr: 'Décoration : textiles neutres apaisants, rideaux occultants et coin travail isolé (visuel de démonstration).',
          en: 'Decor: calm neutral textiles, blackout drapery, and dedicated work corner (demo visual).',
        },
      },
      {
        ...mediaRegistry.conciergeTable,
        roomLabel: { fr: 'Mobilier d’entrée & détails matières', en: 'Entry Console & Material Palette' },
        finishDetail: {
          fr: 'Matières : marbre veiné sombre, cuir pleine fleur et accessoires d’accueil préparés avant arrivée (visuel de démonstration).',
          en: 'Materials: dark veined marble, full-grain leather, and curated pre-arrival hospitality touches (demo visual).',
        },
      },
      {
        ...mediaRegistry.residenceNandi,
        roomLabel: { fr: 'Espaces extérieurs & intimité résidentielle', en: 'Exterior Grounds & Privacy' },
        finishDetail: {
          fr: 'Cadre : accès sécurisé, végétation soignée et tranquillité nocturne (visuel de démonstration).',
          en: 'Setting: secure residential perimeter, manicured grounds, and quiet evening lighting (demo visual).',
        },
      },
    ],
  },
  {
    id: 'res-eden-z',
    slug: 'eden-z',
    visible: true,
    featured: true,
    name: 'Eden Z',
    city: 'Douala',
    district: 'Douala',
    category: {
      fr: 'Résidence d’affaires',
      en: 'Executive residence',
    },
    shortDescription: {
      fr: 'Espace spacieux de quatre chambres à Douala, pensé pour les déplacements d’affaires et les séjours en toute autonomie.',
      en: 'Spacious four-bedroom residence in Douala designed for corporate travel and autonomous stays.',
    },
    fullDescription: {
      fr: "Située à Douala, Eden Z offre une configuration généreuse de quatre chambres et deux salles de bain pouvant accueillir jusqu'à quatre invités. Son esthétique soignée et sa fonctionnalité en font un point d'ancrage idéal pour les cadres, délégations et séjours prolongés dans la capitale économique.",
      en: 'Located in Douala, Eden Z features a generous layout with four bedrooms and two bathrooms accommodating up to four guests. Its refined aesthetic and functional layout make it an ideal base for executives, delegations, and extended stays in the economic capital.',
    },
    capacity: 4,
    bedrooms: 4,
    bathrooms: 2,
    pricePerNightXAF: 90000,
    priceNote: {
      fr: 'Tarif public indicatif par nuit, à reconfirmer avant réservation.',
      en: 'Indicative public nightly rate, subject to confirmation prior to booking.',
    },
    amenities: [
      { fr: '4 chambres indépendantes', en: '4 private bedrooms' },
      { fr: 'Espaces de vie et de travail', en: 'Living & workspace areas' },
      { fr: 'Wi-Fi fibre optique', en: 'Fiber Wi-Fi' },
      { fr: 'Autonomie eau et électricité', en: 'Water & power backup' },
      { fr: 'Accès sécurisé', en: 'Secure access' },
    ],
    stayConditions: [
      {
        fr: 'Vérification des disponibilités et du périmètre de séjour via WhatsApp.',
        en: 'Availability and stay terms verified via WhatsApp.',
      },
      {
        fr: 'Tarifs dégressifs possibles sur étude pour les séjours de longue durée.',
        en: 'Long-stay adjustments available upon custom quotation.',
      },
    ],
    additionalInfo: {
      fr: 'Transferts depuis l’Aéroport International de Douala organisables avec chauffeur de protocole.',
      en: 'Transfers from Douala International Airport available with protocol chauffeur.',
    },
    images: [
      {
        ...mediaRegistry.residenceEden,
        roomLabel: { fr: 'Suite exécutive & espace de vie', en: 'Executive Suite & Living Area' },
        finishDetail: {
          fr: 'Finitions intérieures : grands volumes ouverts, éclairage architectural et mobilier contemporain (visuel de démonstration).',
          en: 'Interior finishes: open-plan volumes, architectural cove lighting, and contemporary furnishings (demo visual).',
        },
      },
      {
        ...mediaRegistry.residenceMoliere,
        roomLabel: { fr: 'Salon de réception & réunion privée', en: 'Lounge & Private Briefing Area' },
        finishDetail: {
          fr: 'Agencement : bois naturel, tonalités pierre calcaire et assises adaptées aux réceptions de travail (visuel de démonstration).',
          en: 'Layout: natural timber, limestone tones, and seating suited for executive briefings (demo visual).',
        },
      },
      {
        ...mediaRegistry.conciergeTable,
        roomLabel: { fr: 'Accueil & préparation hôtelière', en: 'Hospitality & Arrival Setup' },
        finishDetail: {
          fr: 'Soins du détail : linge préparé, signalétique discrète et autonomie énergétique vérifiée (visuel de démonstration).',
          en: 'Detail care: freshly pressed linens, understated arrival presentation, and verified utilities (demo visual).',
        },
      },
      {
        ...mediaRegistry.residenceNandi,
        roomLabel: { fr: 'Terrasse & détente extérieure', en: 'Terrace & Outdoor Lounge' },
        finishDetail: {
          fr: 'Extérieur : éclairage nocturne mesuré et environnement sécurisé (visuel de démonstration).',
          en: 'Exterior: balanced evening lighting and secure perimeter (demo visual).',
        },
      },
    ],
  },
  {
    id: 'res-chic-africa',
    slug: 'chic-africa',
    visible: true,
    featured: true,
    name: 'Chic Africa',
    city: 'Yaoundé',
    district: 'Yaoundé',
    category: {
      fr: 'Résidence partenaire certifiée',
      en: 'Certified partner residence',
    },
    shortDescription: {
      fr: 'Hébergement haut standing à Yaoundé sélectionné pour les organisations internationales, missions diplomatiques et dirigeants.',
      en: 'High-standing accommodation in Yaoundé selected for international organizations, diplomatic missions, and executives.',
    },
    fullDescription: {
      fr: 'Chic Africa est une résidence partenaire auditée par PROLUXIA à Yaoundé, particulièrement adaptée aux séjours institutionnels, ONG, ambassades et voyageurs professionnels recherchant discrétion, fiabilité technique et accompagnement personnalisé.',
      en: 'Chic Africa is a PROLUXIA-audited partner residence in Yaoundé, particularly suited for institutional stays, NGOs, embassies, and corporate travelers seeking discretion, reliable infrastructure, and tailored support.',
    },
    capacity: null,
    bedrooms: null,
    bathrooms: null,
    pricePerNightXAF: 100000,
    priceNote: {
      fr: 'Tarif indicatif dès 100 000 FCFA / nuit, configuration exacte confirmée selon vos dates.',
      en: 'Indicative rate from 100,000 XAF / night; exact suite configuration confirmed for your dates.',
    },
    amenities: [
      { fr: 'Standards audités par PROLUXIA', en: 'Audited to PROLUXIA standards' },
      { fr: 'Sécurité renforcée', en: 'Enhanced security' },
      { fr: 'Connexion internet haut débit', en: 'High-speed internet' },
      { fr: 'Continuité électrique', en: 'Continuous backup power' },
    ],
    stayConditions: [
      {
        fr: 'Configuration (chambres et capacité exacte) confirmée par notre équipe selon la disponibilité.',
        en: 'Exact bedroom count and capacity confirmed by our team based on dates.',
      },
      {
        fr: 'Facturation et conditions de séjour précisées dans la proposition commerciale.',
        en: 'Invoicing and stay conditions detailed in the booking proposal.',
      },
    ],
    additionalInfo: {
      fr: 'Éligible à nos accords partenaires et séjours de délégations.',
      en: 'Eligible for corporate partner agreements and delegation stays.',
    },
    images: [
      {
        ...mediaRegistry.residenceMoliere,
        roomLabel: { fr: 'Salon d’apparat & finitions intérieures', en: 'Formal Salon & Interior Finishes' },
        finishDetail: {
          fr: 'Architecture intérieure : lignes épurées, boiseries sombres et atmosphère institutionnelle calme (visuel de démonstration).',
          en: 'Interior architecture: clean lines, dark timber joinery, and quiet executive atmosphere (demo visual).',
        },
      },
      {
        ...mediaRegistry.residenceNandi,
        roomLabel: { fr: 'Architecture & cour sécurisée', en: 'Architecture & Secure Courtyard' },
        finishDetail: {
          fr: 'Standards : enceinte contrôlée, éclairage extérieur et accueil discret des véhicules VIP (visuel de démonstration).',
          en: 'Standards: controlled compound, architectural exterior lighting, and discreet VIP vehicle arrival (demo visual).',
        },
      },
      {
        ...mediaRegistry.residenceEden,
        roomLabel: { fr: 'Suite & espace de repos', en: 'Suite & Private Quarters' },
        finishDetail: {
          fr: 'Confort : isolation phonique soignée, literie hôtelière et connectivité haut débit (visuel de démonstration).',
          en: 'Comfort: sound-insulated suite, hotel-grade bedding, and high-speed connectivity (demo visual).',
        },
      },
      {
        ...mediaRegistry.conciergeTable,
        roomLabel: { fr: 'Table d’accueil & protocole', en: 'Concierge Console & Protocol' },
        finishDetail: {
          fr: 'Protocole : préparation personnalisée avant l’arrivée des délégations (visuel de démonstration).',
          en: 'Protocol: tailored pre-arrival preparation for delegations (demo visual).',
        },
      },
    ],
  },
];

export function getVisibleResidences(): Residence[] {
  return residences.filter((r) => r.visible);
}

export function getResidenceBySlug(slug: string): Residence | undefined {
  return residences.find((r) => r.visible && r.slug === slug);
}
