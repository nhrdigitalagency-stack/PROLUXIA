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
      <article className="group flex flex-col border border-[#E8E2D9] bg-[#FFFFFF] transition-colors duration-200 hover:border-[#B59A68]">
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
            className="absolute right-3 bottom-3 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[#FAF9F6]/25 bg-[#141414]/88 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:border-[#B59A68] hover:text-[#B59A68]"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === 'fr' ? 'Galerie HD' : 'HD Gallery'} ({residence.images.length})
            </span>
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#66635E]">
              {metaParts.join(' · ')}
            </p>

            <h3 className="mt-2 font-display text-2xl font-medium text-[#141414]">
              <Link
                to={`/residences/${residence.slug}`}
                className="transition-colors hover:text-[#8C7343]"
              >
                {residence.name}
              </Link>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">
              {pick(residence.shortDescription)}
            </p>

            <p className="mt-4 text-xs text-[#66635E]">
              {residence.amenities
                .slice(0, 3)
                .map((a) => pick(a))
                .join(' · ')}
            </p>
          </div>

          <div className="mt-6 border-t border-[#E8E2D9] pt-5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-base font-semibold tabular-nums text-[#141414]">
                {formatPrice(residence.pricePerNightXAF, lang)}
              </span>
              {residence.pricePerNightXAF !== null && (
                <span className="text-xs text-[#66635E]">{t.common.perNight}</span>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link
                to={`/residences/${residence.slug}`}
                className="inline-flex min-h-[42px] items-center justify-center border border-[#141414] px-3 py-2 text-xs font-semibold tracking-wider text-[#141414] uppercase whitespace-nowrap transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
              >
                {t.common.discover}
              </Link>
              <Link
                to={`/reservation?type=residence&item=${encodeURIComponent(residence.slug)}`}
                className="inline-flex min-h-[42px] items-center justify-center bg-[#141414] px-3 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase whitespace-nowrap transition-colors hover:bg-[#8C7343]"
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
