import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { mediaRegistry } from '../../data/media';
import { useLanguage } from '../../hooks/useLanguage';
import { SafeImage } from '../ui/SafeImage';

interface AuthShellProps {
  eyebrow: string;
  headline: string;
  quote: string;
  image?: 'hero' | 'residence' | 'concierge';
  children: ReactNode;
}

export function AuthShell({
  eyebrow,
  headline,
  quote,
  image = 'residence',
  children,
}: AuthShellProps) {
  const { lang } = useLanguage();

  const media =
    image === 'hero'
      ? mediaRegistry.heroArrival
      : image === 'concierge'
        ? mediaRegistry.conciergeTable
        : mediaRegistry.residenceNandi;

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-10 sm:px-8 lg:py-16">
      <div className="grid border border-[#E8E2D9] bg-[#FFFFFF] lg:grid-cols-12">
        <div className="relative flex min-h-[280px] flex-col justify-between bg-[#141414] p-8 text-[#FAF9F6] lg:col-span-5 lg:min-h-[620px] lg:p-12">
          <div className="absolute inset-0">
            <SafeImage
              asset={media}
              aspectClassName="h-full w-full"
              className="opacity-35"
              showDemoBadge={false}
              priority
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/75 to-[#141414]/45"
            />
          </div>

          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#B59A68] uppercase">
              {eyebrow}
            </p>
            <h1 className="mt-4 font-display text-3xl leading-tight font-medium text-[#FAF9F6] sm:text-4xl">
              {headline}
            </h1>
          </div>

          <div className="relative z-10 mt-10 space-y-6 border-t border-[#FAF9F6]/15 pt-6">
            <p className="font-display text-xl italic leading-relaxed text-[#E8E2D9]">
              « {quote} »
            </p>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#E8E2D9]/80">
              <span>
                {lang === 'fr'
                  ? 'Réservation rapide possible sans compte :'
                  : 'Quick booking available without an account:'}
              </span>
              <Link
                to="/reservation"
                className="font-semibold tracking-wider text-[#B59A68] uppercase underline-offset-4 hover:underline"
              >
                {lang === 'fr' ? 'Demande directe →' : 'Direct inquiry →'}
              </Link>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10 lg:col-span-7 lg:p-14">{children}</div>
      </div>
    </div>
  );
}
