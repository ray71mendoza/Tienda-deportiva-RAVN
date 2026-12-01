import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { MediaAsset } from '@/domain/types';

interface ProductGalleryProps {
  images: MediaAsset[];
  productName: string;
  isDemoPreview: boolean;
}

export default function ProductGallery({
  images,
  productName,
  isDemoPreview,
}: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const zoomTriggerRef = useRef<HTMLButtonElement>(null);

  const safeImages = images.length > 0 ? images : [];
  const activeImage = safeImages[activeIndex] ?? safeImages[0];

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setLightboxOpen(false);
      } else if (event.key === 'ArrowRight' && safeImages.length > 1) {
        setActiveIndex((prev) => (prev + 1) % safeImages.length);
      } else if (event.key === 'ArrowLeft' && safeImages.length > 1) {
        setActiveIndex(
          (prev) => (prev - 1 + safeImages.length) % safeImages.length,
        );
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      zoomTriggerRef.current?.focus();
    };
  }, [lightboxOpen, safeImages.length]);

  if (!activeImage) return null;

  return (
    <div className="space-y-3">
      <div className="relative overflow-hidden rounded-sm border border-[#d9d8ce] bg-[#efeee6]">
        <img
          src={activeImage.url}
          alt={activeImage.alt}
          width={activeImage.width}
          height={activeImage.height}
          fetchPriority="high"
          className="aspect-[4/5] w-full object-cover"
        />

        {isDemoPreview && activeImage.isIllustrative && (
          <span className="absolute left-3 top-3 rounded-xs bg-[#111511]/85 px-2.5 py-1 text-[11px] font-semibold text-[#f7f6f0]">
            Imagen ilustrativa de vista previa
          </span>
        )}

        <button
          ref={zoomTriggerRef}
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute bottom-3 right-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[#111511] bg-white/95 px-3 text-xs font-bold text-[#111511] shadow-sm hover:bg-[#111511] hover:text-[#f2cd24]"
          aria-label={`Ampliar imagen de ${productName}`}
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
          Ampliar
        </button>
      </div>

      {safeImages.length > 1 && (
        <div
          className="flex flex-wrap gap-2.5"
          role="group"
          aria-label="Vistas del producto"
        >
          {safeImages.map((img, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ver imagen ${idx + 1} de ${safeImages.length}: ${img.alt}`}
                aria-pressed={selected}
                className={`h-20 w-16 overflow-hidden rounded-sm border-2 bg-[#efeee6] transition-colors ${
                  selected
                    ? 'border-[#125c36] ring-2 ring-[#f2cd24]'
                    : 'border-[#d9d8ce] hover:border-[#111511]'
                }`}
              >
                <img
                  src={img.url}
                  alt=""
                  width={64}
                  height={80}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Accessible Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Vista ampliada de ${productName}`}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-sm bg-[#111511] p-3 text-[#f7f6f0]"
          >
            <div className="mb-2 flex items-center justify-between gap-2 px-1">
              <p className="text-xs font-semibold text-[#d2d5ce]">
                {activeImage.alt} ({activeIndex + 1}/{safeImages.length})
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm bg-[#1d241d] text-white hover:bg-[#125c36]"
                aria-label="Cerrar vista ampliada"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#efeee6]">
              <img
                src={activeImage.url}
                alt={activeImage.alt}
                className="max-h-[76vh] w-auto object-contain"
              />
              {safeImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) =>
                          (prev - 1 + safeImages.length) % safeImages.length,
                      )
                    }
                    className="absolute left-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm bg-[#111511]/85 text-white hover:bg-[#125c36]"
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % safeImages.length)
                    }
                    className="absolute right-3 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-sm bg-[#111511]/85 text-white hover:bg-[#125c36]"
                    aria-label="Imagen siguiente"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
