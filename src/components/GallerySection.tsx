import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GALLERY_PHOTOS } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface GallerySectionProps {
  language: LanguageCode;
}

export function GallerySection({ language }: GallerySectionProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activePhotoIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhotoIndex(null);
      if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePhotoIndex]);

  const copy = {
    eyebrow: { en: 'Clinic Gallery', hi: 'क्लिनिक गैलरी', mr: 'क्लिनिक गॅलरी' },
    title: {
      en: 'Inside Our Clinic',
      hi: 'हमारे क्लिनिक की झलक',
      mr: 'आमच्या क्लिनिकची झलक',
    },
    viewAll: {
      en: 'View All Photos',
      hi: 'सभी फ़ोटो देखें',
      mr: 'सर्व फोटो पहा',
    },
  };

  const activePhoto =
    activePhotoIndex !== null ? GALLERY_PHOTOS[activePhotoIndex] : null;

  return (
    <section
      id="gallery"
      className="py-14 sm:py-20 lg:py-[92px] bg-[#F5F7FC] scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#0145F0]">
              {copy.eyebrow[language]}
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-[#011139] tracking-tight leading-tight">
              {copy.title[language]}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setActivePhotoIndex(0)}
            className="self-start sm:self-auto inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white hover:bg-[#0145F0] text-[#011139] hover:text-white border border-[#CCD0FF] hover:border-[#0145F0] text-sm font-semibold transition-colors cursor-pointer shrink-0"
          >
            <Images className="w-4 h-4" />
            <span>
              {copy.viewAll[language]} ({GALLERY_PHOTOS.length})
            </span>
          </button>
        </div>

      </div>

      <div className="gallery-marquee-wrap overflow-hidden py-2">
        <div className="gallery-marquee-track gap-4 sm:gap-5 pr-4 sm:pr-5">
          {[...GALLERY_PHOTOS, ...GALLERY_PHOTOS].map((photo, idx) => {
            const realIndex = idx % GALLERY_PHOTOS.length;
            const isDuplicate = idx >= GALLERY_PHOTOS.length;
            const hasFailed = failedIds[photo.id];
            return (
              <button
                key={`${photo.id}-${idx}`}
                type="button"
                tabIndex={isDuplicate ? -1 : 0}
                aria-hidden={isDuplicate ? true : undefined}
                onClick={() => setActivePhotoIndex(realIndex)}
                className="group shrink-0 w-[78vw] max-w-[320px] sm:w-[340px] text-left rounded-[20px] bg-white border border-[#E5ECFD] overflow-hidden hover:border-[#0145F0]/50 transition-colors cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8EEFF]">
                  {!hasFailed ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      draggable={false}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[#4B5563] p-4 text-center">
                      {photo.title[language]}
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-[#0145F0]">
                    {photo.category[language]}
                  </p>
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#011139] mt-0.5 truncate">
                    {photo.title[language]}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activePhoto && activePhotoIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#011139]/90 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[language]}
          onClick={() => setActivePhotoIndex(null)}
        >
          <div
            className="w-full max-w-4xl flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 text-white">
              <div>
                <p className="text-xs font-semibold text-[#9BB7FF]">
                  {activePhoto.category[language]} · {activePhotoIndex + 1} /{' '}
                  {GALLERY_PHOTOS.length}
                </p>
                <h3 className="text-lg sm:text-xl font-bold">
                  {activePhoto.title[language]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePhotoIndex(null)}
                aria-label="Close gallery"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative rounded-[22px] overflow-hidden bg-[#071026] border border-white/10 aspect-[4/3] max-h-[65vh] w-full flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />

              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex(
                    (activePhotoIndex - 1 + GALLERY_PHOTOS.length) %
                      GALLERY_PHOTOS.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#011139]/70 hover:bg-[#0145F0] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActivePhotoIndex(
                    (activePhotoIndex + 1) % GALLERY_PHOTOS.length
                  )
                }
                aria-label="Next photo"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#011139]/70 hover:bg-[#0145F0] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {GALLERY_PHOTOS.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  aria-label={thumb.title[language]}
                  className={`w-16 sm:w-20 aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    activePhotoIndex === idx
                      ? 'border-[#3B82F6] opacity-100 scale-105'
                      : 'border-transparent opacity-55 hover:opacity-85'
                  }`}
                >
                  <img
                    src={thumb.src}
                    alt={thumb.alt}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
