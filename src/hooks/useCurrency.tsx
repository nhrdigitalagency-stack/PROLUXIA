import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { EUR_TO_XAF_RATE, formatCurrency } from '../lib/formatting';
import type { Currency, Language } from '../types';

interface CurrencyContextValue {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (amountXAF: number | null, lang: Language) => string;
  rateNote: { fr: string; en: string };
}

const STORAGE_KEY = 'proluxia_currency';

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'XAF' || saved === 'EUR') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'XAF';
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, currency);
    } catch {
      // Ignore storage access errors
    }
  }, [currency]);

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      setCurrency: setCurrencyState,
      formatPrice: (amountXAF, lang) => formatCurrency(amountXAF, lang, currency),
      rateNote: {
        fr: `Taux indicatif : 1 € = ${EUR_TO_XAF_RATE.toFixed(3).replace('.', ',')} FCFA · Confirmation et règlement en FCFA.`,
        en: `Indicative rate: €1 = ${EUR_TO_XAF_RATE.toFixed(3)} XAF · Official confirmation and billing in FCFA.`,
      },
    }),
    [currency]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
}
