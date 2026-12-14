import type { Language } from '../types';
import { calculateNights, getTodayISO } from './formatting';

export interface ValidationErrors {
  [field: string]: string;
}

export function isPastDate(dateStr: string): boolean {
  if (!dateStr) return false;
  return dateStr < getTodayISO();
}

export function validateResidenceBooking(
  fields: {
    residenceName: string;
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    clientName: string;
    maxCapacity?: number | null;
  },
  lang: Language
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!fields.residenceName.trim()) {
    errors.residenceName =
      lang === 'fr' ? 'Veuillez sélectionner une résidence.' : 'Please select a residence.';
  }

  if (!fields.checkIn) {
    errors.checkIn =
      lang === 'fr' ? "La date d'arrivée est requise." : 'Check-in date is required.';
  } else if (isPastDate(fields.checkIn)) {
    errors.checkIn =
      lang === 'fr'
        ? "La date d'arrivée ne peut pas être antérieure à aujourd'hui."
        : 'Check-in date cannot be in the past.';
  }

  if (!fields.checkOut) {
    errors.checkOut =
      lang === 'fr' ? 'La date de départ est requise.' : 'Check-out date is required.';
  } else if (fields.checkIn && calculateNights(fields.checkIn, fields.checkOut) <= 0) {
    errors.checkOut =
      lang === 'fr'
        ? "La date de départ doit être postérieure à la date d'arrivée."
        : 'Check-out date must be after check-in date.';
  }

  if (!Number.isFinite(fields.adults) || fields.adults < 1) {
    errors.adults =
      lang === 'fr' ? 'Au moins 1 adulte est requis.' : 'At least 1 adult is required.';
  }

  if (!Number.isFinite(fields.children) || fields.children < 0) {
    errors.children =
      lang === 'fr'
        ? "Le nombre d'enfants ne peut pas être négatif."
        : 'Number of children cannot be negative.';
  }

  const totalGuests = (fields.adults || 0) + (fields.children || 0);
  if (fields.maxCapacity && totalGuests > fields.maxCapacity) {
    errors.adults =
      lang === 'fr'
        ? `La capacité maximale de cette résidence est de ${fields.maxCapacity} personnes.`
        : `Maximum capacity for this residence is ${fields.maxCapacity} guests.`;
  }

  if (!fields.clientName.trim() || fields.clientName.trim().length < 2) {
    errors.clientName =
      lang === 'fr' ? 'Veuillez indiquer votre nom complet.' : 'Please enter your full name.';
  }

  return errors;
}

export function validateVehicleBooking(
  fields: {
    vehicleName: string;
    departureDate: string;
    pickupTime: string;
    returnDate?: string;
    pickupLocation: string;
    destination: string;
    passengers: number;
    maxSeats?: number;
    clientName: string;
  },
  lang: Language
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!fields.vehicleName.trim()) {
    errors.vehicleName =
      lang === 'fr' ? 'Veuillez sélectionner un véhicule.' : 'Please select a vehicle.';
  }

  if (!fields.departureDate) {
    errors.departureDate =
      lang === 'fr' ? 'La date de départ est requise.' : 'Departure date is required.';
  } else if (isPastDate(fields.departureDate)) {
    errors.departureDate =
      lang === 'fr'
        ? "La date ne peut pas être antérieure à aujourd'hui."
        : 'Date cannot be in the past.';
  }

  if (fields.returnDate && fields.departureDate && fields.returnDate < fields.departureDate) {
    errors.returnDate =
      lang === 'fr'
        ? 'La date de retour doit être égale ou postérieure au départ.'
        : 'Return date must be on or after the departure date.';
  }

  if (!fields.pickupTime) {
    errors.pickupTime =
      lang === 'fr' ? "L'heure de prise en charge est requise." : 'Pickup time is required.';
  }

  if (!fields.pickupLocation.trim()) {
    errors.pickupLocation =
      lang === 'fr' ? 'Le lieu de prise en charge est requis.' : 'Pickup location is required.';
  }

  if (!fields.destination.trim()) {
    errors.destination =
      lang === 'fr' ? 'La destination est requise.' : 'Destination is required.';
  }

  if (!Number.isFinite(fields.passengers) || fields.passengers < 1) {
    errors.passengers =
      lang === 'fr' ? 'Au moins 1 passager est requis.' : 'At least 1 passenger is required.';
  } else if (fields.maxSeats && fields.passengers > fields.maxSeats) {
    errors.passengers =
      lang === 'fr'
        ? `Ce véhicule dispose de ${fields.maxSeats} places passagers maximum.`
        : `This vehicle accommodates up to ${fields.maxSeats} passengers.`;
  }

  if (!fields.clientName.trim() || fields.clientName.trim().length < 2) {
    errors.clientName =
      lang === 'fr' ? 'Veuillez indiquer votre nom complet.' : 'Please enter your full name.';
  }

  return errors;
}

export function validateConciergeBooking(
  fields: {
    serviceName: string;
    desiredDate: string;
    location: string;
    clientName: string;
    description: string;
  },
  lang: Language
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!fields.serviceName.trim()) {
    errors.serviceName =
      lang === 'fr' ? 'Veuillez sélectionner une prestation.' : 'Please select a service.';
  }

  if (!fields.desiredDate) {
    errors.desiredDate =
      lang === 'fr' ? 'La date souhaitée est requise.' : 'Desired date is required.';
  } else if (isPastDate(fields.desiredDate)) {
    errors.desiredDate =
      lang === 'fr'
        ? "La date souhaitée ne peut pas être dans le passé."
        : 'Desired date cannot be in the past.';
  }

  if (!fields.location.trim()) {
    errors.location =
      lang === 'fr' ? 'La ville ou localisation est requise.' : 'City or location is required.';
  }

  if (!fields.clientName.trim() || fields.clientName.trim().length < 2) {
    errors.clientName =
      lang === 'fr' ? 'Veuillez indiquer votre nom complet.' : 'Please enter your full name.';
  }

  if (!fields.description.trim() || fields.description.trim().length < 8) {
    errors.description =
      lang === 'fr'
        ? 'Merci de préciser votre besoin en quelques mots.'
        : 'Please briefly describe your request.';
  }

  return errors;
}

export function validateContactForm(
  fields: {
    clientName: string;
    subject: string;
    service: string;
    message: string;
  },
  lang: Language
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!fields.clientName.trim() || fields.clientName.trim().length < 2) {
    errors.clientName =
      lang === 'fr' ? 'Veuillez indiquer votre nom complet.' : 'Please enter your full name.';
  }

  if (!fields.subject.trim() || fields.subject.trim().length < 3) {
    errors.subject =
      lang === 'fr' ? 'Veuillez préciser le sujet de votre demande.' : 'Please specify a subject.';
  }

  if (!fields.service.trim()) {
    errors.service =
      lang === 'fr' ? 'Veuillez sélectionner un pôle de service.' : 'Please select a service.';
  }

  if (!fields.message.trim() || fields.message.trim().length < 10) {
    errors.message =
      lang === 'fr'
        ? 'Veuillez détailler votre message (10 caractères minimum).'
        : 'Please provide details in your message (minimum 10 characters).';
  }

  return errors;
}
