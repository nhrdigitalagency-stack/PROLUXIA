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
    <article className="group flex flex-col border border-[#E8E2D9] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#B59A68]">
      <Link to={`/conciergerie/${service.slug}`} className="block overflow-hidden">
        <SafeImage asset={primaryImage} aspectClassName="aspect-[4/3]" hoverZoom />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#66635E]">
            {pick(service.categoryLabel)}
          </p>

          <h3 className="mt-2 font-display text-2xl font-medium text-[#141414]">
            <Link
              to={`/conciergerie/${service.slug}`}
              className="transition-colors hover:text-[#8C7343]"
            >
              {pick(service.title)}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">
            {pick(service.shortDescription)}
          </p>

          <ul className="mt-4 space-y-1.5 text-xs text-[#5C5A56]">
            {service.benefits.slice(0, 3).map((b, idx) => (
              <li key={idx}>· {pick(b)}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-[#E8E2D9] pt-5">
          <p className="text-sm font-semibold tabular-nums text-[#141414]">
            {service.startingPriceXAF
              ? `${lang === 'fr' ? 'Dès' : 'From'} ${formatPrice(service.startingPriceXAF, lang)} / ${
                  lang === 'fr' ? 'mois' : 'month'
                }`
              : pick(service.pricingLabel)}
          </p>
          {service.startingPriceXAF && currency === 'EUR' && (
            <p className="mt-0.5 text-[11px] text-[#66635E]">
              {pick(service.pricingLabel)}
            </p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              to={`/conciergerie/${service.slug}`}
              className="inline-flex min-h-[42px] items-center justify-center border border-[#141414] px-3 py-2 text-xs font-semibold tracking-wider text-[#141414] uppercase whitespace-nowrap transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
            >
              {t.common.learnMore}
            </Link>
            <Link
              to={`/reservation?type=concierge&item=${encodeURIComponent(service.slug)}`}
              className="inline-flex min-h-[42px] items-center justify-center bg-[#141414] px-3 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase whitespace-nowrap transition-colors hover:bg-[#8C7343]"
            >
              {t.common.requestQuote}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
