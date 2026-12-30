import { ArrowUpRight, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DOCTORS, UI_COPY } from '../data/clinicData';
import { DoctorProfile, LanguageCode } from '../types/clinic';

interface DoctorsSectionProps {
  language: LanguageCode;
  onSelectDoctor: (doctor: DoctorProfile) => void;
}

const DARK_CARD_THEMES = [
  {
    shell: 'bg-[#0B1736] border-[#244085]',
    photoBg: 'bg-[#071026]',
    footer: 'bg-[#071026] border-white/10',
    role: 'text-[#6CA6FF]',
    icon: 'text-[#6CA6FF]',
    button: 'bg-[#1D4ED8] hover:bg-[#2563EB] text-white',
    shadow: 'shadow-[0_24px_55px_-16px_rgba(11,23,54,0.55)]',
  },
  {
    shell: 'bg-[#082429] border-[#185963]',
    photoBg: 'bg-[#05181C]',
    footer: 'bg-[#05181C] border-white/10',
    role: 'text-[#5EEAD4]',
    icon: 'text-[#5EEAD4]',
    button: 'bg-[#0D9488] hover:bg-[#14B8A6] text-white',
    shadow: 'shadow-[0_24px_55px_-16px_rgba(8,36,41,0.55)]',
  },
  {
    shell: 'bg-[#1D1235] border-[#493080]',
    photoBg: 'bg-[#130B24]',
    footer: 'bg-[#130B24] border-white/10',
    role: 'text-[#C4B5FD]',
    icon: 'text-[#C4B5FD]',
    button: 'bg-[#6D28D9] hover:bg-[#7C3AED] text-white',
    shadow: 'shadow-[0_24px_55px_-16px_rgba(29,18,53,0.55)]',
  },
];

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function DoctorsSection({
  language,
  onSelectDoctor,
}: DoctorsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const total = DOCTORS.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Continuous left-to-right cycling motion (active card shifts right while next glides in from left)
  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev - 1 + total) % total);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
    setIsPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current !== null) {
      const deltaX = e.clientX - pointerStartX.current;
      if (Math.abs(deltaX) > 42) {
        if (deltaX < 0) goNext();
        else goPrev();
      }
    }
    pointerStartX.current = null;
    setIsPaused(false);
  };

  const copy = {
    eyebrow: {
      en: 'Expert care you can trust',
      hi: 'विश्वसनीय विशेषज्ञ देखभाल',
      mr: 'विश्वासार्ह तज्ज्ञ वैद्यकीय सेवा',
    },
    subline: {
      en: 'Meet our experienced specialists — tap the side cards or use arrows to browse.',
      hi: 'हमारे अनुभवी विशेषज्ञ चिकित्सकों से मिलें — अन्य डॉक्टर देखने के लिए साइड कार्ड या तीर पर क्लिक करें।',
      mr: 'आमच्या अनुभवी तज्ज्ञ डॉक्टरांना भेटा — इतर डॉक्टर पाहण्यासाठी बाजूच्या कार्डवर किंवा बाणावर क्लिक करा.',
    },
    viewProfile: {
      en: 'View Profile',
      hi: 'प्रोफ़ाइल देखें',
      mr: 'माहिती पहा',
    },
    feeLabel: { en: 'OPD Fee', hi: 'परामर्श शुल्क', mr: 'तपासणी शुल्क' },
  };

  return (
    <section
      id="doctors"
      className="py-14 sm:py-20 lg:py-[92px] bg-white overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-[640px] space-y-2.5 sm:space-y-3">
            <p className="text-sm font-semibold text-[#0145F0]">
              {copy.eyebrow[language]}
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-[#011139] tracking-tight leading-tight">
              {UI_COPY.sections.doctorsTitle[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              {copy.subline[language]}
            </p>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous doctor"
              className="w-11 h-11 rounded-full border border-[#CCD0FF] bg-white hover:bg-[#E8EEFF] text-[#011139] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next doctor"
              className="w-11 h-11 rounded-full border border-[#CCD0FF] bg-white hover:bg-[#E8EEFF] text-[#011139] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Single-cell grid stage ensures full card height is always visible with zero vertical clipping */}
      <div
        className="relative max-w-[1380px] mx-auto px-4 sm:px-[30px] pt-2 pb-6 select-none touch-pan-y"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          pointerStartX.current = null;
          setIsPaused(false);
        }}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
          setIsPaused(false);
        }}
      >
        <div className="grid place-items-center">
          {DOCTORS.map((doc, idx) => {
            const hasFailed = failedImages[doc.id];
            const theme = DARK_CARD_THEMES[idx % DARK_CARD_THEMES.length];
            const offset = getCircularOffset(idx, activeIndex, total);
            const isCenter = offset === 0;
            const isLeft = offset < 0;

            const positionClass = isCenter
              ? 'translate-x-0 scale-100 opacity-100 z-20'
              : isLeft
              ? '-translate-x-[76%] sm:-translate-x-[90%] lg:-translate-x-[106%] scale-[0.86] sm:scale-[0.88] opacity-[0.28] hover:opacity-[0.46] z-10 cursor-pointer'
              : 'translate-x-[76%] sm:translate-x-[90%] lg:translate-x-[106%] scale-[0.86] sm:scale-[0.88] opacity-[0.28] hover:opacity-[0.46] z-10 cursor-pointer';

            return (
              <article
                key={doc.id}
                onClick={() => {
                  if (!isCenter) setActiveIndex(idx);
                }}
                aria-current={isCenter ? 'true' : undefined}
                className={`col-start-1 row-start-1 w-[min(82vw,340px)] sm:w-[356px] lg:w-[372px] rounded-[24px] border overflow-hidden flex flex-col justify-between transition-[transform,opacity,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${theme.shell} ${
                  isCenter ? theme.shadow : 'shadow-md'
                } ${positionClass}`}
              >
                <div>
                  <div
                    className={`h-[220px] sm:h-[240px] w-full overflow-hidden border-b border-white/10 ${theme.photoBg}`}
                  >
                    {!hasFailed ? (
                      <img
                        src={doc.photoUrl}
                        alt={doc.photoAlt}
                        draggable={false}
                        className="w-full h-full object-cover"
                        style={{
                          objectPosition: doc.photoPosition || 'center 20%',
                        }}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [doc.id]: true,
                          }))
                        }
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/90 font-bold text-xl">
                        {doc.name[language]}
                      </div>
                    )}
                  </div>

                  <div className="p-5 space-y-1.5">
                    <h3 className="text-lg sm:text-[19px] font-bold text-white leading-snug">
                      {doc.name[language]}
                    </h3>
                    <p className={`text-sm font-semibold ${theme.role}`}>
                      {doc.role[language]}
                    </p>
                    <p className="text-xs sm:text-[13px] text-slate-300 leading-snug pt-0.5">
                      {doc.qualification}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 pt-0.5">
                      {doc.registrationNumber}
                    </p>
                    <div className="pt-1.5 flex items-center gap-2 text-xs text-slate-200">
                      <Clock className={`w-3.5 h-3.5 shrink-0 ${theme.icon}`} />
                      <span>{doc.shortHours[language]}</span>
                    </div>
                  </div>
                </div>

                <div
                  className={`px-5 py-3.5 border-t flex items-center justify-between gap-3 ${theme.footer}`}
                >
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400">
                      {copy.feeLabel[language]}
                    </span>
                    <span className="font-mono tabular-nums font-bold text-base text-white">
                      ₹{doc.consultationFee}
                    </span>
                  </div>

                  <button
                    type="button"
                    tabIndex={isCenter ? 0 : -1}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isCenter) onSelectDoctor(doc);
                      else setActiveIndex(idx);
                    }}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${theme.button}`}
                  >
                    <span>{copy.viewProfile[language]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 mt-2">
        {DOCTORS.map((doc, idx) => (
          <button
            key={doc.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`View ${doc.name.en}`}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              activeIndex === idx
                ? 'w-7 bg-[#0145F0]'
                : 'w-2 bg-[#CCD0FF] hover:bg-[#0145F0]/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
