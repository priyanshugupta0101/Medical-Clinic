import { ArrowUpRight, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DOCTORS, UI_COPY } from '../data/clinicData';
import { DoctorProfile, LanguageCode } from '../types/clinic';

interface DoctorsSectionProps {
  language: LanguageCode;
  onSelectDoctor: (doctor: DoctorProfile) => void;
}

export function DoctorsSection({
  language,
  onSelectDoctor,
}: DoctorsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [offsets, setOffsets] = useState<number[]>(() =>
    DOCTORS.map((_, i) => i)
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);

  const computeCurve = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;
    const nextOffsets: number[] = [];
    let closestIdx = 0;
    let closestDist = Infinity;

    DOCTORS.forEach((_, idx) => {
      const el = cardRefs.current[idx];
      if (!el) {
        nextOffsets.push(idx);
        return;
      }
      const rect = el.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const normalized = (cardCenter - trackCenter) / Math.max(rect.width, 1);
      const clamped = Math.max(-1.6, Math.min(1.6, normalized));
      nextOffsets.push(clamped);

      const absDist = Math.abs(cardCenter - trackCenter);
      if (absDist < closestDist) {
        closestDist = absDist;
        closestIdx = idx;
      }
    });

    setOffsets(nextOffsets);
    setActiveIndex(closestIdx);
  }, []);

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      computeCurve();
    });
  }, [computeCurve]);

  useEffect(() => {
    // Center the middle doctor slightly on initial desktop render for a balanced curve arc
    const track = trackRef.current;
    const middleEl = cardRefs.current[1];
    if (track && middleEl && window.innerWidth >= 768) {
      const left =
        middleEl.offsetLeft - (track.clientWidth - middleEl.clientWidth) / 2;
      track.scrollLeft = Math.max(0, left);
    }
    const id = requestAnimationFrame(computeCurve);
    window.addEventListener('resize', computeCurve);
    return () => {
      cancelAnimationFrame(id);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', computeCurve);
    };
  }, [computeCurve]);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(DOCTORS.length - 1, index));
    const track = trackRef.current;
    const el = cardRefs.current[clamped];
    if (track && el) {
      const left = el.offsetLeft - (track.clientWidth - el.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
  };

  const copy = {
    eyebrow: {
      en: 'Expert care you can trust',
      hi: 'विश्वसनीय विशेषज्ञ देखभाल',
      mr: 'विश्वासार्ह तज्ज्ञ वैद्यकीय सेवा',
    },
    subline: {
      en: 'Swipe to meet our experienced medical specialists focused on personalized, transparent care.',
      hi: 'हमारे अनुभवी विशेषज्ञ चिकित्सकों से मिलने के लिए स्वाइप करें।',
      mr: 'आमच्या अनुभवी तज्ज्ञ डॉक्टरांना पाहण्यासाठी स्वाइप करा.',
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
      className="py-14 sm:py-20 lg:py-[96px] bg-white overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-4 sm:mb-6">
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
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous doctor"
              className="w-11 h-11 rounded-full border border-[#CCD0FF] bg-white hover:bg-[#E8EEFF] disabled:opacity-35 text-[#011139] inline-flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex === DOCTORS.length - 1}
              aria-label="Next doctor"
              className="w-11 h-11 rounded-full border border-[#CCD0FF] bg-white hover:bg-[#E8EEFF] disabled:opacity-35 text-[#011139] inline-flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex items-stretch gap-4 sm:gap-7 overflow-x-auto snap-x snap-mandatory no-scrollbar py-8 sm:py-12 px-[8vw] sm:px-[14vw] lg:px-[calc(50%-190px)]"
      >
        {DOCTORS.map((doc, idx) => {
          const hasFailed = failedImages[doc.id];
          const offset = offsets[idx] ?? 0;
          const abs = Math.abs(offset);
          const translateY = Math.min(28, abs * 22);
          const rotate = offset * 3.5;
          const scale = Math.max(0.9, 1 - abs * 0.055);
          const opacity = Math.max(0.76, 1 - abs * 0.18);

          return (
            <article
              key={doc.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              style={{
                transform: `translate3d(0, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                opacity,
                transformOrigin: 'center bottom',
              }}
              className="snap-center shrink-0 w-[82vw] max-w-[360px] sm:w-[370px] rounded-[24px] bg-[#F5F7FC] border border-[#E5ECFD] overflow-hidden flex flex-col justify-between shadow-sm transition-[box-shadow,border-color] duration-200 hover:border-[#0145F0]/50 hover:shadow-md will-change-transform"
            >
              <div>
                <div className="aspect-[4/3.4] bg-white overflow-hidden border-b border-[#E5ECFD]">
                  {!hasFailed ? (
                    <img
                      src={doc.photoUrl}
                      alt={doc.photoAlt}
                      className="w-full h-full object-cover"
                      style={{ objectPosition: doc.photoPosition || 'center 20%' }}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [doc.id]: true }))
                      }
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#E8EEFF] text-[#011139] font-bold text-xl">
                      {doc.name[language]}
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-[#011139]">
                    {doc.name[language]}
                  </h3>
                  <p className="text-sm font-semibold text-[#0145F0]">
                    {doc.role[language]}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#4B5563] leading-relaxed">
                    {doc.qualification}
                  </p>
                  <p className="text-xs text-[#4B5563]/90 pt-0.5">
                    {doc.registrationNumber}
                  </p>
                  <div className="pt-1 flex items-center gap-2 text-xs text-[#4B5563]">
                    <Clock className="w-3.5 h-3.5 text-[#0145F0] shrink-0" />
                    <span>{doc.shortHours[language]}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 py-4 bg-white border-t border-[#E5ECFD] flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] uppercase tracking-wide text-[#4B5563]">
                    {copy.feeLabel[language]}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-[#011139]">
                    ₹{doc.consultationFee}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDoctor(doc)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E8EEFF] hover:bg-[#0145F0] text-[#0145F0] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>{copy.viewProfile[language]}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-2 mt-2">
        {DOCTORS.map((doc, idx) => (
          <button
            key={doc.id}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`View ${doc.name.en}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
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
