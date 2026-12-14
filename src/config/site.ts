import type { SiteConfig } from '../types';

export const WHATSAPP_NUMBER = '237652687840';

export const siteConfig: SiteConfig = {
  brandName: 'PROLUXIA',
  domain: 'https://proluxia-cm.com',
  currency: 'XAF',
  currencyDisplay: 'FCFA',
  contact: {
    companyName: 'PROLUXIA Cameroun',
    legalEntity: 'GROUP PROLUXIA SARL',
    directorName: 'Franck Arnold Sitche Soh',
    whatsappDisplay: '+237 6 52 68 78 40',
    whatsappTechnical: WHATSAPP_NUMBER,
    secondaryPhoneCameroon: '+237 683 822 042',
    internationalPhoneCanada: '+1 (613) 218-3676',
    emailClient: 'service_client@proluxia-cm.com',
    emailPartners: 'partners@proluxia-cm.com',
    website: 'https://proluxia-cm.com',
    cameroonCities: ['Yaoundé', 'Douala', 'Kribi'],
    canadaAddress: '6151 Heritage Park Crescent, Canada',
    interventionAreas: {
      fr: 'Yaoundé (Bastos, Golf, Nsimalen), Douala (Bonapriso, Aéroport International) et Kribi sur coordination.',
      en: 'Yaoundé (Bastos, Golf, Nsimalen), Douala (Bonapriso, International Airport), and Kribi upon coordination.',
    },
    hours: {
      fr: 'Coordination et assistance réservations 7j/7 via WhatsApp (horaires exacts des bureaux à confirmer avec l’équipe).',
      en: 'Coordination and booking assistance 7 days a week via WhatsApp (exact office hours to be confirmed with our team).',
    },
  },
  verifiedSocials: [
    {
      label: 'Facebook',
      url: 'https://www.facebook.com/profile.php?id=61581419782763',
    },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/proluxia5.0',
    },
    {
      label: 'TikTok',
      url: 'https://www.tiktok.com/@proluxia5.0',
    },
  ],
};
