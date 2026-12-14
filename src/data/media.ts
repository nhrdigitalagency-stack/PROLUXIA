import type { MediaAsset } from '../types';

export const mediaRegistry = {
  heroArrival: {
    src: '/src/assets/images/hero_proluxia_arrival_1797244537691.jpg',
    alt: {
      fr: 'SUV noir avec chauffeur en costume accueillant un client devant une résidence contemporaine au Cameroun',
      en: 'Obsidian black SUV with tailored chauffeur waiting outside a contemporary villa at dusk',
    },
    isDemoVisual: true,
    caption: {
      fr: 'Visuel éditorial de démonstration — arrivée VIP avec chauffeur',
      en: 'Editorial demonstration visual — VIP chauffeur arrival',
    },
  } satisfies MediaAsset,

  residenceNandi: {
    src: '/src/assets/images/residence_nandi_villa_1797244533876.jpg',
    alt: {
      fr: 'Villa contemporaine sécurisée avec piscine profonde éclairée au crépuscule',
      en: 'High-standing modern villa with illuminated deep swimming pool at twilight',
    },
    isDemoVisual: true,
    caption: {
      fr: 'Visuel de démonstration (photographies officielles de Nandi’s Home à intégrer)',
      en: 'Demonstration visual (official photography of Nandi’s Home to be integrated)',
    },
  } satisfies MediaAsset,

  residenceMoliere: {
    src: '/src/assets/images/residence_moliere_suite_1797244534832.jpg',
    alt: {
      fr: 'Salon d’appartement de prestige en ivoire, bois de noyer et laiton baigné de lumière naturelle',
      en: 'Minimalist luxury apartment living room in warm ivory plaster and walnut timber',
    },
    isDemoVisual: true,
    caption: {
      fr: 'Visuel de démonstration (photographies officielles de la Résidence Molière à intégrer)',
      en: 'Demonstration visual (official photography of Résidence Molière to be integrated)',
    },
  } satisfies MediaAsset,

  residenceEden: {
    src: '/src/assets/images/residence_eden_douala_1797244539687.jpg',
    alt: {
      fr: 'Suite exécutive contemporaine avec salon privé et chambre lumineuse',
      en: 'Contemporary executive suite lounge and bedroom with soft warm lighting',
    },
    isDemoVisual: true,
    caption: {
      fr: 'Visuel de démonstration (photographies officielles d’Eden Z à intégrer)',
      en: 'Demonstration visual (official photography of Eden Z to be integrated)',
    },
  } satisfies MediaAsset,

  vehicleFleet: {
    src: '/src/assets/images/vehicle_vip_suv_sedan_1797244535378.jpg',
    alt: {
      fr: 'SUV de prestige et berline exécutive noirs stationnés sur un parvis en travertin',
      en: 'Black luxury SUV and executive sedan parked on travertine stone courtyard at golden hour',
    },
    isDemoVisual: true,
    caption: {
      fr: 'Visuel éditorial de démonstration — flotte VIP avec chauffeur',
      en: 'Editorial demonstration visual — VIP chauffeur fleet',
    },
  } satisfies MediaAsset,

  conciergeTable: {
    src: '/src/assets/images/concierge_hospitality_table_1797244537722.jpg',
    alt: {
      fr: 'Console d’accueil en marbre sombre avec plateau en laiton, porte-documents en cuir et orchidée blanche',
      en: 'Dark marble foyer console with brass tray, leather portfolio, and white orchid',
    },
    isDemoVisual: true,
    caption: {
      fr: 'Visuel éditorial de démonstration — intendance et conciergerie privée',
      en: 'Editorial demonstration visual — private concierge & stewardship',
    },
  } satisfies MediaAsset,
};
