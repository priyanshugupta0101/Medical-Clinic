import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { PATIENT_REVIEWS, UI_COPY } from '../data/clinicData';
import { LanguageCode } from '../types/clinic';

interface ReviewsSectionProps {
  language: LanguageCode;
}

const CARD_THEMES = [
  {
    surface: 'bg-[#EEF4FF] border-[#C8DDFF]',
    avatar: 'bg-[#0145F0] text-white',
    star: 'fill-[#F59E0B] text-[#F59E0B]',
    service: 'text-[#1D4ED8]',
  },
  {
    surface: 'bg-[#ECF8F3] border-[#BDE6D6]',
    avatar: 'bg-[#0F766E] text-white',
    star: 'fill-[#F59E0B] text-[#F59E0B]',
    service: 'text-[#0F766E]',
  },
  {
    surface: 'bg-[#FEF6EC] border-[#F6DAB4]',
    avatar: 'bg-[#B45309] text-white',
    star: 'fill-[#F59E0B] text-[#F59E0B]',
    service: 'text-[#B45309]',
  },
  {
    surface: 'bg-[#F3F0FF] border-[#D7CFFE]',
    avatar: 'bg-[#6D28D9] text-white',
    star: 'fill-[#F59E0B] text-[#F59E0B]',
    service: 'text-[#6D28D9]',
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ReviewsSection({ language }: ReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [offsets, setOffsets] = useState<number[]>(() =>
    PATIENT_REVIEWS.map((_, i) => i)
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

    PATIENT_REVIEWS.forEach((_, idx) => {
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
    rafRef.current = requestAnimationFrame(computeCurve);
  }, [computeCurve]);

  useEffect(() => {
    const track = trackRef.current;
    const secondEl = cardRefs.current[1];
    if (track && secondEl && window.innerWidth >= 768) {
      const left =
        secondEl.offsetLeft - (track.clientWidth - secondEl.clientWidth) / 2;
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
    const clamped = Math.max(0, Math.min(PATIENT_REVIEWS.length - 1, index));
    const track = trackRef.current;
    const el = cardRefs.current[clamped];
    if (track && el) {
      const left = el.offsetLeft - (track.clientWidth - el.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
    }
  };

  const copy = {
    eyebrow: {
      en: 'Patient Stories',
      hi: 'रोगियों की कहानियाँ',
      mr: 'रुग्णांचे अनुभव',
    },
    subline: {
      en: 'Swipe through real patient experiences with transparent pricing and attentive care.',
      hi: 'पारदर्शी शुल्क और संवेदनशील देखभाल के वास्तविक अनुभव देखने के लिए स्वाइप करें।',
      mr: 'पारदर्शक दर आणि आपुलकीच्या सेवेचे रुग्णांचे अनुभव पाहण्यासाठी स्वाइप करा.',
    },
  };

  return (
    <section className="py-14 sm:py-20 lg:py-[96px] bg-[#F5F7FC] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-[30px]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-4 sm:mb-6">
          <div className="max-w-[640px] space-y-2.5 sm:space-y-3">
            <p className="text-sm font-semibold text-[#0145F0]">
              {copy.eyebrow[language]}
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-bold text-[#011139] tracking-tight leading-tight">
              {UI_COPY.sections.reviewsTitle[language]}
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
              aria-label="Previous review"
              className="w-11 h-11 rounded-full border border-[#CCD0FF] bg-white hover:bg-[#E8EEFF] disabled:opacity-35 text-[#011139] inline-flex items-center justify-center transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex === PATIENT_REVIEWS.length - 1}
              aria-label="Next review"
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
        className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar py-8 sm:py-12 px-[8vw] sm:px-[14vw] lg:px-[calc(50%-185px)]"
      >
        {PATIENT_REVIEWS.map((review, idx) => {
          const theme = CARD_THEMES[idx % CARD_THEMES.length];
          const offset = offsets[idx] ?? 0;
          const abs = Math.abs(offset);
          const translateY = Math.min(26, abs * 20);
          const rotate = offset * 3;
          const scale = Math.max(0.91, 1 - abs * 0.05);
          const opacity = Math.max(0.78, 1 - abs * 0.16);

          return (
            <article
              key={review.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              style={{
                transform: `translate3d(0, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`,
                opacity,
                transformOrigin: 'center bottom',
              }}
              className={`snap-center shrink-0 w-[82vw] max-w-[360px] sm:w-[370px] rounded-[24px] border p-6 sm:p-7 flex flex-col justify-between min-h-[260px] shadow-sm will-change-transform ${theme.surface}`}
            >
              <div>
                <div
                  className="flex items-center gap-1 mb-5"
                  aria-label="5 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star key={starIdx} className={`w-4 h-4 ${theme.star}`} />
                  ))}
                </div>

                <p className="text-[15px] sm:text-base text-[#011139]/90 leading-relaxed font-medium">
                  “{review.quote[language]}”
                </p>
              </div>

              <div className="mt-7 pt-4 border-t border-black/8 flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className={`w-10 h-10 rounded-full inline-flex items-center justify-center text-xs font-bold shrink-0 ${theme.avatar}`}
                >
                  {getInitials(review.patientName)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-bold text-[#011139] truncate">
                    {review.patientName}
                  </p>
                  <p className="text-xs text-[#4B5563] mt-0.5 truncate">
                    <span className={`font-semibold ${theme.service}`}>
                      {review.service[language]}
                    </span>{' '}
                    · {review.location}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-2 mt-2">
        {PATIENT_REVIEWS.map((review, idx) => (
          <button
            key={review.id}
            type="button"
            onClick={() => scrollToIndex(idx)}
            aria-label={`View review by ${review.patientName}`}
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
