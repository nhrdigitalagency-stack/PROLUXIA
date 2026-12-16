import { Link } from 'react-router-dom';
import { useCurrency } from '../../hooks/useCurrency';
import { useLanguage } from '../../hooks/useLanguage';
import type { Vehicle } from '../../types';
import { SafeImage } from '../ui/SafeImage';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const { lang, pick, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const primaryImage = vehicle.images[0];

  return (
    <article className="group flex flex-col border border-[#E5E3DD] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#0B0B0B]">
      <Link to={`/vehicules/${vehicle.slug}`} className="block overflow-hidden">
        <SafeImage asset={primaryImage} aspectClassName="aspect-[4/3]" hoverZoom />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="text-[11px] font-medium tracking-[0.14em] text-[#666460] uppercase">
            {pick(vehicle.categoryLabel)} · {vehicle.seats} {t.common.seats}
          </p>

          <h3 className="mt-2 font-display text-2xl font-medium text-[#0B0B0B]">
            <Link
              to={`/vehicules/${vehicle.slug}`}
              className="transition-colors hover:text-[#856B3A]"
            >
              {vehicle.name}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#4A4845]">
            {pick(vehicle.shortDescription)}
          </p>

          <p className="mt-4 text-xs font-medium text-[#856B3A]">
            {t.common.chauffeurIncluded}
          </p>
        </div>

        <div className="mt-6 border-t border-[#E5E3DD] pt-5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-base font-semibold tabular-nums text-[#0B0B0B]">
              {formatPrice(vehicle.pricePerDayXAF, lang)}
            </span>
            {vehicle.pricePerDayXAF !== null && (
              <span className="text-xs text-[#666460]">{t.common.perDay}</span>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              to={`/vehicules/${vehicle.slug}`}
              className="inline-flex min-h-[42px] items-center justify-center border border-[#0B0B0B] px-3 py-2 text-xs font-semibold tracking-wider text-[#0B0B0B] uppercase whitespace-nowrap transition-colors hover:bg-[#0B0B0B] hover:text-[#FFFFFF]"
            >
              {t.common.viewVehicle}
            </Link>
            <Link
              to={`/reservation?type=vehicle&item=${encodeURIComponent(vehicle.slug)}`}
              className="inline-flex min-h-[42px] items-center justify-center bg-[#0B0B0B] px-3 py-2 text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase whitespace-nowrap transition-colors hover:bg-[#2A2927]"
            >
              {t.common.book}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
