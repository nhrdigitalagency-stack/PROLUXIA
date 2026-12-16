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
      <article className="group flex flex-col">
        <div className="relative overflow-hidden bg-[#E5E3DD]">
          <Link to={`/residences/${residence.slug}`} className="block overflow-hidden">
            <SafeImage asset={primaryImage} aspectClassName="aspect-[4/5]" hoverZoom />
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
            className="absolute right-3 bottom-3 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 bg-[#0B0B0B]/85 px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
          >
            <Expand className="h-3 w-3" aria-hidden="true" />
            <span>
              {lang === 'fr' ? 'Galerie HD' : 'HD Gallery'} ({residence.images.length})
            </span>
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between border-b border-[#D5D2CB] pt-6 pb-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#666460] uppercase">
              {metaParts.join(' · ')}
            </p>

            <h3 className="mt-2 font-display text-2xl font-light text-[#0B0B0B]">
              <Link
                to={`/residences/${residence.slug}`}
                className="transition-colors hover:text-[#856B3A]"
              >
                {residence.name}
              </Link>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A48]">
              {pick(residence.shortDescription)}
            </p>

            <p className="mt-3 text-xs text-[#666460]">
              {residence.amenities
                .slice(0, 3)
                .map((a) => pick(a))
                .join(' · ')}
            </p>
          </div>

          <div className="mt-6 border-t border-[#E5E3DD] pt-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-base font-medium tabular-nums text-[#0B0B0B]">
                {formatPrice(residence.pricePerNightXAF, lang)}
              </span>
              {residence.pricePerNightXAF !== null && (
                <span className="text-xs text-[#666460]">{t.common.perNight}</span>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <Link
                to={`/residences/${residence.slug}`}
                className="text-[11px] font-medium tracking-[0.18em] text-[#0B0B0B] uppercase underline underline-offset-4 whitespace-nowrap transition-colors hover:text-[#856B3A]"
              >
                {t.common.discover}
              </Link>
              <Link
                to={`/reservation?type=residence&item=${encodeURIComponent(residence.slug)}`}
                className="inline-flex min-h-[40px] items-center justify-center border border-[#0B0B0B] px-5 py-2 text-[11px] font-medium tracking-[0.18em] text-[#0B0B0B] uppercase whitespace-nowrap transition-colors hover:bg-[#0B0B0B] hover:text-[#FFFFFF]"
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
