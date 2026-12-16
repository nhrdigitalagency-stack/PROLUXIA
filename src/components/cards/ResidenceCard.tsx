import { Expand } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../../hooks/useCurrency';
import { useLanguage } from '../../hooks/useLanguage';
import type { Residence } from '../../types';
import { Lightbox } from '../ui/Lightbox';
import { SafeImage } from '../ui/SafeImage';

interface ResidenceCardProps {
  residence: Residence;
}

export function ResidenceCard({ residence }: ResidenceCardProps) {
  const { lang, pick, t } = useLanguage();
  const { formatPrice } = useCurrency();
  const primaryImage = residence.images[0];

  const [galleryOpen, setGalleryOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const metaParts: string[] = [residence.city];
  if (residence.capacity !== null) {
    metaParts.push(`${residence.capacity} ${t.common.guests}`);
  }
  if (residence.bedrooms !== null) {
    metaParts.push(`${residence.bedrooms} ${t.common.bedrooms}`);
  }
  if (residence.bathrooms !== null) {
    metaParts.push(`${residence.bathrooms} ${t.common.bathrooms}`);
  }

  return (
    <>
      <article className="group flex flex-col border border-[#E5E3DD] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#0B0B0B]">
        <div className="relative overflow-hidden">
          <Link to={`/residences/${residence.slug}`} className="block overflow-hidden">
            <SafeImage asset={primaryImage} aspectClassName="aspect-[4/3]" hoverZoom />
          </Link>

          <button
            type="button"
            onClick={() => {
              setPhotoIndex(0);
              setGalleryOpen(true);
            }}
            aria-label={
              lang === 'fr'
                ? `Ouvrir la galerie haute résolution de ${residence.name}`
                : `Open high-resolution gallery for ${residence.name}`
            }
            className="absolute right-3 bottom-3 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[#FFFFFF]/30 bg-[#0B0B0B]/88 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === 'fr' ? 'Galerie HD' : 'HD Gallery'} ({residence.images.length})
            </span>
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#666460] uppercase">
              {metaParts.join(' · ')}
            </p>

            <h3 className="mt-2 font-display text-2xl font-normal text-[#0B0B0B]">
              <Link
                to={`/residences/${residence.slug}`}
                className="transition-colors hover:text-[#856B3A]"
              >
                {residence.name}
              </Link>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#4A4A48]">
              {pick(residence.shortDescription)}
            </p>

            <p className="mt-4 text-xs text-[#666460]">
              {residence.amenities
                .slice(0, 3)
                .map((a) => pick(a))
                .join(' · ')}
            </p>
          </div>

          <div className="mt-6 border-t border-[#E5E3DD] pt-5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-base font-semibold tabular-nums text-[#0B0B0B]">
                {formatPrice(residence.pricePerNightXAF, lang)}
              </span>
              {residence.pricePerNightXAF !== null && (
                <span className="text-xs text-[#666460]">{t.common.perNight}</span>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to={`/residences/${residence.slug}`}
                className="inline-flex min-h-[42px] items-center justify-center border border-[#0B0B0B] px-3 py-2 text-[11px] font-semibold tracking-[0.16em] text-[#0B0B0B] uppercase whitespace-nowrap transition-colors hover:bg-[#0B0B0B] hover:text-[#FFFFFF]"
              >
                {t.common.discover}
              </Link>
              <Link
                to={`/reservation?type=residence&item=${encodeURIComponent(residence.slug)}`}
                className="inline-flex min-h-[42px] items-center justify-center border border-[#0B0B0B] bg-[#0B0B0B] px-3 py-2 text-[11px] font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase whitespace-nowrap transition-colors hover:bg-transparent hover:text-[#0B0B0B]"
              >
                {t.common.book}
              </Link>
            </div>
          </div>
        </div>
      </article>

      <Lightbox
        images={residence.images}
        currentIndex={photoIndex}
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onChangeIndex={setPhotoIndex}
        title={residence.name}
        subtitle={`${residence.city} · ${pick(residence.category)}`}
      />
    </>
  );
}
