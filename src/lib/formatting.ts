import type { Currency, Language } from '../types';

export const EUR_TO_XAF_RATE = 655.957;

export function formatXAF(amount: number | null, lang: Language): string {
  if (amount === null) {
    return lang === 'fr' ? 'Sur devis' : 'Upon request';
  }
  const formatted = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${formatted} FCFA`;
}

export function formatCurrency(
  amountXAF: number | null,
  lang: Language,
  currency: Currency
): string {
  if (amountXAF === null) {
    return lang === 'fr' ? 'Sur devis' : 'Upon request';
  }
  if (currency === 'EUR') {
    const eurValue = amountXAF / EUR_TO_XAF_RATE;
    const formattedEur = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.round(eurValue));
    return `≈ ${formattedEur} €`;
  }
  return formatXAF(amountXAF, lang);
}

export function formatDateDisplay(dateStr: string, lang: Language): string {
  if (!dateStr) return '';
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-US', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 0;
}

export function sanitizeText(input: string): string {
  return input.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
}
