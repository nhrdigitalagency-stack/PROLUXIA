import { Link } from 'react-router-dom';
import { useCurrency } from '../../hooks/useCurrency';
import { useLanguage } from '../../hooks/useLanguage';
import type { ConciergeService } from '../../types';
import { SafeImage } from '../ui/SafeImage';

interface ConciergeCardProps {
  service: ConciergeService;
}

export function ConciergeCard({ service }: ConciergeCardProps) {
  const { lang, pick, t } = useLanguage();
  const { currency, formatPrice } = useCurrency();
  const primaryImage = service.images[0];

  return (
    <article className="group flex flex-col border border-[#E5E3DD] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#0B0B0B]">
      <Link to={`/conciergerie/${service.slug}`} className="block overflow-hidden">
        <SafeImage asset={primaryImage} aspectClassName="aspect-[4/3]" hoverZoom />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-[11px] font-medium tracking-[0.14em] text-[#666460] uppercase">
            {pick(service.categoryLabel)}
          </p>

          <h3 className="mt-2 font-display text-2xl font-medium text-[#0B0B0B]">
            <Link
              to={`/conciergerie/${service.slug}`}
              className="transition-colors hover:text-[#856B3A]"
            >
              {pick(service.title)}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#4A4845]">
            {pick(service.shortDescription)}
          </p>

          <ul className="mt-4 space-y-1.5 text-xs text-[#4A4845]">
            {service.benefits.slice(0, 3).map((b, idx) => (
              <li key={idx}>· {pick(b)}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-[#E5E3DD] pt-5">
          <p className="text-sm font-semibold tabular-nums text-[#0B0B0B]">
            {service.startingPriceXAF
              ? `${lang === 'fr' ? 'Dès' : 'From'} ${formatPrice(service.startingPriceXAF, lang)} / ${
                  lang === 'fr' ? 'mois' : 'month'
                }`
              : pick(service.pricingLabel)}
          </p>
          {service.startingPriceXAF && currency === 'EUR' && (
            <p className="mt-0.5 text-[11px] text-[#666460]">
              {pick(service.pricingLabel)}
            </p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              to={`/conciergerie/${service.slug}`}
              className="inline-flex min-h-[42px] items-center justify-center border border-[#0B0B0B] px-3 py-2 text-xs font-semibold tracking-wider text-[#0B0B0B] uppercase whitespace-nowrap transition-colors hover:bg-[#0B0B0B] hover:text-[#FFFFFF]"
            >
              {t.common.learnMore}
            </Link>
            <Link
              to={`/reservation?type=concierge&item=${encodeURIComponent(service.slug)}`}
              className="inline-flex min-h-[42px] items-center justify-center bg-[#0B0B0B] px-3 py-2 text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase whitespace-nowrap transition-colors hover:bg-[#2A2927]"
            >
              {t.common.requestQuote}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
