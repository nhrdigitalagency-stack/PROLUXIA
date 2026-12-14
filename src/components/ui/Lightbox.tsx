import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { MediaAsset } from '../../types';

interface LightboxProps {
  images: MediaAsset[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  title?: string;
  subtitle?: string;
}

const ZOOM_STEPS = [1, 1.75, 2.5];

export function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onChangeIndex,
  title,
  subtitle,
}: LightboxProps) {
  const { lang, pick, t } = useLanguage();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragOrigin = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const resetTransform = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
    dragOrigin.current = null;
  }, []);

  useEffect(() => {
    resetTransform();
  }, [currentIndex, isOpen, resetTransform]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const stepZoom = useCallback((direction: 'in' | 'out') => {
    setZoom((prev) => {
      if (direction === 'in') {
        const next = ZOOM_STEPS.find((z) => z > prev + 0.05) ?? ZOOM_STEPS[ZOOM_STEPS.length - 1];
        return next;
      }
      const reversed = [...ZOOM_STEPS].reverse();
      const next = reversed.find((z) => z < prev - 0.05) ?? 1;
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((currentIndex + 1) % images.length);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        stepZoom('in');
      } else if (e.key === '-') {
        e.preventDefault();
        stepZoom('out');
      } else if (e.key === '0') {
        e.preventDefault();
        resetTransform();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, currentIndex, images.length, onClose, onChangeIndex, resetTransform, stepZoom]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && dialogRef.current?.requestFullscreen) {
        await dialogRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen unavailable in embedded environments
    }
  };

  if (!isOpen || images.length === 0) return null;

  const current = images[currentIndex];
  const isZoomed = zoom > 1.05;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isZoomed) {
      touchStartX.current = e.clientX;
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragOrigin.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragOrigin.current || !isZoomed) return;
    const dx = e.clientX - dragOrigin.current.x;
    const dy = e.clientY - dragOrigin.current.y;
    const maxOffset = 220 * (zoom - 1);
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragOrigin.current.panX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragOrigin.current.panY + dy)),
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isZoomed && touchStartX.current !== null) {
      const diff = e.clientX - touchStartX.current;
      if (Math.abs(diff) > 55 && images.length > 1) {
        if (diff > 0) {
          onChangeIndex((currentIndex - 1 + images.length) % images.length);
        } else {
          onChangeIndex((currentIndex + 1) % images.length);
        }
      }
      touchStartX.current = null;
      return;
    }
    setIsDragging(false);
    dragOrigin.current = null;
  };

  const handleToggleZoomClick = () => {
    if (isDragging) return;
    if (zoom < 1.75) {
      setZoom(1.75);
    } else if (zoom < 2.4) {
      setZoom(2.5);
    } else {
      resetTransform();
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 12) return;
    if (e.deltaY < 0) {
      stepZoom('in');
    } else {
      stepZoom('out');
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title} — ${pick(current.alt)}` : pick(current.alt)}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#141414]/97 p-3 text-[#FAF9F6] sm:p-6"
      onClick={onClose}
    >
      {/* Top Toolbar */}
      <div
        className="mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-3 border-b border-[#FAF9F6]/12 pb-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-widest uppercase">
            <span className="font-semibold text-[#B59A68] tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
            {title && (
              <>
                <span className="text-[#FAF9F6]/30" aria-hidden="true">
                  ·
                </span>
                <span className="truncate font-display text-base tracking-normal normal-case text-[#FAF9F6]">
                  {title}
                </span>
              </>
            )}
            {subtitle && (
              <span className="hidden text-[11px] text-[#E8E2D9]/65 sm:inline">{subtitle}</span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => stepZoom('out')}
            disabled={zoom <= 1}
            aria-label={lang === 'fr' ? 'Dézoomer' : 'Zoom out'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#FAF9F6]/20 text-[#FAF9F6] transition-colors hover:border-[#B59A68] hover:text-[#B59A68] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <span className="min-w-[52px] text-center font-mono text-xs tabular-nums text-[#E8E2D9]">
            {Math.round(zoom * 100)}%
          </span>

          <button
            type="button"
            onClick={() => stepZoom('in')}
            disabled={zoom >= 2.5}
            aria-label={lang === 'fr' ? 'Zoomer sur les finitions' : 'Zoom into finishes'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#FAF9F6]/20 text-[#FAF9F6] transition-colors hover:border-[#B59A68] hover:text-[#B59A68] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          {isZoomed && (
            <button
              type="button"
              onClick={resetTransform}
              aria-label={lang === 'fr' ? 'Réinitialiser le zoom' : 'Reset zoom'}
              className="inline-flex h-10 items-center gap-1.5 border border-[#FAF9F6]/20 px-2.5 text-[11px] font-semibold tracking-wider uppercase text-[#FAF9F6] transition-colors hover:border-[#B59A68] hover:text-[#B59A68]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">100%</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={
              isFullscreen
                ? lang === 'fr'
                  ? 'Quitter le plein écran'
                  : 'Exit fullscreen'
                : lang === 'fr'
                  ? 'Plein écran'
                  : 'Fullscreen'
            }
            className="hidden h-10 w-10 cursor-pointer items-center justify-center border border-[#FAF9F6]/20 text-[#FAF9F6] transition-colors hover:border-[#B59A68] hover:text-[#B59A68] sm:inline-flex"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#FAF9F6]/30 bg-[#FAF9F6]/10 text-[#FAF9F6] transition-colors hover:border-[#B59A68] hover:bg-[#B59A68] hover:text-[#141414]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Main High-Resolution Interactive Stage */}
      <div
        className="relative mx-auto flex min-h-0 w-full max-w-[1320px] flex-1 items-center justify-center overflow-hidden py-3"
        onClick={(e) => e.stopPropagation()}
        onWheel={handleWheel}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex - 1 + images.length) % images.length)}
            aria-label={t.common.previous}
            className="absolute left-1 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#FAF9F6]/25 bg-[#141414]/85 text-[#FAF9F6] transition-colors hover:border-[#B59A68] hover:text-[#B59A68] sm:left-3"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onDoubleClick={handleToggleZoomClick}
          className={`flex max-h-full max-w-full items-center justify-center overflow-hidden select-none ${
            isZoomed ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
          }`}
        >
          <img
            src={current.src}
            alt={pick(current.alt)}
            referrerPolicy="no-referrer"
            draggable={false}
            onClick={() => {
              if (!isZoomed) setZoom(1.75);
            }}
            style={{
              transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            }}
            className="max-h-[60vh] w-auto max-w-full object-contain transition-transform duration-200 ease-out sm:max-h-[64vh]"
          />
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={() => onChangeIndex((currentIndex + 1) % images.length)}
            aria-label={t.common.next}
            className="absolute right-1 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-[#FAF9F6]/25 bg-[#141414]/85 text-[#FAF9F6] transition-colors hover:border-[#B59A68] hover:text-[#B59A68] sm:right-3"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Bottom Finishes Bar + Filmstrip Thumbnails */}
      <div
        className="mx-auto w-full max-w-[1320px] space-y-3 border-t border-[#FAF9F6]/12 pt-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div className="space-y-1">
            {current.roomLabel && (
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B59A68] uppercase">
                {pick(current.roomLabel)}
              </p>
            )}
            <p className="text-sm text-[#FAF9F6]">{pick(current.alt)}</p>
            {current.finishDetail && (
              <p className="text-xs leading-relaxed text-[#E8E2D9]/80">
                {pick(current.finishDetail)}
              </p>
            )}
          </div>

          <p className="text-[11px] text-[#E8E2D9]/65 shrink-0">
            {isZoomed
              ? lang === 'fr'
                ? 'Glissez l’image pour explorer les détails · 0 pour réinitialiser'
                : 'Drag image to inspect details · Press 0 to reset'
              : lang === 'fr'
                ? 'Cliquez ou zoomez pour inspecter les finitions'
                : 'Click or zoom in to inspect architectural finishes'}
          </p>
        </div>

        {images.length > 1 && (
          <div
            role="list"
            aria-label={lang === 'fr' ? 'Miniatures de la résidence' : 'Residence thumbnails'}
            className="flex items-center gap-2.5 overflow-x-auto pb-1"
          >
            {images.map((img, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`${lang === 'fr' ? 'Afficher la photo' : 'View photo'} ${idx + 1}`}
                  aria-current={active ? 'true' : undefined}
                  className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden border transition-all sm:h-16 sm:w-24 ${
                    active
                      ? 'border-[#B59A68] opacity-100'
                      : 'border-[#FAF9F6]/20 opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={pick(img.alt)}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
