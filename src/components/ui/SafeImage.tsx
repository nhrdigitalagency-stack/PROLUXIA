import { useEffect, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { MediaAsset } from '../../types';

interface SafeImageProps {
  asset: MediaAsset;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  showDemoBadge?: boolean;
  hoverZoom?: boolean;
}

export function SafeImage({
  asset,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
  showDemoBadge = false,
  hoverZoom = false,
}: SafeImageProps) {
  const { pick, t } = useLanguage();
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [asset.src]);

  return (
    <div
      className={`relative overflow-hidden bg-[#141414] ${aspectClassName} ${className}`}
    >
      {!hasError ? (
        <img
          src={asset.src}
          alt={pick(asset.alt)}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`block h-full w-full object-cover transition-transform duration-700 ease-out ${
            hoverZoom ? 'group-hover:scale-[1.03]' : ''
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#1A1917] p-6 text-center text-[#FAF9F6]">
          <span className="font-display text-lg tracking-[0.2em] text-[#B59A68]">
            PROLUXIA
          </span>
          <p className="mt-2 max-w-xs text-xs text-[#E8E2D9]/80">{pick(asset.alt)}</p>
        </div>
      )}

      {showDemoBadge && asset.isDemoVisual && (
        <span className="pointer-events-none absolute bottom-3 left-3 bg-[#141414]/80 px-2.5 py-1 text-[11px] tracking-wide text-[#FAF9F6]/90">
          {t.common.demoImageNotice}
        </span>
      )}
    </div>
  );
}
