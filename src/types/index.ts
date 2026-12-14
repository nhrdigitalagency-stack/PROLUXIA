export type Language = 'fr' | 'en';

export type Currency = 'XAF' | 'EUR';

export type LocalizedText = {
  fr: string;
  en: string;
};

export interface MediaAsset {
  src: string;
  alt: LocalizedText;
  isDemoVisual: boolean;
  caption?: LocalizedText;
  roomLabel?: LocalizedText;
  finishDetail?: LocalizedText;
}

export interface Residence {
  id: string;
  slug: string;
  visible: boolean;
  featured?: boolean;
  name: string;
  city: 'Yaoundé' | 'Douala' | 'Kribi';
  district?: string;
  category: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  capacity: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  pricePerNightXAF: number | null;
  priceNote: LocalizedText;
  amenities: LocalizedText[];
  stayConditions: LocalizedText[];
  additionalInfo?: LocalizedText;
  images: MediaAsset[];
}

export type VehicleCategory = 'SUV VIP' | 'Berline VIP' | 'SUV confort' | 'Utilitaire';

export interface Vehicle {
  id: string;
  slug: string;
  visible: boolean;
  featured?: boolean;
  name: string;
  brand: 'Mercedes-Benz' | 'Toyota';
  category: VehicleCategory;
  categoryLabel: LocalizedText;
  seats: number;
  chauffeurIncluded: true;
  pricePerDayXAF: number | null;
  priceNote: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  specs: {
    label: LocalizedText;
    value: LocalizedText;
  }[];
  equipment: LocalizedText[];
  bookingConditions: LocalizedText[];
  serviceTypes: LocalizedText[];
  images: MediaAsset[];
}

export type ConciergeCategory = 'intendance' | 'aeroport' | 'protocole';

export interface ConciergeService {
  id: string;
  slug: string;
  visible: boolean;
  featured?: boolean;
  category: ConciergeCategory;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  pricingLabel: LocalizedText;
  startingPriceXAF?: number | null;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  benefits: LocalizedText[];
  practicalInfo: LocalizedText[];
  conditions: LocalizedText[];
  images: MediaAsset[];
}

export interface FAQItem {
  id: string;
  category: 'general' | 'reservation' | 'residences' | 'vehicules' | 'conciergerie';
  question: LocalizedText;
  answer: LocalizedText;
  showOnHome?: boolean;
}

export type ServiceType = 'residence' | 'vehicle' | 'concierge';

export interface ResidenceBookingPayload {
  residenceName: string;
  location: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  clientName: string;
  notes?: string;
}

export interface VehicleBookingPayload {
  vehicleName: string;
  departureDate: string;
  pickupTime: string;
  returnDate?: string;
  pickupLocation: string;
  destination: string;
  passengers: number;
  tripType?: string;
  clientName: string;
  notes?: string;
}

export interface ConciergeBookingPayload {
  serviceName: string;
  desiredDate: string;
  location: string;
  clientName: string;
  description: string;
}

export interface ContactPayload {
  clientName: string;
  subject: string;
  service: string;
  message: string;
}

export interface ContactInformation {
  companyName: string;
  legalEntity: string;
  directorName: string;
  whatsappDisplay: string;
  whatsappTechnical: string;
  secondaryPhoneCameroon: string;
  internationalPhoneCanada: string;
  emailClient: string;
  emailPartners: string;
  website: string;
  cameroonCities: string[];
  canadaAddress: string;
  interventionAreas: LocalizedText;
  hours: LocalizedText;
}

export interface SiteConfig {
  brandName: string;
  domain: string;
  currency: 'XAF';
  currencyDisplay: 'FCFA';
  contact: ContactInformation;
  verifiedSocials: {
    label: string;
    url: string;
  }[];
}
