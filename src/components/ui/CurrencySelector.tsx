import { useCurrency } from '../../hooks/useCurrency';
import { useLanguage } from '../../hooks/useLanguage';

interface CurrencySelectorProps {
  showRateHint?: boolean;
  compact?: boolean;
}

export function CurrencySelector({
  showRateHint = false,
  compact = false,
}: CurrencySelectorProps) {
  const { lang } = useLanguage();
  const { currency, setCurrency, rateNote } = useCurrency();

  return (
    <div className="flex flex-col items-start gap-1.5 sm:items-end">
      <div className="inline-flex items-center gap-2.5">
        {!compact && (
          <span className="text-xs font-medium text-[#66635E]">
            {lang === 'fr' ? 'Devise :' : 'Currency:'}
          </span>
        )}
        <div
          role="group"
          aria-label={lang === 'fr' ? 'Sélecteur de devise' : 'Currency selector'}
          className="inline-flex border border-[#E8E2D9] bg-[#FAF9F6] text-xs font-medium"
        >
          <button
            type="button"
            onClick={() => setCurrency('XAF')}
            aria-pressed={currency === 'XAF'}
            className={`min-h-[36px] cursor-pointer px-3 py-1.5 whitespace-nowrap transition-colors ${
              currency === 'XAF'
                ? 'bg-[#141414] text-[#FAF9F6]'
                : 'text-[#5C5A56] hover:text-[#141414]'
            }`}
          >
            FCFA (XAF)
          </button>
          <button
            type="button"
            onClick={() => setCurrency('EUR')}
            aria-pressed={currency === 'EUR'}
            className={`min-h-[36px] cursor-pointer px-3 py-1.5 whitespace-nowrap transition-colors ${
              currency === 'EUR'
                ? 'bg-[#141414] text-[#FAF9F6]'
                : 'text-[#5C5A56] hover:text-[#141414]'
            }`}
          >
            EUR (€)
          </button>
        </div>
      </div>

      {showRateHint && currency === 'EUR' && (
        <p className="text-[11px] text-[#66635E]">{rateNote[lang]}</p>
      )}
    </div>
  );
}
