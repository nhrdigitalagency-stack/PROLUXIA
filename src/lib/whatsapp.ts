import { WHATSAPP_NUMBER } from '../config/site';
import type {
  ConciergeBookingPayload,
  ContactPayload,
  Language,
  ResidenceBookingPayload,
  VehicleBookingPayload,
} from '../types';

export function buildWhatsAppUrl(message: string): string {
  const cleanMessage = message.trim();
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(cleanMessage)}`;
}

function cleanValue(val: string | number | undefined | null, fallback = ''): string {
  if (val === undefined || val === null) return fallback;
  const str = String(val).trim();
  return str.length > 0 ? str : fallback;
}

export function buildResidenceWhatsAppMessage(
  payload: ResidenceBookingPayload,
  lang: Language
): string {
  const noneLabel = lang === 'fr' ? 'Aucune demande particulière' : 'No special requests';
  const notes = cleanValue(payload.notes, noneLabel);

  if (lang === 'en') {
    return [
      'Hello Proluxia,',
      '',
      'I would like to request information regarding a residence reservation.',
      '',
      `Residence: ${cleanValue(payload.residenceName)}`,
      `Location: ${cleanValue(payload.location)}`,
      `Check-in date: ${cleanValue(payload.checkIn)}`,
      `Check-out date: ${cleanValue(payload.checkOut)}`,
      `Number of nights: ${cleanValue(payload.nights)}`,
      `Adults: ${cleanValue(payload.adults)}`,
      `Children: ${cleanValue(payload.children)}`,
      `Name: ${cleanValue(payload.clientName)}`,
      `Special requests: ${notes}`,
      '',
      'Thank you for confirming availability and reservation terms.',
    ].join('\n');
  }

  return [
    'Bonjour Proluxia,',
    '',
    'Je souhaite obtenir des informations concernant une réservation de résidence.',
    '',
    `Résidence : ${cleanValue(payload.residenceName)}`,
    `Localisation : ${cleanValue(payload.location)}`,
    `Date d'arrivée : ${cleanValue(payload.checkIn)}`,
    `Date de départ : ${cleanValue(payload.checkOut)}`,
    `Nombre de nuits : ${cleanValue(payload.nights)}`,
    `Adultes : ${cleanValue(payload.adults)}`,
    `Enfants : ${cleanValue(payload.children)}`,
    `Nom : ${cleanValue(payload.clientName)}`,
    `Demandes particulières : ${notes}`,
    '',
    'Merci de bien vouloir me confirmer la disponibilité et les modalités de réservation.',
  ].join('\n');
}

export function buildVehicleWhatsAppMessage(
  payload: VehicleBookingPayload,
  lang: Language
): string {
  const noneLabel = lang === 'fr' ? 'Aucune information complémentaire' : 'No additional information';
  const notes = cleanValue(payload.notes, noneLabel);
  const returnLineFr = payload.returnDate ? `Date de retour : ${cleanValue(payload.returnDate)}` : null;
  const returnLineEn = payload.returnDate ? `Return date: ${cleanValue(payload.returnDate)}` : null;
  const tripLineFr = payload.tripType ? `Type de déplacement : ${cleanValue(payload.tripType)}` : null;
  const tripLineEn = payload.tripType ? `Trip type: ${cleanValue(payload.tripType)}` : null;

  if (lang === 'en') {
    return [
      'Hello Proluxia,',
      '',
      'I would like to book a vehicle with chauffeur.',
      '',
      `Vehicle: ${cleanValue(payload.vehicleName)}`,
      `Date: ${cleanValue(payload.departureDate)}`,
      `Pickup time: ${cleanValue(payload.pickupTime)}`,
      ...(returnLineEn ? [returnLineEn] : []),
      `Pickup location: ${cleanValue(payload.pickupLocation)}`,
      `Destination: ${cleanValue(payload.destination)}`,
      `Number of passengers: ${cleanValue(payload.passengers)}`,
      ...(tripLineEn ? [tripLineEn] : []),
      `Name: ${cleanValue(payload.clientName)}`,
      `Additional information: ${notes}`,
      '',
      'Thank you for sharing availability and the corresponding rate.',
    ].join('\n');
  }

  return [
    'Bonjour Proluxia,',
    '',
    'Je souhaite réserver un véhicule avec chauffeur.',
    '',
    `Véhicule : ${cleanValue(payload.vehicleName)}`,
    `Date : ${cleanValue(payload.departureDate)}`,
    `Heure : ${cleanValue(payload.pickupTime)}`,
    ...(returnLineFr ? [returnLineFr] : []),
    `Lieu de prise en charge : ${cleanValue(payload.pickupLocation)}`,
    `Destination : ${cleanValue(payload.destination)}`,
    `Nombre de passagers : ${cleanValue(payload.passengers)}`,
    ...(tripLineFr ? [tripLineFr] : []),
    `Nom : ${cleanValue(payload.clientName)}`,
    `Informations complémentaires : ${notes}`,
    '',
    'Merci de me communiquer les disponibilités et le tarif correspondant.',
  ].join('\n');
}

export function buildConciergeWhatsAppMessage(
  payload: ConciergeBookingPayload,
  lang: Language
): string {
  if (lang === 'en') {
    return [
      'Hello Proluxia,',
      '',
      'I would like to benefit from your concierge services.',
      '',
      `Service: ${cleanValue(payload.serviceName)}`,
      `Desired date: ${cleanValue(payload.desiredDate)}`,
      `Location: ${cleanValue(payload.location)}`,
      `Name: ${cleanValue(payload.clientName)}`,
      `Need description: ${cleanValue(payload.description)}`,
      '',
      'Thank you for providing the necessary information.',
    ].join('\n');
  }

  return [
    'Bonjour Proluxia,',
    '',
    'Je souhaite bénéficier de vos services de conciergerie.',
    '',
    `Service : ${cleanValue(payload.serviceName)}`,
    `Date souhaitée : ${cleanValue(payload.desiredDate)}`,
    `Localisation : ${cleanValue(payload.location)}`,
    `Nom : ${cleanValue(payload.clientName)}`,
    `Description du besoin : ${cleanValue(payload.description)}`,
    '',
    'Merci de me transmettre les informations nécessaires.',
  ].join('\n');
}

export function buildGeneralWhatsAppMessage(lang: Language): string {
  if (lang === 'en') {
    return [
      'Hello Proluxia,',
      '',
      'I would like to receive further information about your services.',
      '',
      'Thank you for your assistance.',
    ].join('\n');
  }

  return [
    'Bonjour Proluxia,',
    '',
    'Je souhaite obtenir davantage d\'informations sur vos prestations.',
    '',
    'Merci pour votre accompagnement.',
  ].join('\n');
}

export function buildContactWhatsAppMessage(payload: ContactPayload, lang: Language): string {
  if (lang === 'en') {
    return [
      'Hello Proluxia,',
      '',
      `Name: ${cleanValue(payload.clientName)}`,
      `Subject: ${cleanValue(payload.subject)}`,
      `Service of interest: ${cleanValue(payload.service)}`,
      `Message: ${cleanValue(payload.message)}`,
      '',
      'Thank you for your assistance.',
    ].join('\n');
  }

  return [
    'Bonjour Proluxia,',
    '',
    `Nom : ${cleanValue(payload.clientName)}`,
    `Sujet : ${cleanValue(payload.subject)}`,
    `Service concerné : ${cleanValue(payload.service)}`,
    `Message : ${cleanValue(payload.message)}`,
    '',
    'Merci pour votre accompagnement.',
  ].join('\n');
}
